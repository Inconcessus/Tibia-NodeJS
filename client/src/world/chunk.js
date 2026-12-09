import { Position } from "../core/position.js";
import { Tile } from "./tile.js";

const Chunk = function(id, position, tiles) {

  /*
   * Class Chunk
   * Container for chunk that is the parent of a group of tiles
   */

  // Set parameters of the chunk
  this.id = id;
  this.position = position;

  // Make sure to add references to the tiles too
  this.tiles = this.createTiles(tiles);

}

Chunk.prototype.getId = function() {

  /*
   * Chunk.getId
   * Returns the identifier of the chunk
   */

  return this.id;

}

Chunk.prototype.getTiles = function() {

  /*
   * Chunk.getTiles
   * Returns the tiles in the chunk
   */

  return this.tiles;

}

Chunk.prototype.besides = function(chunk) {

  /*
   * Chunk.besides
   * Returns true if the chunk is besides another chunk
   */

  return this.position.besides(chunk.position);

}

Chunk.prototype.getNumberTilesLayer = function() {

  /*
   * Chunk.getNumberTilesLayer
   * Returns the total number of tiles in a chunk
   */

  // These values are set by the server
  return this.WIDTH * this.HEIGHT;

}

Chunk.prototype.getFloorTiles = function(floor) {

  /*
   * Chunk.getFloorTiles
   * Returns the slice of tiles for a particular layer (8x8)
   */

  // Chunks are truncated to a number of floors
  let index = floor % this.DEPTH;

  // Return the correct slice
  let min = this.WIDTH * this.HEIGHT * (index + 0);
  let max = this.WIDTH * this.HEIGHT * (index + 1);

  // Tiles are indexed properly so we can simply return a sliced reference
  return this.tiles.slice(min, max);

}

Chunk.prototype.getTileFromWorldPosition = function(position) {

  /*
   * Chunk.getTileFromWorldPosition
   * Returns a tile from a true world position (x, y, z) projected
   */

  return this.getTileFromWorldPositionProjected(position.projected());

}

Chunk.prototype.getFirstTileFromTop = function(position) {

  /*
   * Chunk.getFirstTileFromTop
   * Returns the top tile from an (x, y) screen position when looking or throwing
   */

  // Must not look above the player
  let maximum = Math.max(0, gameClient.player.getMaxVisibleFloor() - 1);

  // Go down all floors to find the first encountered tile
  for(let z = maximum; z >= 0; z--) {

    let tile = this.getTileFromWorldPositionProjected(new Position(position.x, position.y, z));

    // Nothing there at all, or a floor that is looked straight through: the cursor falls to
    if(!tile.hasItems() && (tile.id === 0 || tile.isTranslucent())) {
      continue;
    }

    return tile;

  }

  return null;

}

Chunk.prototype.getFirstFloorFromBottomProjected = function(position) {

  /*
   * Chunk.getFirstFloorFromBottomProjected
   * Returns the first floor above the position that is occupied
   */

  // Start one above the position
  let minimum = (position.z % this.DEPTH) + 1;

  // The maximum is of course the minimum + 7 but never more than 8!
  let maximum = Math.max(minimum, this.DEPTH);

  // Go over all the upper floors and check if occupied
  for(let z = 1; z <= (maximum - minimum); z++) {

    position = position.up();

    // Get the sector tile
    let tile = this.getTileFromWorldPositionProjected(position);
    
    if(tile === null) {
      continue;
    }
    
    if(tile.id === 0) {
      continue;
    }

    if(tile.isTranslucent()) {
      continue;
    }

    return position.z % this.DEPTH;

  }

  // Can see everything
  return this.DEPTH;

}

Chunk.prototype.getFirstFloorFromBottom = function(position) {

  /*
   * Chunk.getFirstFloorFromBottom
   * Returns the first tile looking from the bottom user for determining the maximum render layer
   */

  let positions = new Array(
    position,
    position.north(),
    position.west(),
  );

  // Start one above the position
  let minimum = (position.z % this.DEPTH) + 1;

  // The maximum is of course the minimum + 7 but never more than 8!
  let maximum = Math.max(minimum, this.DEPTH);

  // Go over all the upper floors and check if occupied
  for(let z = 1; z <= maximum - minimum; z++) {

    for(let position of positions) {

      let tile = gameClient.world.getTileFromWorldPosition(new Position(position.x + z, position.y + z, position.z + z));

      if(tile === null) {
        continue;
      }

      // A tile exist above the player: stop looking except for when transparent (e.g., stairs)
      if((tile.id !== 0 && !tile.isTranslucent()) || tile.items.length > 0) {
        return (position.z + z) % 8;
      }

    }

  }

  // Can see everything
  return this.DEPTH;

}

Chunk.prototype.createTiles = function(tiles) {

  /*
   * Chunk.createTiles
   * Updates the sector with the incoming definition of server tiles
   */

  // Chunk to world position
  let worldPosition = this.getWorldPosition();
 
  // Refactor
  return tiles.map(function(tile, i) {

    // Add relative tile position within the chunk
    let relativeTilePosition = this.getPositionFromIndex(i);

    // For the true world position we need to add the sector position and project the vertical back
    let tileWorldPosition = worldPosition.add(relativeTilePosition.unprojected());

    // Create a new tile with the tile identifier and position
    return new Tile(tile, tileWorldPosition);

  }, this);

}

Chunk.prototype.getTileFromIndex = function(index) {

  /*
   * Chunk.getTileFromIndex
   * Returns the tile from a given index (if valid)
   */

  if(index < 0 || index >= this.tiles.length) {
    return null;
  }

  // Return at the requested index
  return this.tiles[index];

}

Chunk.prototype.getTileFromWorldPositionProjected = function(worldPosition) {

  /*
   * Chunk.getTileFromWorldPositionProjected
   * Returns the tile of a given sector on position x, y, z
   */

  // No tiles in the chunk
  if(this.tiles === null) {
    return null;
  }

  return this.getTileFromIndex(this.getTileIndex(worldPosition));

}

Chunk.prototype.getWorldPosition = function() {

  /*
   * Chunk.getWorldPosition
   * Returns the world position for the corner of the chunk. Inside tiles can be referenced relative to this point
   */

  return new Position(
    this.WIDTH * this.position.x,
    this.HEIGHT * this.position.y,
    this.DEPTH * this.position.z
  );

}

Chunk.prototype.getPositionFromIndex = function(index) {

  /*
   * Chunk.getPositionFromIndex
   * Returns the position of a tile in the chunk from 0 to N
   */

  // Problem somehow
  if(index < 0 || index >= this.WIDTH * this.HEIGHT * this.DEPTH) {
    throw("Could not map chunk index to world position.");
  }

  // Determine the x, y, z coordinate of the tile based on the tile index (mod size)
  let x = index % this.WIDTH;
  let y = Math.floor((index / this.WIDTH) % this.HEIGHT);
  let z = Math.floor(index / (this.WIDTH * this.HEIGHT));

  return new Position(x, y, z);

}

Chunk.prototype.getTileIndex = function(worldPosition) {

  /*
   * Chunk.getTileIndex
   * Returns the tile index for a projected world position
   */

  let chunkPosition = this.getWorldPosition();

  let x = worldPosition.x - chunkPosition.x;
  let y = worldPosition.y - chunkPosition.y;
  let z = worldPosition.z;

  // Do not wrap positions from neighbouring chunks onto this chunk
  if(x < 0 || x >= this.WIDTH || y < 0 || y >= this.HEIGHT || z < 0 || z >= this.DEPTH) {
    return -1;
  }

  return x + (y * this.WIDTH) + (z * this.WIDTH * this.HEIGHT);

}

export { Chunk };
