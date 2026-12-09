import { Tile } from "../world/tile.js";
import { Door } from "../items/door.js";
import { Bed } from "../items/bed.js";

const HouseTile = function(id, position) {

  /*
   * Class HouseTile
   * Wrapper for tiles belonging to player houses
   */

  // Inherits from tile
  Tile.call(this, id, position);

  // Reference the house it belongs to
  this.house = null;

  // The characters allowed to work the door on this tile: null means any guest may
  this.doorAccess = null;

}

HouseTile.prototype = Object.create(Tile.prototype);
HouseTile.prototype.constructor = HouseTile;

HouseTile.prototype.getLookText = function(adjacent, inLineOfSight) {

  /*
   * HouseTile.getLookText
   * Returns look text when looking at the door of a house
   */

  if(this.house === null) {
    return "";
  }

  let ownerName = this.house.getOwnerName();

  // An unowned house belongs to nobody in particular
  if(ownerName === null) {
    ownerName = "no one";
  }

  return `You see the door of ${this.house.name} (Size: ${this.house.getSize()}sqm). It is owned by ${ownerName}. (ID: ${this.house.id})`;

}

HouseTile.prototype.getAccessLookText = function() {

  /*
   * HouseTile.getAccessLookText
   * Returns the extra look text that tells a manager who may enter the house and work this door
   */

  let parts = new Array();

  parts.push(`Guests: ${this.house.namesFor(this.house.guests)}.`);
  parts.push(`Sub-owners: ${this.house.namesFor(this.house.subowners)}.`);

  // A door without its own list may be worked by any guest
  if(this.doorAccess === null) {
    parts.push("This door may be used by any guest.");
  } else {
    parts.push(`This door may be used by: ${this.house.namesFor(this.doorAccess)}.`);
  }

  return ` ${parts.join(" ")}`;

}

HouseTile.prototype.isAccessibleBy = function(player) {

  /*
   * HouseTile.isAccessibleBy
   * House tiles are accessible to the owner, its sub-owners and its invited guests
   */

  if(this.house === null) {
    return false;
  }

  return this.house.isInvited(player.getCharacterId());

}

HouseTile.prototype.canOpenDoor = function(player) {

  /*
   * HouseTile.canOpenDoor
   * Returns true if the player may open or close the door standing on this tile
   */

  if(this.house === null) {
    return false;
  }

  return this.house.canUseDoor(player.getCharacterId(), this.doorAccess);

}

HouseTile.prototype.getDoorAccess = function() {

  /*
   * HouseTile.getDoorAccess
   * Returns the access list of the door on this tile, or null when any guest may work it
   */

  return this.doorAccess;

}

HouseTile.prototype.setDoorAccess = function(list) {

  /*
   * HouseTile.setDoorAccess
   * Restores the door access list from a stored array or set, clearing it when empty
   */

  if(list === null || list === undefined) {
    this.doorAccess = null;
    return;
  }

  let set = new Set(list);

  // An empty list is the same as a door any guest may work
  if(set.size === 0) {
    this.doorAccess = null;
    return;
  }

  this.doorAccess = set;

}

HouseTile.prototype.removeDoorAccess = function(characterId) {

  /*
   * HouseTile.removeDoorAccess
   * Revokes a character's right to the door, dropping the list once it is empty
   */

  if(this.doorAccess === null) {
    return;
  }

  this.doorAccess.delete(characterId);

  // An empty list means the door falls back to the general house access again
  if(this.doorAccess.size === 0) {
    this.doorAccess = null;
  }

}

HouseTile.prototype.clearDoorAccess = function() {

  /*
   * HouseTile.clearDoorAccess
   * Removes the access list so any invited character may work the door again
   */

  this.doorAccess = null;

}

HouseTile.prototype.toggleDoorAccess = function(characterId) {

  /*
   * HouseTile.toggleDoorAccess
   * Adds or removes a character's right to the door and returns true when it is now granted
   */

  if(this.doorAccess !== null && this.doorAccess.has(characterId)) {
    this.removeDoorAccess(characterId);
    return false;
  }

  if(this.doorAccess === null) {
    this.doorAccess = new Set();
  }

  this.doorAccess.add(characterId);
  return true;

}

HouseTile.prototype.setHouse = function(house) {

  /*
   * HouseTile.setHouse
   * Sets the parent house the tile belongs to
   */

  // Reference house in memory for quick lookup
  this.house = house;

}

HouseTile.prototype.getHouseItems = function() {

  /*
   * HouseTile.getHouseItems
   * Returns all moveable items in the house (not beds, doors, etc..)
   */

  // Only save moveable items
  return this.getItems().filter(x => x.isMoveable());

}

HouseTile.prototype.getDoorItem = function() {

  /*
   * HouseTile.getDoorItem
   * Returns the door standing on the tile, or null when there is none
   */

  for(let item of this.getItems()) {
    if(item instanceof Door) {
      return item;
    }
  }

  return null;

}

HouseTile.prototype.getDoorState = function() {

  /*
   * HouseTile.getDoorState
   * Returns the persisted state of the door on the tile (its id and access list), or undefined
   */

  let door = this.getDoorItem();

  if(door === null) {
    return undefined;
  }

  return new Object({
    "id": door.id,
    "access": this.doorAccess
  });

}

HouseTile.prototype.getBed = function() {

  /*
   * HouseTile.getBed
   * Returns the bed on a tile
   */

  // Get the door on the tile
  for(let item of this.getItems()) {
    if(item instanceof Bed) {
      return new Object({
        "id": item.id,
        "sleeper": item.sleeper
      });
    }
  }

  return undefined;

}

HouseTile.prototype.toJSON = function() {

  /*
   * HouseTile.toJSON
   * Serializes the house tile to be saved in a database
   */

  return new Object({
    "position": this.position,
    "items":this.getHouseItems(),
    "door": this.getDoorState(),
    "bed": this.getBed()
  });

}

export { HouseTile };
