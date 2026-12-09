import { Thing } from "../entities/thing.js";
import { Geometry } from "../core/geometry.js";
import { Position } from "../core/position.js";
import { PropBitFlag } from "../core/bitflag.js";
import { FrameGroup } from "../rendering/frame-group.js";
import { PathfinderNode } from "./pathfinder-node.js";

const Tile = function(packet, position) {

  /*
   * Class Tile
   * Container for a tile in the gameworld
   */

  // Inherits from thing
  Thing.call(this, packet.id);

  // Tile properties
  this.flags = packet.flags;
  this.items = packet.items;
  this.position = position;

  // Current creatures on the tile
  this.creatures = new Set();

  // Animations that belong to the tile
  this.animations = new Set();

  // Set of deferred entities to render when moving
  this.deferredCreatures = new Set();

}

Tile.prototype = Object.create(Thing.prototype);
Tile.prototype.constructor = Tile;

Tile.prototype.getCreatures = function() {

  /*
   * Tile.getCreatures
   * Returns the set of creatures on the tile
   */

  return this.creatures;

}

Tile.prototype.getAnimations = function() {

  /*
   * Tile.getAnimations
   * Returns the animations that exist on a tile
   */

  return this.animations;

}

Tile.prototype.getFriction = function() {

  /*
   * Tile.getFriction
   * Gets the friction (speed) of a particular tile
   */

  return this.getDataObject().properties.speed;

}

Tile.prototype.addDeferredCreatureRender = function(creature) {

  /*
   * Tile.addDeferredCreatureRender
   * Adds the creature to the list of deferred creatures to render
   */

  this.deferredCreatures.add(creature);

}

Tile.prototype.hasItems = function() {

  /*
   * Tile.hasItems
   * Returns true if there are items on the tile
   */

  return this.getItems().length > 0;

}

Tile.prototype.getItems = function() {

  /*
   * Tile.getItems
   * Returns the array of items on the tile
   */

  return this.items;

}

Tile.prototype.isNoLogoutZone = function() {

  /*
   * Tile.isNoLogoutZone
   * Tile has the no logout zone bit set
   */

  return Boolean(this.flags & 8);

}

Tile.prototype.isProtectionZone = function() {

  /*
   * Tile.isProtectionZone
   * Tile has the protection zone bit set
   */

  return Boolean(this.flags & 1);

}

Tile.prototype.skipRender = function() {

  /*
   * Tile.skipRender
   * Returns true if this tile can be skipped for rendering entirely
   */

  return this.id === 0 && this.getItems().length === 0;

}

Tile.prototype.disablePathfinding = function() {

  /*
   * Tile.disablePathfinding
   * Deletes the node
   */

  delete this.pathfinderNode;

}

Tile.prototype.enablePathfinding = function(target) {

  /*
   * Tile.enablePathfinding
   * Clears A* pathfinding parameters and resets it
   */

  this.pathfinderNode = new PathfinderNode();

}

Tile.prototype.getPosition = function() {

  /*
   * Tile.getPosition
   * Implements the position API to return the position of a thing
   */

  return this.position;

}

Tile.prototype.getFullElevation = function() {

  /*
   * Tile.getFullElevation
   * Returns the total elevation of the tile
   */

  let elevation = 0;

  for(let item of this.getItems()) {
    elevation = elevation + item.getElevation();
  }

  return elevation;

}

Tile.prototype.deleteAnimation = function(animation) {

  /*
   * Tile.deleteAnimation
   * Deletes an animation from the tile
   */

  this.animations.delete(animation);

}

Tile.prototype.addAnimation = function(animation) {

  /*
   * Tile.addAnimation
   * Adds an animation to the tile
   */

  this.animations.add(animation);

}

Tile.prototype.hasMaximumElevation = function() {

  /*
   * Tile.hasMaximumElevation
   * Returns true if the tile has reached maximum elevation
   */

  return this.getFullElevation() === 0.75;

}

Tile.prototype.getNeighbours = function() {

  /*
   * Tile.getNeighbours
   * Returns the neighbouring tiles that are used for pathfinding
   */

  return this.neighbours;

}

Tile.prototype.addCreature = function(creature) {

  /*
   * Tile.addCreature
   * Adds a creature to the tile
   */

  this.creatures.add(creature);

}

Tile.prototype.removeCreature = function(creature) {

  /*
   * Tile.removeCreature
   * Removes a creature from the tile
   */

  this.creatures.delete(creature);

}

Tile.prototype.isItemBlocked = function() {

  /*
   * Tile.isItemBlocked
   * Return true if the tile cannot be walked on
   */

  // Go over all items
  for(let item of this.getItems()) {
    if(!item.isWalkable()) {
      return true;
    }
  }

  return false;

}

Tile.prototype.isPathable = function() {

  /*
   * Tile.isPathable
   * Returns true when the tile and its items can be considered for pathfinding
   */

  if(!Thing.prototype.isPathable.call(this)) {
    return false;
  }

  for(let item of this.getItems()) {
    if(!item.isPathable()) {
      return false;
    }
  }

  return true;

}

Tile.prototype.isTranslucent = function() {

  /*
   * Tile.isTranslucent
   * Returns true if the tile is completely translucent
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagTranslucent);

}

Tile.prototype.hasCreatures = function() {

  /*
   * Tile.hasCreatures
   * Returns true if the tile has any creatures on it
   */

  return this.getCreatures().size > 0;

}

Tile.prototype.hasPlayer = function() {

  /*
   * Tile.hasPlayer
   * Returns true if the tile has a player on it
   */

  return Array.from(this.getCreatures()).filter(x => x.type === CONST.TYPES.PLAYER).length > 0;

}

Tile.prototype.getWeight = function(current) {

  /*
   * Tile.getWeight
   * Returns the A* cost of walking on a tile
   */

  // Moving diagonally is not preferred
  if(Geometry.isDiagonal(this.getPosition(), current.getPosition())) {
    return 3 * this.getFriction();
  }

  // Currently implemented as a constant
  return this.getFriction();

}

Tile.prototype.getStaticWeight = function() {

  /*
   * Tile.getStaticWeight
   * Returns the cost of pathing over the tile ignoring the creatures that happen to stand on it
   */

  // Identifier 0 means that the tile does not exist and is therefore blocked
  if(this.getId() === 0) {
    return 0;
  }

  // Only a ground can be walked on and carries the friction
  if(!this.hasFlag(PropBitFlag.prototype.flags.DatFlagGround)) {
    return 0;
  }

  // The tile cannot be walked on (e.g., water)
  if(this.hasFlag(PropBitFlag.prototype.flags.DatFlagNotWalkable)) {
    return 0;
  }

  // Is blocked by an item or excluded from pathfinding
  if(this.isItemBlocked() || !this.isPathable()) {
    return 0;
  }

  // Zero is reserved for tiles that cannot be walked on
  return this.getFriction().clamp(1, 255);

}

Tile.prototype.isOccupied = function() {

  /*
   * Tile.isOccupied
   * Returns true when the path is occupied with a unwalkable object
   */

  // Identifier 0 means that the tile does not exist and is therefore blocked
  if(this.getId() === 0) {
    return true;
  }

  // The tile cannot be walked on (e.g., water)
  if(this.hasFlag(PropBitFlag.prototype.flags.DatFlagNotWalkable)) {
    return true;
  }

  // Is blocked by an item
  if(this.isItemBlocked()) {
    return true;
  }

  // Can not walk through entities
  if(this.hasCreatures()) {
    return true;
  }

  // Available
  return false;

}

Tile.prototype.peekIndex = function() {

  /*
   * Tile.peekIndex
   * Returns the top monster of a tile
   */

  // No items
  if(this.items.length === 0) {
    return null;
  }

  return this.items.last();

}

Tile.prototype.getScore = function() {

  /*
   * Tile.getScore
   * Returns the A* score of the pathfinding node on the tile
   */

  // Currently implemented as a constant
  return this.pathfinderNode.getScore();

}

Tile.prototype.getPattern = function() {

  /*
   * Tile.getPattern
   * Returns the pattern of a tile
   */

  let proto = this.getDataObject().getFrameGroup(FrameGroup.prototype.NONE);

  // Mod the world position with the pattern position
  return new Position(
    this.position.x % proto.pattern.x,
    this.position.y % proto.pattern.y,
    this.position.z % proto.pattern.z
  );

}

export { Tile };
