import CONFIG from "#config" with { "type": "json" };
const ChunkLayer = function() {

  /*
   * Class ChunkLayer
   * Wrapper for a single layer of a chunk
   */

  // When creating a chunk layer reserve memory for tiles
  this.tiles = new Array(CONFIG.WORLD.CHUNK.WIDTH * CONFIG.WORLD.CHUNK.HEIGHT).fill(null);

}

ChunkLayer.prototype.set = function(position, tile) {

  /*
   * ChunkLayer.set
   * Sets a tile in the chunk layer
   */

  let index = this.getTileIndex(position);

  return this.tiles[index] = tile;

}

ChunkLayer.prototype.get = function(position) {

  /*
   * ChunkLayer.get
   * Returns a tile from the layer at position
   */

  let index = this.getTileIndex(position);

  return this.tiles[index];

}

ChunkLayer.prototype.getTiles = function() {

  /*
   * ChunkLayer.getTiles
   * Returns the tiles in the layer
   */

  return this.tiles;

}

ChunkLayer.prototype.getTileIndex = function(position) {

  /*
   * ChunkLayer.getTileIndex
   * Returns the index of a tile in the chunk
   */
  
  // Project the z-component. The coordinates are truncated to the chunk size
  let z = (position.z % CONFIG.WORLD.CHUNK.DEPTH);
  let x = (position.x - z) % CONFIG.WORLD.CHUNK.WIDTH;
  let y = (position.y - z) % CONFIG.WORLD.CHUNK.HEIGHT;
  
  // Return the tile from the chunk
  return x + (y * CONFIG.WORLD.CHUNK.WIDTH);
    
} 

export { ChunkLayer };
