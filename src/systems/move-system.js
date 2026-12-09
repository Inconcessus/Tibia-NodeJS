import CONST from "#const/constants.json" with { "type": "json" };

import { Container } from "../items/container.js";
import { Equipment } from "../items/equipment.js";
import { Player } from "../player/player.js";
import { Readable } from "../items/readable.js";
import { Tile } from "../world/tile.js";

const MoveSystem = function() {

  /*
   * Class MoveSystem
   * Stateless system that moves a thing from one place to another
   */

}

MoveSystem.prototype.handleMoveItem = function(player, packet) {

  /*
   * MoveSystem.handleMoveItem
   * Moves a single thing from one place to another on request of a player: validates the request
   */

  if(packet === null) {
    return;
  }

  let { fromWhere, fromIndex, toWhere, toIndex, count } = packet;

  // The client referenced a tile or container that does not exist
  if(fromWhere === null || toWhere === null) {
    return;
  }

  let placeRefusal = this.getPlaceRefusal(player, fromWhere, toWhere);

  if(placeRefusal !== null) {
    return player.sendCancelMessage(placeRefusal);
  }

  // Take what item
  let item = fromWhere.peekIndex(fromIndex);

  if(item === null) {
    return;
  }

  // Empty fluid containers encode their fluid subtype as count zero
  if(count === 0 && item.isStackable()) {
    return;
  }

  // Unique things are never moved
  if(item.hasUniqueId()) {
    return;
  }

  // Keyring and trade box cannot be removed
  if(fromWhere instanceof Equipment && fromWhere.isBoundIndex(fromIndex)) {
    return;
  }

  // A tile peeks at itself when it carries nothing but its ground: the player grabbed the ground
  if(item === fromWhere) {
    return this.pushCreature(player, fromWhere, toWhere);
  }

  if(!item.isMoveable()) {

    // An unmoveable thing under a creature (a blood splash) does not stop the creature being pushed
    if(fromWhere instanceof Tile && fromWhere.getCreature() !== null) {
      return this.pushCreature(player, fromWhere, toWhere);
    }

    return player.sendCancelMessage("You cannot move this item.");
  }

  // A tile decides where the item really lands and may hand it to a receiver standing on it
  if(toWhere instanceof Tile) {

    toWhere = this.resolveTileDestination(player, item, toWhere);

    if(toWhere === null) {
      return;
    }

    // A trashholder or mailbox takes the item instead of letting it come to rest on the tile
    if(this.handleTileReceiver(player, item, toWhere, fromWhere, fromIndex, count)) {
      return;
    }

  }

  // The destination decides whether it takes the item at all, and says why when it does not
  let addRefusal = toWhere.getAddRefusal(item, toIndex);

  if(addRefusal !== null) {
    return player.sendCancelMessage(addRefusal);
  }

  // It takes the item but not all of it
  let maximumCount = toWhere.getMaximumAddCount(item, toIndex);

  if(count > maximumCount) {
    return player.sendCancelMessage(`There is only room for ${maximumCount} of these here.`);
  }

  // The tiles on either end announce the arrival and the departure themselves
  if(this.moveThing(fromWhere, fromIndex, toWhere, toIndex, count) === null) {
    return player.sendCancelMessage("You cannot add this item here");
  }

}

MoveSystem.prototype.isCarriedByPlayer = function(player, place) {

  /*
   * MoveSystem.isCarriedByPlayer
   * Returns true unless the place is a container carried by somebody else
   */

  if(!(place instanceof Container)) {
    return true;
  }

  let topParent = place.getTopParent();

  if(!(topParent instanceof Player)) {
    return true;
  }

  // Must match
  return topParent === player;

}

MoveSystem.prototype.getPlaceRefusal = function(player, source, destination) {

  /*
   * MoveSystem.getPlaceRefusal
   * Returns why the player may not move things between these two places, or null when they may
   */

  if(!this.isCarriedByPlayer(player, source)) {
    return "This item does not belong to you.";
  }

  if(!this.isCarriedByPlayer(player, destination)) {
    return "This container does not belong to you.";
  }

  // The player has to stand next to whatever they take from
  if(source instanceof Tile || source instanceof Container) {
    if(!player.isBesidesThing(source)) {
      return "You need to get closer.";
    }
  }

  // Adding to a container requires standing next to it (a tile destination is a throw, gated by line of sight)
  if(destination instanceof Container && !player.isBesidesThing(destination)) {
    return "You need to get closer.";
  }

  return null;

}

MoveSystem.prototype.resolveTileDestination = function(player, item, tile) {

  /*
   * MoveSystem.resolveTileDestination
   * Returns the tile that the item really comes to rest on
   */

  // Throwing an item requires sight of where it is thrown, which may be a tile on another floor
  if(!gameServer.world.canThrowTo(player, tile)) {
    player.sendCancelMessage("You cannot throw this item here.");
    return null;
  }

  // Only an item that can be picked up is thrown onto another floor
  if(tile.getPosition().z !== player.getPosition().z && !item.isPickupable()) {
    player.sendCancelMessage("You cannot throw this item here.");
    return null;
  }

  // A stair or teleporter passes the item on to wherever the tile leads
  let destination = gameServer.world.lattice.findDestination(player, tile);

  if(destination === null) {
    player.sendCancelMessage("You cannot add this item here.");
    return null;
  }

  // An item thrown onto a teleporter reappears at the far end: flash both tiles
  if(destination !== tile && tile.getTeleporter() !== null) {
    gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
    gameServer.world.sendMagicEffect(destination.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  }

  return destination;

}

MoveSystem.prototype.handleTileReceiver = function(player, item, tile, source, sourceIndex, count) {

  /*
   * MoveSystem.handleTileReceiver
   * Offers the item to a receiver on the tile that destroys what it is given
   */

  // Swallows
  if(tile.isTrashholder()) {

    if(!tile.hasAttribute("allowpickupable") && !item.isPickupable()) {
      player.sendCancelMessage("You cannot add this item here.");
      return true;
    }

    this.destroyInTrashholder(source, sourceIndex, tile, count);
    return true;

  }

  // There is a mailbox: mail the item
  let mailbox = tile.getMailbox();

  if(mailbox === null) {
    return false;
  }

  // A unique mailbox handles the mail itself instead of posting it (e.g., the broadcast mailbox)
  if(mailbox.hasUniqueAction("mail")) {
    mailbox.emit("mail", player, mailbox, item, source, sourceIndex);
  } else {
    gameServer.world.mailSystem.post(player, item, source, sourceIndex);
  }

  return true;

}

MoveSystem.prototype.destroyInTrashholder = function(source, sourceIndex, trashholder, count) {

  /*
   * MoveSystem.destroyInTrashholder
   * Throws the item into the trashholder, which destroys it for good
   */

  gameServer.world.sendDistanceEffect(
    source.getPosition(),
    trashholder.getPosition(),
    CONST.EFFECT.PROJECTILE.DEATH
  );

  let effect = trashholder.getTrashEffect();

  if(effect !== null) {
    gameServer.world.sendMagicEffect(trashholder.getPosition(), effect);
  }

  let item = source.removeIndex(sourceIndex, count);

  if(item === null) {
    return;
  }

  item.cleanup();
  source.refresh();

}

MoveSystem.prototype.pushCreature = function(player, tile, destination) {

  /*
   * MoveSystem.pushCreature
   * Dragging the ground of a tile onto another tile means pushing whoever stands on it
   */

  if(!(destination instanceof Tile)) {
    return;
  }

  let creature = tile.getCreature();

  if(creature === null) {
    return;
  }

  player.pushHandler.push(creature, destination);

}

MoveSystem.prototype.moveThing = function(source, sourceIndex, destination, destinationIndex, count) {

  /*
   * MoveSystem.moveThing
   * Takes the item out of the source and hands it to the destination
   */

  let before = source.getNumberItems();
  let item = source.removeIndex(sourceIndex, count);

  // The source had nothing to give after all
  if(item === null) {
    return null;
  }

  // Taking an item out of a container closes the gap: everything behind it shifts down one place
  if(source instanceof Container && destination === source) {
    if(sourceIndex < destinationIndex && source.getNumberItems() < before) {
      destinationIndex = destinationIndex - 1;
    }
  }

  // Cannot add
  if(!destination.addThing(item, destinationIndex)) {
    source.addThing(item, sourceIndex);
    source.refresh();
    return null;
  }

  // Emit for prototype actions
  item.emit("move", item);

  // Must check spectators
  if(item instanceof Container || item instanceof Readable) {
    item.checkSpectators();
  }

  source.refresh();

  // Destination is different: refresh it too
  if(source !== destination) {
    destination.refresh();
  }

  return item;

}

export { MoveSystem };
