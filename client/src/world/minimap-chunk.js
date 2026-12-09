const MinimapChunk = function(id, data, costs) {

  /*
   * Class MinimapChunk
   * A square of the minimap holding the color of every tile and the cost of walking over it
   */

  this.id = id;

  // The chunk coordinates follow from the identifier
  let [ x, y, z ] = id.split(":").map(Number);

  this.x = x;
  this.y = y;
  this.z = z;

  this.data = data;
  this.costs = costs;

  // Writes a color as a single integer instead of four separate bytes
  this.view = new Uint32Array(data.data.buffer);

}

// Width and height of a chunk in tiles: must overlap the entire width of the minimap
MinimapChunk.prototype.SIZE = 128;

MinimapChunk.getIdentifier = function(x, y, z) {

  /*
   * MinimapChunk.getIdentifier
   * Returns the identifier of the chunk that a world position belongs to
   */

  let size = MinimapChunk.prototype.SIZE;

  // Unique chunk identifier by concatenation of x, y, z
  return Math.floor(x / size) + ":" + Math.floor(y / size) + ":" + z;

}

MinimapChunk.createEmpty = function(id) {

  /*
   * MinimapChunk.createEmpty
   * Creates a chunk that has not been explored: it is black and cannot be walked on
   */

  let size = MinimapChunk.prototype.SIZE;

  // Four bytes of color per tile and a single byte for its walking cost
  let data = new ImageData(new Uint8ClampedArray(4 * size * size), size, size);

  return new MinimapChunk(id, data, new Uint8Array(size * size));

}

MinimapChunk.prototype.getIndex = function(x, y) {

  /*
   * MinimapChunk.getIndex
   * Returns the index of a world position inside this chunk
   */

  return (x % this.SIZE) + this.SIZE * (y % this.SIZE);

}

MinimapChunk.prototype.getCost = function(x, y) {

  /*
   * MinimapChunk.getCost
   * Returns the cost of walking over a world position: zero when it is blocked or unexplored
   */

  return this.costs[this.getIndex(x, y)];

}

MinimapChunk.prototype.setTile = function(x, y, color, cost) {

  /*
   * MinimapChunk.setTile
   * Records what a tile looks like and returns true when that changed anything
   */

  let index = this.getIndex(x, y);

  if(this.view[index] === color && this.costs[index] === cost) {
    return false;
  }

  this.view[index] = color;
  this.costs[index] = cost;

  return true;

}

MinimapChunk.prototype.getRecord = function() {

  /*
   * MinimapChunk.getRecord
   * Returns the chunk as it is persisted: the coordinates and view are derived again when loaded
   */

  return { "id": this.id, "data": this.data, "costs": this.costs }

}

export { MinimapChunk };
