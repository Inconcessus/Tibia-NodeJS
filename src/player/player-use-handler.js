import CONFIG from "#config" with { "type": "json" };
import { GenericLock } from "../core/generic-lock.js";
import { Item } from "../items/item.js";
import { Tile } from "../world/tile.js";
import { Geometry } from "../core/geometry.js";
import { Container } from "../items/container.js";

const UseHandler = function(player) {

  /*
   * Class UseHandler
   * Wrapper for the logic that handles using items
   */

  // Always reference the parent player
  this.player = player;

  // The lock that prevents things being used too quickly
  this.useCooldown = new GenericLock();

}

UseHandler.prototype.handleTradeWith = function(packet) {

  /*
   * UseHandler.handleTradeWith
   * Called when a trade with packet is received
   */

  if(packet === null) {
    return;
  }

  let { toWhere } = packet;

  // Must be besides the from (using) item
  if(!this.player.isBesidesThing(toWhere)) {
    return this.player.sendCancelMessage("You are too far away.");
  }

  if(!(toWhere instanceof Tile)) {
    return;
  }

  let target = toWhere.getPlayer();

  if(target === null) {
    return;
  }

  gameServer.world.tradeSystem.requestTrade(this.player, target);

}

UseHandler.prototype.canReachContainer = function(container) {

  /*
   * UseHandler.canReachContainer
   * Returns true when the container is on the ground or carried by the player itself
   */

  let topParent = container.getTopParent();

  return topParent === this.player || topParent instanceof Tile;

}

UseHandler.prototype.handleActionUseWith = function(packet) {

  /*
   * UseHandler.handleActionUseWith
   * Called when a client request is made to use an item with another item
   */

  if(packet === null) {
    return;
  }

  // Both must be present in the packet
  if(packet.fromWhere === null || packet.toWhere === null) {
    return;
  }

  if(packet.fromWhere instanceof Container && !this.canReachContainer(packet.fromWhere)) {
    return this.player.sendCancelMessage("This item does not belong to you.");
  }

  if(packet.toWhere instanceof Container && !this.canReachContainer(packet.toWhere)) {
    return this.player.sendCancelMessage("This item does not belong to you.");
  }

  // Must be besides the from (using) item
  if(!this.player.isBesidesThing(packet.fromWhere)) {
    return this.player.sendCancelMessage("You are too far away.");
  }

  // Get the item being used
  let item = packet.fromWhere.peekIndex(packet.fromIndex);

  // If there is no item there is nothing to do
  if(item === null) {
    return;
  }

  // All use-with actions require an adjacent target unless explicitly ranged
  if(!item.allowsDistanceUseWith() && !this.player.isBesidesThing(packet.toWhere)) {
    return this.player.sendCancelMessage("You are too far away.");
  }

  // Must be within specified range
  if(!Geometry.isVisible(packet.fromWhere.getPosition(), packet.toWhere.getPosition(), 9, 7)) {
    return false;
  }

  // This function is not available
  if(this.useCooldown.isLocked()) {
    return this.player.sendCancelMessage("You are exhausted.");
  }

  // Lock the action for the coming global cooldown
  this.useCooldown.lockMilliseconds(CONFIG.WORLD.GLOBAL_COOLDOWN_MS);

  // Delegate to the item itself
  item.handleUseWith(this.player, packet.fromWhere, packet.fromIndex, packet.toWhere, packet.toIndex);

  // Emit the event for the prototype listeners
  item.emit("useWith", this.player, item, packet.toWhere, packet.toIndex);

  // The target answers for itself too: a quest item reacts to whatever is used on it, and is
  // handed (player, itself, source) so its listener can tell what it was that touched it
  let target = packet.toWhere.peekIndex(packet.toIndex);

  if(target !== null) {
    target.emit("useWith", this.player, target, item, packet.fromWhere, packet.fromIndex);
  }

}

UseHandler.prototype.handleItemRotate = function(packet) {

  /*
   * UseHandler.handleItemRotate
   * Callback fired when an item is rotated
   */

  if(packet === null) {
    return;
  }

  // Only items on tiles can be rotated
  if(!(packet.toWhere instanceof Tile)) {
    return;
  }

  // Must be besides the from (using) item
  if(!this.player.isBesidesThing(packet.toWhere)) {
    return this.player.sendCancelMessage("You are too far away.");
  }

  // Delegate to the appropriate handler
  let item = packet.toWhere.peekIndex(packet.toIndex);

  if(item === null) {
    return;
  }

  // May be a tile
  if(!(item instanceof Item)) {
    return;
  }

  if(item.hasUniqueId() || item.hasActionId()) {
    return;
  }

  // Default rotate the item
  if(!item.isRotateable()) {
    return;
  }

  // This function is not available
  if(this.useCooldown.isLocked()) {
    return this.player.sendCancelMessage("You are exhausted.");
  }

  // Lock the action for the coming global cooldown
  this.useCooldown.lockMilliseconds(CONFIG.WORLD.USE_COOLDOWN_MS);

  return item.rotate();

}

UseHandler.prototype.handleItemUse = function(packet) {

  /*
   * UseHandler.handleItemUse
   * Handles a use event for the tile
   */

  if(packet === null) {
    return;
  }

  // An invalid tile or container was requested
  if(packet.toWhere === null) {
    return;
  }

  // Must be besides the from (using) item
  if(!this.player.isBesidesThing(packet.toWhere)) {
    return this.player.sendCancelMessage("You are too far away.");
  }

  // Delegate to the appropriate handler
  let item = packet.toWhere.peekIndex(packet.toIndex);

  if(item === null) {
    return;
  }

  // If not your items: block
  if(packet.toWhere instanceof Container && !this.canReachContainer(packet.toWhere)) {
    if(!(item instanceof Container)) {
      return this.player.sendCancelMessage("This container does not belong to you.");
    }
  }

  // This function is not available
  if(this.useCooldown.isLocked()) {
    return this.player.sendCancelMessage("You are exhausted.");
  }

  // Lock the action for the coming global cooldown
  this.useCooldown.lockMilliseconds(CONFIG.WORLD.USE_COOLDOWN_MS);

  // A thing whose unique answers the use itself does not also do what its class does: a quest
  // chest hands over its reward instead of opening
  if(!item.hasUniqueAction("use")) {
    item.handleUse(this.player);
  }

  // Both the instance listeners (e.g., unique actions) and the prototype listeners of the kind
  item.emit("use", this.player, item, packet.toWhere, packet.toIndex);

}

export { UseHandler };
