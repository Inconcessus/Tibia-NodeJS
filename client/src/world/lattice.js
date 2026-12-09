import { Chunk } from "./chunk.js";
import { Position } from "../core/position.js";

const Lattice = function(width, height, depth) {

  /*
   * Class Lattice
   * Collection of nine world chunks that make up the visible gameworld
   */

  this.viewport = new Array();

  // Number of chunks in the world
  this.nChunkWidth = width / Chunk.prototype.WIDTH;
  this.nChunkHeight = height / Chunk.prototype.HEIGHT;
  this.nChunkDepth = depth / Chunk.prototype.DEPTH;

  this.chunks = new Map();

}

Lattice.prototype.getViewport = function() {
  
  /*
   * Lattice.getViewport
   * Returns all the tiles that are visible on the screen
   */
    
  return this.viewport;
  
}

Lattice.prototype.setChunk = function(chunk) {

  /*
   * Lattice.setChunk
   * Set a chunk with a given identifier in the lattice
   */

  this.chunks.set(chunk.getId(), chunk);

  // Reference the new tile neighbours
  this.referenceTileNeighbours();

}

Lattice.prototype.getChunkFromWorldPosition = function(position) {

  /*
   * Lattice.getChunkFromWorldPosition
   * Returns the chunk from a lattice position
   */

  let chunkPosition = this.getChunkPositionFromWorldPosition(position);
  let chunkIndex = this.getChunkIndex(chunkPosition);
  
  // Delegate to the chunk lattice
  return this.getChunk(chunkIndex);

}

Lattice.prototype.getChunkPositionFromWorldPosition = function(worldPosition) {

  /*
   * Lattice.getChunkPositionFromWorldPosition
   * Returns the sector position based on the world position
   */

  // Project the z-component tile on the main floor
  let x = worldPosition.x - (worldPosition.z % Chunk.prototype.DEPTH);
  let y = worldPosition.y - (worldPosition.z % Chunk.prototype.DEPTH);

  // Simple division to get the sector x, y
  let sx = (x / Chunk.prototype.WIDTH) | 0;
  let sy = (y / Chunk.prototype.HEIGHT) | 0;

  // The z-component is either (0) underground or (1) above ground
  let sz = worldPosition.z < Chunk.prototype.DEPTH ? 0 : 1;

  // Calculate the index
  return new Position(sx, sy, sz);

}

Lattice.prototype.getChunkIndex = function(chunkPosition) {
  
  /*
   * Lattice.getChunkIndex
   * Returns the sector index from a chunk position
   */
  
  return chunkPosition.x + 
         (chunkPosition.y * this.nChunkWidth) +
         (chunkPosition.z * this.nChunkWidth * this.nChunkHeight);

} 

Lattice.prototype.getChunk = function(identifier) {

  /*
   * Lattice.getChunk
   * Returns the chunk by identifier
   */ 

  if(!this.chunks.has(identifier)) {
    return null;
  }

  return this.chunks.get(identifier);

}

Lattice.prototype.getChunks = function() {

  /*
   * Lattice.getChunks
   * Returns an array of all chunks
   */

  return this.chunks.values();
      
} 

Lattice.prototype.isActiveChunk = function(chunk) {

  /*
   * Lattice.isActiveChunk
   * Returns true if the chunk is active and kept in memory (only chunks adjacent to player)
   */

  return gameClient.player.getChunk().besides(chunk);

} 

Lattice.prototype.checkChunks = function() {

  /*
   * Lattice.checkChunks
   * Goes over all chunks to see if they are still active
   */

  // Only keep active chunks (visible by player)
  for(let chunk of this.getChunks()) {
    if(!this.isActiveChunk(chunk)) {
      this.chunks.delete(chunk.id);
    }
  }

}

Lattice.prototype.updateViewport = function() {

  /*
   * Lattice.updateViewport
   * Returns the viewport of the player
   */

  // Collection of all tile diagonals
  let viewport = new Array();
  let chunks = Array.from(this.getChunks());

  // Collect the diagonals of every floor up until the maximum floor to render
  for(let i = 0; i < gameClient.player.getMaxVisibleFloor(); i++) {
    viewport = viewport.concat(this.getFloorDiagonals(chunks, i));
  }

  this.viewport = viewport;

}

Lattice.prototype.isOutsideViewport = function(position, x, y) {

  /*
   * Lattice.isOutsideViewport
   * Returns true if the position is outside the viewport
   */

  let projectedSelf = gameClient.player.getPosition().projected();
  let projectedThing = position.projected();

  // Calculate delta in view (account for elevation projection)
  let dx = Math.abs(projectedSelf.x - projectedThing.x);
  let dy = Math.abs(projectedSelf.y - projectedThing.y);

  // Delta must be smaller than the screen width
  return (dx >= x) || (dy >= y);

}

Lattice.prototype.getFloorDiagonals = function(chunks, floor) {

  /*
   * Lattice.getFloorDiagonals
   * Groups the visible tiles of a single floor into render diagonals (constant x + y)
   */

  let diagonals = new Array();
  let index = null;

  for(let tile of this.getFloorTiles(chunks, floor)) {

    // The tiles arrive sorted by diagonal, so a new one opens whenever x + y steps up
    if(tile.getPosition().x + tile.getPosition().y !== index) {
      index = tile.getPosition().x + tile.getPosition().y;
      diagonals.push(new Array());
    }

    diagonals[diagonals.length - 1].push(tile);

  }

  return diagonals;

}

Lattice.prototype.getFloorTiles = function(chunks, floor) {

  /*
   * Lattice.getFloorTiles
   * Returns the visible tiles of a single floor by diagonal (x + y), each diagonal north to south
   */

  let tiles = new Array();

  // Go over all chunks and and get all tiles in a single floor
  for(let chunk of chunks) {

    for(let tile of chunk.getFloorTiles(floor)) {

      // Can be skipped because the tile cannot be seen in the viewport
      if(this.isOutsideViewport(tile.getPosition(), 10, 8)) {
        continue;
      }

      // Can be skipped (id = 0 or similar)
      if(tile.skipRender()) {
        continue;
      }

      // Add the tile to the cache
      tiles.push(tile);

    }

  }

  // Ordered across chunk boundaries so multi-tile sprites overlap their neighbours correctly
  return tiles.sort(function(a, b) {
    if(a.getPosition().x + a.getPosition().y !== b.getPosition().x + b.getPosition().y) {
      return (a.getPosition().x + a.getPosition().y) - (b.getPosition().x + b.getPosition().y);
    }
    return a.getPosition().y - b.getPosition().y;
  });

}

Lattice.prototype.canSee = function(position) {

  /*
   * Lattice.canSee
   * Returns whether the player can see a thing at position (may be obscured)
   */

  let chunk = this.getChunkFromWorldPosition(position);

  // Guard
  if(chunk === null) {
    return false;
  }

  let floor = chunk.getFirstFloorFromBottomProjected(position.projected());

  // Obscured by another tile
  if(floor < gameClient.player.getMaxVisibleFloor()) {
    return false;
  }

  return true;

}

Lattice.prototype.referenceTileNeighbours = function() {

  /*
   * Lattice.referenceTileNeighbours
   * Saves a reference to neighbouring tiles for client-side pathfinding
   */

  for(let chunk of this.getChunks()) {

    for(let tile of chunk.getTiles()) {

      let position = tile.getPosition();

      let neighbourPositions = new Array(
        position.west(),
        position.north(),
        position.east(),
        position.south(),
        position.northwest(),
        position.southwest(),
        position.northeast(),
        position.southeast()
      );

      tile.neighbours = new Array();

      for(let neighbourPosition of neighbourPositions) {

        let neighbourTile = gameClient.world.getTileFromWorldPosition(neighbourPosition);

        if(neighbourTile === null || neighbourTile.id === 0) {
          continue;
        }

        tile.neighbours.push(neighbourTile);

      }

    }

  }

}

export { Lattice };
