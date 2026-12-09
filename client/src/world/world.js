import { Clock } from "./clock.js";
import { Lattice } from "./lattice.js";

const World = function(width, height, depth) {

  /*
   * Class World
   * Container for the game world
   */

  this.width = width;
  this.height = height;
  this.depth = depth;

  // The lattice
  this.lattice = new Lattice(width, height, depth);

  // Reference to all active creatures
  this.activeCreatures = new Map();

  // Clock
  this.clock = new Clock();

}

World.prototype.getActiveCreatures = function() {

  /*
   * World.getActiveCreatures
   * Returns the map of active creatures
   */

  return this.activeCreatures;

}

World.prototype.addCreature = function(creature) {

  /*
   * World.addCreature
   * Adds a creature to the gameworld
   */

  let tile = this.getTileFromWorldPosition(creature.getPosition());

  if(tile === null) {
    return;
  }

  tile.addCreature(creature);

  // Reference
  this.activeCreatures.set(creature.getId(), creature);

}

World.prototype.removeCreature = function(creature) {

  /*
   * World.removeCreature
   * Removes a creature from the gameworld
   */

  // Get the tile of the creature
  let tile = this.getTileFromWorldPosition(creature.getPosition());

  if(tile === null) {
    return;
  }

  // Delete it from the tile
  tile.removeCreature(creature);

  // If targeted by the player: remove
  if(gameClient.player.getTarget() === creature) {
    gameClient.player.setTarget(null);
  }

  // If followed by the player: stop trailing the creature that just left the world
  if(gameClient.player.getFollowTarget() === creature) {
    gameClient.player.setFollowTarget(null);
  }

  // Clean up the DOM
  creature.remove();

  // Finally delete the reference
  this.activeCreatures.delete(creature.getId());

}

World.prototype.handleCreatureMove = function(id, position, speed) {

  /*
   * World.handleCreatureMove
   * Handles movement of a creature with a particular identifier to position
   */

  // Fetch the creature
  let creature = this.getCreature(id);

  if(creature === null) {
    return false;
  }

  // Do nothing if the creature is already on that position
  if(position.equals(creature.getPosition())) {
    return false;
  }

  let fromTile = this.getTileFromWorldPosition(creature.getPosition());
  let toTile = this.getTileFromWorldPosition(position);

  if(fromTile === null || toTile === null) {
    return false;
  }

  fromTile.removeCreature(creature);
  toTile.addCreature(creature);

  // Actually update the actual creature position
  creature.movementSystem.moveTo(position, speed);

  // A client-side follow re-paths toward its target each time that target takes a step
  if(gameClient.player.isCreatureFollow(creature)) {
    gameClient.player.updateFollow();
  }

  return true;

}

World.prototype.getCreature = function(id) {

  /*
   * World.getCreature
   * Returns a creature from the list by id of active creatures or null
   */

  // Unavailable
  if(!this.activeCreatures.has(id)) {
    return null;
  }

  return this.activeCreatures.get(id);

}

World.prototype.checkChunks = function() {

  /*
   * World.checkChunks
   * Will drop buffered chunks that do not need to be kept in memory
   */

  // Player moves: drop references to entities not in sector
  for(let creature of this.activeCreatures.values()) {
    
    // Never drop reference to self
    if(gameClient.player === creature) {
      continue;
    }

    // If not in an adjacent chunk remove the reference
    if(!this.lattice.isActiveChunk(creature.getChunk())) {
      this.removeCreature(creature);
    }

  }

  this.lattice.checkChunks();

}

World.prototype.isValidWorldPosition = function(worldPosition) {

  /*
   * World.isValidWorldPosition
   * Returns whether the given position is inside the world bounds
   */

  return worldPosition.x >= 0 &&
         worldPosition.y >= 0 &&
         worldPosition.z >= 0 &&
         worldPosition.x < this.width &&
         worldPosition.y < this.height &&
         worldPosition.z < this.depth;

}

World.prototype.getTileFromWorldPosition = function(worldPosition) {
  
  /*
   * World.getTileFromWorldPosition
   * Returns tile based on a world position
   */

  // First get the chunk
  let chunk = this.lattice.getChunkFromWorldPosition(worldPosition);

  if(chunk === null) {
    return null;
  }

  // Get the tile from within the chunk
  return chunk.getTileFromWorldPosition(worldPosition);

}

World.prototype.canStepDown = function(currentPosition, position) {

  /*
   * World.canStepDown
   * Returns true if it is possible for the client to step down
   */

  // Diagonal is not allowed
  if(currentPosition.isDiagonal(position)) {
    return false;
  }

  // Check tile below the one being stepped on
  let belowTile = this.getTileFromWorldPosition(position.down());

  if(belowTile === null) {
    return false;
  }

  if(belowTile.isOccupied()) {
    return false;
  }

  if(!belowTile.hasMaximumElevation()) {
    return false;
  }

  return true;

}

World.prototype.canStepUp = function(currentPosition, position) {

  /*
   * World.canStepUp
   * Returns true if the player can step up
   */

  // Diagonal is not allowed
  if(currentPosition.isDiagonal(position)) {
    return false;
  }

  let destinationTile = this.getTileFromWorldPosition(position.up());

  // Impossible
  if(destinationTile === null) {
    return false;
  }

  // Is occuppied
  if(destinationTile.isOccupied()) {
    return false;
  }

  // Must not be blocked above
  let aboveTile = this.getTileFromWorldPosition(currentPosition.up());

  if(aboveTile === null) {
    return true;
  }

  if(aboveTile.id !== 0) {
    return false;
  }

  return true;

}

World.prototype.isClientMoveAvailable = function(currentPosition, position) {

  /*
   * World.isClientMoveAvailable
   * Client side code to check whether a player can move before the server is informed
   */

  // Get the tile from the position to be moved to
  let tile = this.getTileFromWorldPosition(position);

  // Is blocked by creatures: block
  if(tile.getCreatures().size > 0) {
    return null
  }

  // Elevation change handling from high to low
  if(tile.id === 0) {
    if(this.canStepDown(currentPosition, position)) {
      return this.getTileFromWorldPosition(position.down());
    }
  }

  // Player is standing on elevation (e.g., parcels)
  if(this.getTileFromWorldPosition(currentPosition).hasMaximumElevation()) {
    if(this.canStepUp(currentPosition, position)) {
      return this.getTileFromWorldPosition(position.up());
    }
  }

  if(tile.isOccupied()) {
    return null;
  }

  return tile;

}

export { World };
