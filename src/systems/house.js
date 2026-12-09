import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { Position } from "../core/position.js";
import { TIME } from "../world/world-clock.js";

const House = function(data) {

  /*
   * Class House
   * Wrapper for a single house with a number of house tiles
   */

  // Static house data
  this.id = data.id;
  this.name = data.name;
  this.city = data.city;
  this.entry = new Position(data.entry.x, data.entry.y, data.entry.z)
  this.rent = data.rent;
  this.premium = data.premium === true;
  this.shop = data.shop === true;

  // Updated from database later
  this.owner = null;
  this.rentPaidUntil = null;
  this.rentNoticed = false;
  this.rentedSince = null;
  this.tiles = new Array();

  // Character identifiers the owner has granted access to for the current lease
  this.subowners = new Set();
  this.guests = new Set();

}

House.prototype.getId = function() {

  /*
   * House.getId
   * Returns the identifier of the house
   */

  return this.id;

}

House.prototype.getEntry = function() {

  /*
   * House.getEntry
   * Returns the entry position of the house
   */

  return this.entry;

}

House.prototype.isOwnedBy = function(characterId) {

  /*
   * House.isOwnedBy
   * Returns true if the house is owned by the passed character identifier
   */

  if(characterId === null) {
    return false;
  }

  return this.getSteward() === characterId;

}

House.prototype.isSubowner = function(characterId) {

  /*
   * House.isSubowner
   * Returns true if the character was made a sub-owner of the current lease
   */

  return this.subowners.has(characterId);

}

House.prototype.isGuest = function(characterId) {

  /*
   * House.isGuest
   * Returns true if the character was invited as a guest of the current lease
   */

  return this.guests.has(characterId);

}

House.prototype.isInvited = function(characterId) {

  /*
   * House.isInvited
   * Returns true if the character is allowed to enter and walk the house
   */

  if(characterId === null) {
    return false;
  }

  // isOwnedBy keeps guildhalls working: it means every member of the owning guild
  return this.isOwnedBy(characterId) || this.isSubowner(characterId) || this.isGuest(characterId);

}

House.prototype.canManage = function(characterId) {

  /*
   * House.canManage
   * Returns true if the character may edit the access lists of the house
   */

  if(characterId === null) {
    return false;
  }

  // The lease holder (a guildmaster for a guildhall) and its sub-owners manage the house
  return this.getSteward() === characterId || this.isSubowner(characterId);

}

House.prototype.canExpel = function(actorId, targetId) {

  /*
   * House.canExpel
   * Returns true if the actor may expel the target from the house with the home spell
   */

  // Nobody expels themselves and the lease holder can never be expelled from their own house
  if(actorId === targetId || targetId === this.getSteward()) {
    return false;
  }

  // The owner may expel any other occupant
  if(this.getSteward() === actorId) {
    return true;
  }

  // A sub-owner may expel guests and visitors but never a peer sub-owner
  if(this.isSubowner(actorId)) {
    return !this.isSubowner(targetId);
  }

  return false;

}

House.prototype.canUseDoor = function(characterId, list) {

  /*
   * House.canUseDoor
   * Returns true if the character may work a door whose access list is passed by its tile
   */

  // Managers work every door regardless of its access list
  if(this.canManage(characterId)) {
    return true;
  }

  // Everyone else has to be allowed inside the house at all
  if(!this.isInvited(characterId)) {
    return false;
  }

  // A door without its own list may be worked by any invited character
  if(list === null) {
    return true;
  }

  return list.has(characterId);

}

House.prototype.clearDoorAccess = function() {

  /*
   * House.clearDoorAccess
   * Clears the access list of every door tile in the house (the doors stay behind when a lease ends)
   */

  for(let tile of this.tiles) {
    tile.clearDoorAccess();
  }

}

House.prototype.revokeAccess = function(characterId) {

  /*
   * House.revokeAccess
   * Strips a single character of every personal access it was granted to the house
   */

  this.subowners.delete(characterId);
  this.guests.delete(characterId);

  for(let tile of this.tiles) {
    tile.removeDoorAccess(characterId);
  }

}

House.prototype.toggleGuest = function(characterId) {

  /*
   * House.toggleGuest
   * Adds or removes a guest invitation and returns true when the character is now invited
   */

  if(this.guests.has(characterId)) {
    this.guests.delete(characterId);
    return false;
  }

  this.guests.add(characterId);
  return true;

}

House.prototype.toggleSubowner = function(characterId) {

  /*
   * House.toggleSubowner
   * Adds or removes sub-owner rights and returns true when the character is now a sub-owner. The
   * guest and sub-owner lists are kept independent so toggling one never disturbs the other
   */

  if(this.subowners.has(characterId)) {
    this.subowners.delete(characterId);
    return false;
  }

  this.subowners.add(characterId);
  return true;

}

House.prototype.namesFor = function(ids) {

  /*
   * House.namesFor
   * Returns the character names for a set of identifiers as a readable list, or "no one" when empty
   */

  let names = new Array();

  for(let id of ids) {

    let name = gameServer.world.playerHandler.getPlayerNameById(id);

    if(name !== null) {
      names.push(name);
    }

  }

  if(names.length === 0) {
    return "no one";
  }

  return names.join(", ");

}

House.prototype.contains = function(creature) {

  /*
   * House.contains
   * Returns true if the creature currently stands on a tile of the house
   */

  let tile = gameServer.world.getTileFromWorldPosition(creature.getPosition());

  if(tile === null) {
    return false;
  }

  // Only house tiles reference a house, so a plain tile compares unequal here
  return tile.house === this;

}

House.prototype.expel = function(creature) {

  /*
   * House.expel
   * Sends a creature standing in the house back to its entry
   */

  gameServer.world.creatureHandler.teleportCreature(creature, this.getEntry());
  gameServer.world.sendMagicEffect(this.getEntry(), CONST.EFFECT.MAGIC.TELEPORT);

}

House.prototype.getRent = function() {

  /*
   * House.getRent
   * Returns the rent of the house for a single rental period
   */

  return this.rent;

}

House.prototype.getDownpayment = function() {

  /*
   * House.getDownpayment
   * Returns the gold taken when the lease is first bought: a downpayment of several rental periods
   */

  return this.rent * CONFIG.WORLD.HOUSES.DOWNPAYMENT_PERIODS;

}

House.prototype.requiresPremium = function() {

  /*
   * House.requiresPremium
   * Returns true if the house can only be rented by a premium account
   */

  return this.premium;

}

House.prototype.isShop = function() {

  /*
   * House.isShop
   * Returns true if the house is designated as a shop
   */

  return this.shop;

}

House.prototype.getRentPaidUntil = function() {

  /*
   * House.getRentPaidUntil
   * Returns the timestamp until which the rent of the house is paid
   */

  return this.rentPaidUntil;

}

House.prototype.getRentPaidUntilDate = function() {

  /*
   * House.getRentPaidUntilDate
   * Returns the last day of the lease that is fully covered by the rent that was paid
   */

  return new Date(this.rentPaidUntil - TIME.DAILY).toISOString().slice(0, 10);

}

House.prototype.setRentPaidUntil = function(timestamp) {

  /*
   * House.setRentPaidUntil
   * Sets the timestamp until which the rent of the house is paid
   */

  this.rentPaidUntil = timestamp;

}

House.prototype.getRentedSince = function() {

  /*
   * House.getRentedSince
   * Returns the timestamp the current lease was first taken, or null when the house is available
   */

  return this.rentedSince;

}

House.prototype.setRentedSince = function(timestamp) {

  /*
   * House.setRentedSince
   * Records when the current lease was taken
   */

  this.rentedSince = timestamp;

}

House.prototype.hasRentNotice = function() {

  /*
   * House.hasRentNotice
   * Returns true if the owner was already told that the current rental period runs out
   */

  return this.rentNoticed;

}

House.prototype.setRentNotice = function(noticed) {

  /*
   * House.setRentNotice
   * Records whether notice was given for the rental period the house is currently in
   */

  this.rentNoticed = noticed;

}

House.prototype.canExtendRent = function(periods, now) {

  /*
   * House.canExtendRent
   * Returns true if the lease can be prepaid by the number of periods without passing the prepayment maximum
   */

  let periodMilliseconds = CONFIG.WORLD.HOUSES.RENT_PERIOD_DAYS * TIME.DAILY;
  let maximumPaidUntil = now + CONFIG.WORLD.HOUSES.MAX_PREPAID_PERIODS * periodMilliseconds;

  return this.rentPaidUntil + periods * periodMilliseconds <= maximumPaidUntil;

}

House.prototype.extendRent = function(periods) {

  /*
   * House.extendRent
   * Extends the lease by the passed number of rental periods
   */

  let periodMilliseconds = CONFIG.WORLD.HOUSES.RENT_PERIOD_DAYS * TIME.DAILY;

  this.rentPaidUntil += periods * periodMilliseconds;

  // The paid period is a new one: it deserves its own notice
  this.setRentNotice(false);

}

House.prototype.isOwned = function() {

  /*
   * House.isOwned
   * Returns true if the house currently has an owner
   */

  return this.owner !== null;

}

House.prototype.getSteward = function() {

  /*
   * House.getSteward
   * Returns the character who acts for the lease: manages access, receives mail and is never
   * expelled. A personal house is stewarded by its owner directly
   */

  return this.owner;

}

House.prototype.getOwnerName = function() {

  /*
   * House.getOwnerName
   * Returns the name of the owner based on the character identifier
   */

  let owner = this.getSteward();

  if(owner === null) {
    return null;
  }

  return gameServer.world.playerHandler.getPlayerNameById(owner);

}

House.prototype.getOwnerRecipientName = function() {

  /*
   * House.getOwnerRecipientName
   * Returns the character name that receives house-related mail
   */

  let owner = this.getSteward();

  if(owner === null) {
    return null;
  }

  return gameServer.world.playerHandler.getPlayerNameById(owner);

}

House.prototype.getRentContact = function() {

  /*
   * House.getRentContact
   * Returns the NPC that collects the rent of the house
   */

  return "Elmar the Landlord in Venore";

}

House.prototype.getSize = function() {

  /*
   * House.getSize
   * Returns the size (number of tiles) of the house
   */

  return this.tiles.length;

}

House.prototype.addTile = function(tile) {

  /*
   * House.addTile
   * Creates a circular reference from tile <-> house
   */

  // One
  this.tiles.push(tile);

  // Two
  tile.setHouse(this);

}

House.prototype.evictPlayer = function(id) {

  /*
   * House.evictPlayer
   * Evicts a particular player from the (guild)house
   */

  for(let tile of this.tiles) {
    for(let player of tile.getCreatures()) {
      if(player.getCharacterId() === id) {
        return this.expel(player);
      }
    }
  }

}

House.prototype.evictOwner = function() {

  /*
   * House.evictOwner
   * Evicts the owner from the house and adds all house items to evicted players' the mailbox
   */

  let owner = this.getOwnerRecipientName();

  if(owner === null) {
    return;
  }

  this.removeOwner();

  // Letter included with each parcel
  let text = "Please find all items we removed from your house included.";

  // Add all items to parcels and ship them
  let parcels = new Array();
  let parcel = gameServer.world.mailSystem.createPostmanParcel(text);

  for(let tile of this.tiles) {

    gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.POFF);

    for(let creature of tile.getCreatures()) {
      gameServer.world.creatureHandler.teleportCreature(creature, this.getEntry());
      gameServer.world.sendMagicEffect(this.getEntry(), CONST.EFFECT.MAGIC.TELEPORT);
    }

    for(let item of tile.getHouseItems().reverse()) {

      // Cannot be added to a parcel
      if(!item.isPickupable()) {
        continue;
      }

      let removed = tile.removeThing(item, item.getCount());

      // Full: create a new parcel
      if(parcel.isFull()) {
        parcels.push(parcel);
        parcel = gameServer.world.mailSystem.createPostmanParcel(text);
      }

      parcel.pushThing(removed);

    }

  }

  // Add the final parcel if it has items besides the letter
  if(parcel.getItems().length > 1) {
    parcels.push(parcel);
  }

  // Send the parcels through mail
  if(parcels.length > 0) {
    gameServer.world.mailSystem.sendMail(owner, parcels);
  }

}

House.prototype.removeOwner = function() {

  /*
   * House.removeOwner
   * Clears the owner of the house and all state that belongs to that lease
   */

  // Clear the owner and all state belonging to that lease
  this.owner = null;
  this.rentPaidUntil = null;
  this.rentNoticed = false;
  this.rentedSince = null;

  // The access lists belong to the departing lease and do not carry to the next tenant
  this.subowners.clear();
  this.guests.clear();
  this.clearDoorAccess();

}

House.prototype.restoreAccessLists = function(lease) {

  /*
   * House.restoreAccessLists
   * Restores the persisted house access lists, tolerating leases saved before they existed. The
   * per-door lists are restored with the door items themselves when the house tiles are loaded
   */

  if(lease.subowners) {
    this.subowners = new Set(lease.subowners);
  }

  if(lease.guests) {
    this.guests = new Set(lease.guests);
  }

}

House.prototype.setOwner = function(id) {

  /*
   * House.setOwner
   * Sets the owner of a house
   */

  this.owner = id;

}

House.prototype.cleanup = function() {

  /*
   * House.cleanup
   * Cleans up every item on the tiles of the house
   */

  for(let tile of this.tiles) {
    for(let item of tile.getItems()) {
      item.cleanup();
    }
  }

}

House.prototype.toJSON = function() {

  /*
   * House.toJSON
   * Serializes the house class to JSON
   */

  return new Object({
    "id": this.id,
    "owner": this.owner,
    "rentPaidUntil": this.rentPaidUntil,
    "rentNoticed": this.rentNoticed,
    "rentedSince": this.rentedSince,
    "subowners": this.subowners,
    "guests": this.guests,
    "tiles": this.tiles
  });

}

export { House };
