import CONFIG from "#config" with { "type": "json" };
import { Chunk } from "./chunk.js";
import { Pathfinder } from "./pathfinder.js";
import { Player } from "../player/player.js";
import { Position } from "../core/position.js";

const Lattice = function(size) {

  /*
   * Class Lattice
   * Container for the chunk lattice that blocks all chunks together
   */

  // Size of the world
  this.width = size.x;
  this.height = size.y;
  this.depth = size.z;

  // Determine the number of chunks on the map on each axis
  this.nChunksWidth = this.width / CONFIG.WORLD.CHUNK.WIDTH;
  this.nChunksHeight = this.height / CONFIG.WORLD.CHUNK.HEIGHT;
  this.nChunksDepth = this.depth / CONFIG.WORLD.CHUNK.DEPTH;

  // Create an A* pathfinder class inside the lattice
  this.pathfinder = new Pathfinder();

  // Create the chunks and tiles and save reference to memory
  this.chunks = new Map();

}

Lattice.prototype.getWidth = function() {

  /*
   * Lattice.getWidth
   * Returns the width of the gameworld
   */

  return this.width;

}

Lattice.prototype.getHeight = function() {

  /*
   * Lattice.getHeight
   * Returns the height of the gameworld
   */

  return this.height;

}

Lattice.prototype.getDepth = function() {

  /*
   * Lattice.getDepth
   * Returns the depth of the gameworld
   */

  return this.depth;

}

Lattice.prototype.findPath = function(creature, fromPosition, toPosition, distance) {

  /*
   * Lattice.findPath
   * Finds a path between two positions in the lattice
   */

  if(fromPosition === null || toPosition === null) {
    return new Array();
  }

  // Same position
  if(fromPosition.equals(toPosition)) {
    return new Array();
  }

  // Not on the same floor
  if(!fromPosition.isSameFloor(toPosition)) {
    return new Array();
  }

  if(distance === 1 && fromPosition.besides(toPosition)) {
    return new Array();
  }

  // Get the tiles
  let fromTile = this.getTileFromWorldPosition(fromPosition);
  let toTile = this.getTileFromWorldPosition(toPosition);
  
  // No path between non-existing tiles
  if(fromTile === null || toTile === null) {
    return new Array();
  }

  // If the target is blocked do not even attempt pathfinding
  if(distance === 0 && creature.isTileOccupied(toTile)) {
    return new Array();
  }

  if(!toTile.neighbours) {
    return new Array();
  }

  // A target that is blocked in every direction has no route: skip searching its whole window
  if(toTile.neighbours.every(x => creature.isTileOccupied(x))) {
    return new Array();
  }

  // Delegate
  return this.pathfinder.search(creature, fromTile, toTile, distance);

}

Lattice.prototype.getSpectatingChunks = function(position) {

  /*
   * Lattice.getSpectatingChunks
   * Returns the spectating chunks for a given position
   */

  let chunk = this.getChunkFromWorldPosition(position);

  if(chunk === null) {
    return new Array();
  }

  // All neighbours need to be updated
  return chunk.neighbours;

}

Lattice.prototype.getChunksInRadius = function(position, radius) {

  /*
   * Lattice.getChunksInRadius
   * Returns all existing chunks within a square chunk radius around a world position
   */

  let chunk = this.getChunkFromWorldPosition(position);

  if(chunk === null) {
    return new Array();
  }

  let chunks = new Array();

  // Walk the square of chunk positions around the center chunk (radius is measured in chunks)
  for(let chunkPosition of chunk.getPosition().getSquare(radius)) {

    let neighbour = this.getChunkFromChunkPosition(chunkPosition);

    if(neighbour !== null) {
      chunks.push(neighbour);
    }

  }

  return chunks;

}

Lattice.prototype.getActiveChunks = function(onlinePlayers) {

  /*
   * Lattice.getActiveChunks
   * Returns the currently active chunks that have a player in them. Monsters and NPCs in these chunks need to be updated!
   */

  // Create a set of the currently sectors activated by players
  let activeChunks = new Set();

  // Add all neighbouring chunks for all players to the active set (no duplicates)
  for(let player of onlinePlayers) {
    for(let chunk of this.getSpectatingChunks(player.getPosition())) {
      activeChunks.add(chunk);
    }
  }

  return activeChunks;

}

Lattice.prototype.findAvailableTile = function(creature, position) {

  /*
   * Lattice.findAvailableTile
   * Finds an available tile for the creature starting from itself and its neighbours
   */

  // This is the requested tile
  let tile = this.getTileFromWorldPosition(position);

  // Does not exist
  if(tile === null || !tile.hasOwnProperty("neighbours")) {
    return null;
  }

  // Go over its neighbours: this includes itself as the first element
  for(let neighbour of tile.neighbours) {

    // Cannot log into no-logout zones
    if(creature instanceof Player && neighbour.isNoLogoutZone()) {
      continue;
    }

    // The tile is occupied for the creature type
    if(creature.isTileOccupied(neighbour)) {
      continue;
    }
  
    // It is available
    return neighbour;

  }

  // No available tile to place the creature
  return null;

}

Lattice.prototype.findDestination = function(creature, tile) {

  /*
   * Lattice.findDestination
   * Follows floor changes and teleporters and returns the final tile
   */

  if(tile === null) {
    return null;
  }

  // Maximum of eight hops before giving up (e.g., infinite loops)
  let hops = 8;

  // Following floor changes & teleporters forever
  while(tile.hasDestination()) {

    // A teleporter with a unique action answers for itself: the route ends on it and its script
    // decides what happens to whoever stepped on it
    if(tile.getScriptedTeleporter() !== null) {
      return tile;
    }

    // Prevent infinite loops from one to back
    if(--hops === 0) {
      return null;
    }

    // Get the floor change
    let position = tile.getDestination();

    // Nothing found
    if(position === null) {
      return null;
    }

    // To self: infinite loop
    if(tile.getPosition().equals(position)) {
      return null;
    }

    // Update the tile for the next iteration
    tile = this.getTileFromWorldPosition(position);

    if(tile === null) {
      return null;
    }

  }

  return tile;

}

Lattice.prototype.getChunkFromWorldPosition = function(position) {

  /*
   * Lattice.getChunkFromWorldPosition
   * Returns the chunk beloning to a particular position
   */

  if(position === null) {
    return null;
  }

  // Calculate the chunk position
  let chunkPosition = this.getChunkPositionFromWorldPosition(position);

  // Must be valid
  if(!this.isValidChunkPosition(chunkPosition)) {
    return null;
  }

  let map = this.chunks;
  let index = this.getChunkIndex(chunkPosition);

  if(!map.has(index)) {
    return null;
  }

  // Return the chunk
  return map.get(index);

}

Lattice.prototype.getTileFromWorldPosition = function(position) {

  /*
   * Lattice.getTileFromWorldPosition
   * Returns tile based on a requested world position
   */

  if(position === null) {
    return null;
  }

  // Not within world range
  if(!this.withinBounds(position)) {
    return null;
  }

  // First get the chunk
  let chunk = this.getChunkFromWorldPosition(position);

  if(chunk === null) {
    return null;
  }

  // Delegate to find the tile within the chunk
  return chunk.getTileFromWorldPosition(position);

}

Lattice.prototype.createChunk = function(position) {

  /*
   * Lattice.createChunk
   * Creates a chunk that contains the given worldPosition (executed during database load)
   */

  let chunkPosition = this.getChunkPositionFromWorldPosition(position);
  let index = this.getChunkIndex(chunkPosition);
  let chunk = new Chunk(index, chunkPosition);

  this.chunks.set(index, chunk);

  // Return the created chunk
  return chunk;

}

Lattice.prototype.enablePathfinding = function(tile, refreshNeighbours) {

  /*
   * Lattice.enablePathfinding
   * Enables pathfinding on a tile and optionally on the eight tiles surrounding it
   */

  // Self and eight surrounding tiles or chunks
  let things = new Array(
    tile.position,
    tile.position.west(),
    tile.position.north(),
    tile.position.east(),
    tile.position.south(),
    tile.position.northwest(),
    tile.position.southwest(),
    tile.position.northeast(),
    tile.position.southeast()
  );

  // Set the neighbours of the tile
  tile.neighbours = things.map(this.getTileFromWorldPosition, this).nullfilter().filter(x => !x.isBlockSolid());

  // Also refresh the neighbours pathfinding: but not recursively
  if(refreshNeighbours) {
    tile.neighbours.forEach(tile => this.enablePathfinding(tile, false));
  }

}

Lattice.prototype.setReferences = function(chunks) {

  /*
   * Lattice.setReferences
   * Goes over all available chunks and references its neighbours, including tiles for pathfinding
   */

  for(let chunk of this.chunks.values()) {

    // Save chunk neighbours
    this.referenceNeighbours(chunk);

    for(let layer of chunk.getLayers()) {

      if(layer === null) {
        continue; 
      }

      for(let tile of layer.getTiles()) {

        // The tile does not exist
        if(tile === null) {
          continue;
        }

        // Does not need pathfinding now
        if(tile.isBlockSolid()) {
          continue;
        }

        // Enable pathfinding for this particular tile
        this.enablePathfinding(tile, false);

      }

    }

  }

}

Lattice.prototype.referenceNeighbours = function(thing) {

  /*
   * Lattice.referenceNeighbours
   * References neighbours of a chunk or a tile
   */

  // Add available and existing neighbours
  let chunks = new Array();

  for(let position of thing.getPosition().getSquare(1)) {

    let chunk = this.getChunkFromChunkPosition(position);

    if(chunk !== null) {
      chunks.push(chunk);
    }

  }

  thing.setNeighbours(chunks);

}

Lattice.prototype.isValidChunkPosition = function(position) {

  /*
   * Lattice.isValidChunkPosition
   * Returns true if the chunk position is valid
   */

  return (position.x >= 0) && (position.x < this.nChunksWidth) &&
         (position.y >= 0) && (position.y < this.nChunksHeight) &&
         (position.z >= 0) && (position.z < this.nChunksDepth);

}

Lattice.prototype.getChunkIndex = function(position) {

  /*
   * Lattice.getChunkIndex
   * Returns the chunk index from a chunk position
   */

  return position.x + 
         (position.y * this.nChunksWidth) +
         (position.z * this.nChunksWidth * this.nChunksHeight);

}

Lattice.prototype.getChunkFromChunkPosition = function(position) {

  /*
   * Lattice.getChunkFromChunkPosition
   * Returns the chunk from a chunk (x, y) position
   */

  // Not a valid chunk position
  if(!this.isValidChunkPosition(position)) {
    return null;
  }

  // Get the chunk from the position-based index
  let index = this.getChunkIndex(position);

  if(!this.chunks.has(index)) {
    return null;
  }

  return this.chunks.get(index);

}

Lattice.prototype.withinBounds = function(position) {

  /*
   * Lattice.withinBounds
   * Returns whether a position is within the accepted world bounds
   */

  // Guard against null
  if(position === null) {
    return false;
  }
  
  return (position.x >= 0) && (position.x < this.width) &&
         (position.y >= 0) && (position.y < this.height) &&
         (position.z >= 0) && (position.z < this.depth);
         
}

Lattice.prototype.getChunkPositionFromWorldPosition = function(position) {

  /*
   * Lattice.getChunkPositionFromWorldPosition
   * Returns the chunk position based on the world position
   */

  // Project the z-component tile on the zeroth floor
  let x = position.x - (position.z % CONFIG.WORLD.CHUNK.DEPTH);
  let y = position.y - (position.z % CONFIG.WORLD.CHUNK.DEPTH);

  // Simple division to get the chunk x, y
  let sx = Math.floor(x / CONFIG.WORLD.CHUNK.WIDTH);
  let sy = Math.floor(y / CONFIG.WORLD.CHUNK.HEIGHT);
  let sz = Math.floor(position.z / CONFIG.WORLD.CHUNK.DEPTH);

  // Calculate the chunk index
  return new Position(sx, sy, sz);

}

export { Lattice };
