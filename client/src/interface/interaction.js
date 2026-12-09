import { Equipment } from "../entities/equipment.js";
import { TradeBox } from "../entities/trade-box.js";
import { Container } from "../entities/container.js";
import { Tile } from "../world/tile.js";
import { Position } from "../core/position.js";
import { ItemMovePacket, ItemLookPacket, ItemUsePacket, ItemUseWithPacket, PlayerTurnPacket } from "../network/protocol.js";

const Interaction = function() {

  /*
   * Class Interaction
   * Semantic game interaction API (primary, use, look, move, use-with); owns no event listeners
   */

  // Multi-use ("use with") crosshair state
  this.multiUseObject = null;

  // Object the cursor currently hovers, consumed by the renderer
  this.currentHoverObject = null;
  this.hoverCreature = null;

}

Interaction.prototype.getCurrentHoverObject = function() {

  /*
   * Interaction.getCurrentHoverObject
   * Returns the current object that is being hovered over
   */

  return this.currentHoverObject;

}

Interaction.prototype.writeItemMove = function(fromObject, toObject, count) {

  /*
   * Interaction.writeItemMove
   * Creates a packet to send an item to the server
   */

  gameClient.send(new ItemMovePacket(fromObject, toObject, count));

}

Interaction.prototype.setCursor = function(which) {

  /*
   * Interaction.setCursor
   * Updates the cursor style for the entire document
   */

  document.body.style.cursor = which;

}

Interaction.prototype.getWorldObject = function(event) {

  /*
   * Interaction.getWorldObject
   * Returns an object from the world, or null when the pointer is over no tile
   */

  let tile = gameClient.renderer.screen.getWorldCoordinates(event);

  if(tile === null) {
    return null;
  }

  // Objects taken from the world are always at index 0
  return new Object({
    "source": CONST.SPACE.TILE,
    "which": tile,
    "index": 0
  });

}

Interaction.prototype.getUseObject = function(object) {

  /*
   * Interaction.getUseObject
   * Resolves a picked world object to the tile on the player's floor in the same line of sight
   */

  // Slots are not on a floor
  if(object.source !== CONST.SPACE.TILE) {
    return object;
  }

  let position = object.which.getPosition();
  let z = gameClient.player.getPosition().z;

  // A ground above the player blocks the view of the player's floor
  if(position.z > z && object.which.id !== 0) {
    return object;
  }

  // Floors in one line of sight are shifted diagonally by their difference in level
  return new Object({
    "source": CONST.SPACE.TILE,
    "which": gameClient.world.getTileFromWorldPosition(new Position(position.x + z - position.z, position.y + z - position.z, z)),
    "index": 0
  });

}

Interaction.prototype.getCreatureObject = function(creature) {

  /*
   * Interaction.getCreatureObject
   * Returns a world object for the tile a creature stands on
   */

  let tile = gameClient.world.getTileFromWorldPosition(creature.getPosition());

  if(tile === null) {
    return null;
  }

  return new Object({
    "source": CONST.SPACE.TILE,
    "which": tile,
    "index": 0
  });

}

Interaction.prototype.look = function(object) {

  /*
   * Interaction.look
   * Sends a look request for the object to the server
   */

  gameClient.send(new ItemLookPacket(object));

}

Interaction.prototype.turn = function(direction) {

  /*
   * Interaction.turn
   * Faces the player a direction and informs the server, ignoring a turn that changes nothing
   */

  if(direction === null) {
    return;
  }

  // Already facing this way
  if(gameClient.player.getDirection() === direction) {
    return;
  }

  gameClient.send(new PlayerTurnPacket(direction));

}

Interaction.prototype.primary = function(object) {

  /*
   * Interaction.primary
   * The default no-modifier action: walk to a tile (items have none)
   */

  // Only the game world responds to a plain activation
  if(!(object.which instanceof Tile)) {
    return;
  }

  let movement = gameClient.player.movementSystem;

  // A tap while auto-walking cancels it, so touch can stop a walk without the Escape key
  if(movement.pathfinder.isFollowingPath()) {
    movement.pathfinder.setPathfindCache(null);
    return;
  }

  // A single step is already in progress
  if(movement.isMoving()) {
    return;
  }

  // Delegate to pathfinder for movement
  return movement.pathfinder.findPath(
    gameClient.player.getPosition(),
    object.which.getPosition()
  );

}

Interaction.prototype.use = async function(object) {

  /*
   * Interaction.use
   * The ambient use gesture: attacks a creature on the tile, otherwise uses the item beneath it
   */

  if(object.which instanceof Tile && this.hasTargetCreature(object.which)) {

    // Client side check
    if(gameClient.player.isInProtectionZone()) {
      return gameClient.interface.setCancelMessage("You may not attack from within protection zone.");
    }

    return gameClient.player.targetMonster(object.which.getCreatures());

  }

  return this.useItem(object);

}

Interaction.prototype.useItem = async function(object) {

  /*
   * Interaction.useItem
   * Uses an item directly (slot at once, tile after stepping into range)
   */

  // Slot items are always immediately usable
  if(!(object.which instanceof Tile)) {
    return this.executeUse(object, object.which.peekIndex(object.index));
  }

  let tile = object.which;
  let item = tile.peekIndex(object.index);

  // Adjacent: use it now
  if(tile.getPosition().besides(gameClient.player.getPosition())) {
    return this.executeUse(object, item);
  }

  // Otherwise step within range one, then use only if the item survived the walk
  let resolved = await gameClient.player.movementSystem.pathfinder.findPath(
    gameClient.player.getPosition(),
    tile.getPosition(),
    1
  );

  if(!resolved) {
    return;
  }

  if(item === tile.peekIndex(object.index)) {
    return this.executeUse(object, item);
  }

}

Interaction.prototype.executeUse = function(object, item) {

  /*
   * Interaction.executeUse
   * Uses an item immediately once it is reachable
   */

  if(item !== null && item.isMultiUse()) {
    return this.setMultiUseItem(object);
  }

  return gameClient.send(new ItemUsePacket(object));

}

Interaction.prototype.useHotkeyItem = function(binding) {

  /*
   * Interaction.useHotkeyItem
   * Uses the first item matching a hotkey binding in the equipment or an opened container, aiming a multi-use item first
   */

  let object = gameClient.player.containerSystem.findItem(binding);

  if(object === null) {
    return gameClient.interface.setCancelMessage("You do not have this object in an open container.");
  }

  return this.useItem(object);

}

Interaction.prototype.hasTargetCreature = function(tile) {

  /*
   * Interaction.hasTargetCreature
   * Returns true when the tile holds a creature other than the player
   */

  for(let creature of tile.getCreatures()) {
    if(creature !== gameClient.player) {
      return true;
    }
  }

  return false;

}

Interaction.prototype.getContainerObject = function(event, target = event.target) {

  /*
   * Interaction.getContainerObject
   * Returns the container and slot index for a slot element
   */

  // The slot carries its own index; a parent carries the container index
  let containerElement = target.closest("[data-container-index]");
  let containerIndex = Number(containerElement.getAttribute("data-container-index"));
  let slotIndex = Number(target.getAttribute("data-slot-index"));
  let container = gameClient.player.containerSystem.getContainer(containerIndex);

  // The container may have closed since its slots were rendered
  if(container === null) {
    return null;
  }

  return new Object({
    "source": CONST.SPACE.SLOT,
    "which": container,
    "index": slotIndex
  });

}

Interaction.prototype.getContainerDropObject = function(event) {

  /*
   * Interaction.getContainerDropObject
   * Resolves a drop over a container window but off its slots to that container's next free slot
   */

  let element = document.elementFromPoint(event.clientX, event.clientY);

  if(element === null) {
    return null;
  }

  let containerElement = element.closest("[data-container-index]");

  if(containerElement === null) {
    return null;
  }

  let container = gameClient.player.containerSystem.getContainer(Number(containerElement.getAttribute("data-container-index")));

  // Equipment places by exact body slot and a closed window has none; every other container appends
  if(container === null || container instanceof Equipment) {
    return null;
  }

  return new Object({
    "source": CONST.SPACE.SLOT,
    "which": container,
    "index": container.items.length
  });

}

Interaction.prototype.getHoverItem = function() {

  /*
   * Interaction.getHoverItem
   * Returns the top item the mouse hovers over or null when a creature takes priority
   */

  // A creature on the tile takes priority over its top item
  if(this.getHoverCreature() !== null) {
    return null;
  }

  let object = this.getCurrentHoverObject();

  if(object === null) {
    return null;
  }

  return object.which.peekIndex(object.index);

}

Interaction.prototype.getHoverCreature = function() {

  /*
   * Interaction.getHoverCreature
   * Returns the creature hovered on the game screen or through the interface
   */

  let object = this.getCurrentHoverObject();

  if(object === null || object.source !== CONST.SPACE.TILE) {
    return this.hoverCreature;
  }

  if(!object.which.hasCreatures()) {
    return null;
  }

  return object.which.getCreatures().values().next().value;

}

Interaction.prototype.setHoverCreature = function(creature) {

  /*
   * Interaction.setHoverCreature
   * Sets the creature hovered through the interface
   */

  this.currentHoverObject = null;
  this.hoverCreature = creature;

}

Interaction.prototype.clearHoverCreature = function(creature) {

  /*
   * Interaction.clearHoverCreature
   * Clears the interface creature hover only if it still points at the supplied creature
   */

  if(this.hoverCreature === creature) {
    this.hoverCreature = null;
  }

}

Interaction.prototype.performMove = async function(fromObject, toObject, shiftKey, promptCount) {

  /*
   * Interaction.performMove
   * Resolves how much of the item to move (whole stack, one, or a modal-chosen count) and writes the move
   */

  // Check whether there is actually an item being moved
  let item = fromObject.which.peekIndex(fromObject.index);

  // Still write item move maybe there is a creature: pushing
  if(item === null) {
    return this.writeItemMove(fromObject, toObject, 1);
  }

  // The item cannot be moved, unless a creature stands on the tile to be pushed past it
  // (an unmoveable thing like a blood splash under the creature does not stop the push)
  if(!item.isMoveable()) {

    if(fromObject.which instanceof Tile && fromObject.which.hasCreatures()) {
      return this.writeItemMove(fromObject, toObject, 1);
    }

    return;
  }

  // Only an item that can be picked up is thrown onto another floor
  if(toObject.which instanceof Tile && toObject.which.getPosition().z !== gameClient.player.getPosition().z && !item.isPickupable()) {
    return gameClient.interface.setCancelMessage("You cannot throw this item here.");
  }

  // Stackable and shift is down: move one
  if(item.isStackable() && shiftKey) {
    return this.writeItemMove(fromObject, toObject, 1);
  }

  // Ask the modal for a specific count, then perform the move here
  if(promptCount && item.isStackable() && item.getCount() > 1) {
    let count = await gameClient.interface.modalManager.open("move-item-modal", { item });
    if(count !== null) {
      this.writeItemMove(fromObject, toObject, count);
    }
    return;
  }

  // Only a stack has a count: the field of anything else carries a fluid type or the number of a key
  if(!item.isStackable()) {
    return this.writeItemMove(fromObject, toObject, 1);
  }

  // Default: move the entire stack
  return this.writeItemMove(fromObject, toObject, item.getCount());

}

Interaction.prototype.move = async function(fromObject, toObject, shiftKey, promptCount) {

  /*
   * Interaction.move
   * Drag-and-drop of an item, stepping toward a world source that is out of reach before moving it
   */

  // Slot sources and adjacent world sources move at once
  if(!(fromObject.which instanceof Tile) || fromObject.which.getPosition().besides(gameClient.player.getPosition())) {
    return this.performMove(fromObject, toObject, shiftKey, promptCount);
  }

  // Remember the item so the move only fires if it survives the walk toward it
  let item = fromObject.which.peekIndex(fromObject.index);

  // Otherwise step within range one, then move only if the walk reached the source
  let resolved = await gameClient.player.movementSystem.pathfinder.findPath(
    gameClient.player.getPosition(),
    fromObject.which.getPosition(),
    1
  );

  if(!resolved) {
    return;
  }

  // The item was taken or changed during the walk
  if(item !== fromObject.which.peekIndex(fromObject.index)) {
    return;
  }

  return this.performMove(fromObject, toObject, shiftKey, promptCount);

}

Interaction.prototype.useWith = async function(fromObject, toObject) {

  /*
   * Interaction.useWith
   * Completes a multi-use by applying the held item to a target
   */

  // Reset the multi-use state, cursor and body flag before dispatching the use-with
  this.setMultiUseItem(null);

  // Slot targets and adjacent world targets apply at once
  if(!(toObject.which instanceof Tile) || toObject.which.getPosition().besides(gameClient.player.getPosition())) {
    return gameClient.send(new ItemUseWithPacket(fromObject, toObject));
  }

  // A ranged item (fishing rod, rune) reaches a distant tile without stepping in: the server
  // rejects the use when the target is out of range
  let fromItem = fromObject.which.peekIndex(fromObject.index);

  if(fromItem !== null && fromItem.allowsDistanceUseWith()) {
    return gameClient.send(new ItemUseWithPacket(fromObject, toObject));
  }

  // Remember the target so the use-with only fires if it survives the walk toward it
  let item = toObject.which.peekIndex(toObject.index);

  // Otherwise step within range one, then apply only if the walk reached the target
  let resolved = await gameClient.player.movementSystem.pathfinder.findPath(
    gameClient.player.getPosition(),
    toObject.which.getPosition(),
    1
  );

  if(!resolved) {
    return;
  }

  // The target was taken or changed during the walk
  if(item !== toObject.which.peekIndex(toObject.index)) {
    return;
  }

  gameClient.send(new ItemUseWithPacket(fromObject, toObject));

}

Interaction.prototype.hover = function(event, target = event.target) {

  /*
   * Interaction.hover
   * Updates the hovered object and cursor from a pointer position (mouse only)
   */

  // Must be connected to the gameserver
  if(!gameClient.gameLoop.isRunning()) {
    return;
  }

  // Update with the current pointer position
  this.currentHoverObject = this.getSelectedObject(event, target);

  // Update cursor as required
  this.updateCursorMove();

}

Interaction.prototype.updateCursorMove = function() {

  /*
   * Interaction.updateCursorMove
   * Updates the cursor from the currently hovered object
   */

  // Block when shift or control pressed
  if(gameClient.keyboard.isShiftDown() || gameClient.keyboard.isControlDown()) {
    return window.getSelection().removeAllRanges();
  }

  // Block when using an item
  if(this.multiUseObject !== null) {
    return window.getSelection().removeAllRanges();
  }

  // Creatures take priority over items
  if(this.getHoverCreature() !== null) {
    return this.setCursor("pointer");
  }

  let object = this.getCurrentHoverObject();

  if(object === null) {
    return this.setCursor("auto");
  }

  if(object.which instanceof Equipment || object.which instanceof Container || object.which instanceof TradeBox) {
    if(object.which.peekIndex(object.index) !== null) {
      return this.setCursor("grab");
    } else {
      return this.setCursor("auto");
    }
  }

  // In gameworld but nothing there
  if(object.which.getItems().length === 0) {
    return this.setCursor("auto");
  }

  let item = object.which.peekIndex();

  if(item.isPickupable() || item.isMoveable()) {
    return this.setCursor("grab");
  }

  this.setCursor("auto");

}

Interaction.prototype.setMultiUseItem = function(object) {

  /*
   * Interaction.setMultiUseItem
   * Saves a reference to the item that is being moved or used
   */

  // Flag the body so the use-with crosshair survives the hover cursor of slots
  document.body.classList.toggle("use-with", object !== null);

  if(object === null) {
    this.setCursor("auto");
  } else {
    this.setCursor("crosshair");
  }

  this.multiUseObject = object;

}

Interaction.prototype.getSelectedObject = function(event, target = event.target) {

  /*
   * Interaction.getSelectedObject
   * Resolves a pointer position to a game object (world tile or container slot)
   */

  // The clicked element is the screen or a container slot
  if(target === gameClient.renderer.screen.canvas) {
    return this.getWorldObject(event);
  } else if(target.hasAttribute("data-slot-index")) {
    return this.getContainerObject(event, target);
  }

  return null;

}

export { Interaction };
