import { Canvas } from "./canvas.js";
import { Position } from "../core/position.js";
import { Sprite } from "./sprite.js";

const SpriteBuffer = function(size) {

  /*
   * Class SpriteBuffer
   * Abstracted container for the sprite buffer that buffers sprite from Tibia.spr
   */

  // Size of the buffer (one dimension) 
  this.size = size;

  // State variables
  this.spriteBufferIndex = 0;
  this.spriteBufferLookup = new Map();

  // Ringbuffer
  this.spriteRingBuffer = new Array(size * size).fill(null);

  // Create the actual sprite buffer canvas: sprites are rendered to this canvas before being copied over to the game screen
  this.spriteBufferCanvas = new Canvas(null, SPRITE_SIZE * size, SPRITE_SIZE * size);

  // Temporary canvas to compose entity outfits
  this.compositionCanvas = new Canvas(null, SPRITE_SIZE, SPRITE_SIZE);
  this.version = null;

}

SpriteBuffer.prototype.getSize = function() {

  /*
   * SpriteBuffer.getSize
   * Returns the size of the buffer in megabytes
   */

  return Math.round(1E-6 * this.size * this.size * 4 * SPRITE_SIZE * SPRITE_SIZE);

}

SpriteBuffer.prototype.addComposedOutfit = function(baseIdentifier, outfit, item, frame, pattern, x, y) {

  /*
   * SpriteBuffer.addComposedOutfit
   * Adds an outfit to the sprite buffer
   */

  // Reserve a spot for the identifier in the buffer
  // All images are written and composed to this identifier
  let position = this.reserve(baseIdentifier);
  
  let groundSprite = item.getSpriteId(frame, pattern, 0, x, y);
  let maskSprite = item.getSpriteId(frame, pattern, 1, x, y);

  // Add to the existing identifier
  this.addComposed(position, outfit, groundSprite, maskSprite);
  
}

SpriteBuffer.prototype.clear = function() {

  /*
   * SpriteBuffer.clear
   * Fully clears the sprite buffer and resets all state
   */

  this.spriteBufferIndex = 0;
  this.spriteRingBuffer = this.spriteRingBuffer.fill(null);
  this.spriteBufferLookup = new Map();

  // Empty the canvas
  this.spriteBufferCanvas.clear();

}

SpriteBuffer.prototype.has = function(id) {

  /*
   * SpriteBuffer.has
   * Returns true or false whether the spritebuffer has the current sprite cached
   */

  return this.spriteBufferLookup.has(id);

}

SpriteBuffer.prototype.reserve = function(id) {

  /*
   * SpriteBuffer.reserve
   * Reserves a slot for an identifier
   */

  // Evict another sprite if necessary
  this.evict(this.spriteBufferIndex);

  this.spriteRingBuffer[this.spriteBufferIndex] = id;
  this.spriteBufferLookup.set(id, this.spriteBufferIndex);

  // Clear the position to be reserved
  let position = this.getPosition(this.spriteBufferIndex);

  // Increment the ringbuffer
  this.spriteBufferIndex++;
  this.spriteBufferIndex = this.spriteBufferIndex % this.spriteRingBuffer.length;

  return position;

}

SpriteBuffer.prototype.get = function(id) {

  /*
   * SpriteBuffer.get
   * Returns a sprite from the sprite buffer and adds it when nececssary
   */

  // Null pointer
  if(id === 0) {
    return null;
  }

  // Cache miss: we much cache the sprite in the buffer first
  if(!this.has(id)) {
    return this.add(id);
  }

  // Fetch the index from the address lookup
  let index = this.spriteBufferLookup.get(id);
  let position = this.getPosition(index);

  // Return the newly added sprite
  return new Sprite(this.spriteBufferCanvas.getCanvas(), position, SPRITE_SIZE);

}

SpriteBuffer.prototype.addComposed = function(position, outfit, base, mask) {

  /*
   * SpriteBuffer.addComposed
   * Adds a composed image to the temporary buffer and writes draws it to the sprite buffer
   */

  // Nothing to do
  if(base === 0) {
    return;
  }

  // Get the base
  let baseData = gameClient.spriteDirectory.loadSprite(base);

  // If a mask is supplied compose the two sprites to a real outfit
  if(mask !== 0) {
    this.compose(outfit, baseData, gameClient.spriteDirectory.loadSprite(mask));
  }

  // Put the current sprite to the temporary canvas
  this.compositionCanvas.context.putImageData(baseData, 0, 0);

  // Draw the temporary canvas to the sprite buffer
  this.spriteBufferCanvas.context.drawImage(
    this.compositionCanvas.getCanvas(),
    SPRITE_SIZE * position.x,
    SPRITE_SIZE * position.y
  );

}

SpriteBuffer.prototype.add = function(id) {

  /*
   * SpriteBuffer.add
   * Adds a sprite to the spritebuffer
   */

  // Reserve a slot in the sprite buffer
  let position = this.reserve(id);

  // Fetch the address of the sprite and get the RGBA color data
  let imageData = gameClient.spriteDirectory.loadSprite(id);

  // Add the unpacked sprite to the sprite buffer
  this.spriteBufferCanvas.context.putImageData(imageData, SPRITE_SIZE * position.x, SPRITE_SIZE * position.y);

  // Return it!
  return new Sprite(this.spriteBufferCanvas.canvas, position, SPRITE_SIZE);

}

SpriteBuffer.prototype.compose = function(outfit, baseData, maskData) {

  /*
   * SpriteBuffer.compose
   * Composes a look detail sprite from base and mask data
   */

  let { head, body, legs, feet } = outfit.getColors();

  // Create 32-bit views
  let mask = new Uint32Array(maskData.data.buffer);
  let base = baseData.data;

  // Go over 32-bit sections RGBA
  for(let i = 0; i < mask.length; i++) {
 
    let offset = 4 * i;

    // Multiply the pixels
    switch(mask[i]) {
      case 0xFF00FFFF:
        base[offset + 0] = (base[offset + 0] * ((head >> 0) & 0xFF)) / 0xFF;
        base[offset + 1] = (base[offset + 1] * ((head >> 8) & 0xFF)) / 0xFF;
        base[offset + 2] = (base[offset + 2] * ((head >> 16) & 0xFF)) / 0xFF;
        break;
      case 0xFF0000FF:
        base[offset + 0] = (base[offset + 0] * ((body >> 0) & 0xFF)) / 0xFF;
        base[offset + 1] = (base[offset + 1] * ((body >> 8) & 0xFF)) / 0xFF;
        base[offset + 2] = (base[offset + 2] * ((body >> 16) & 0xFF)) / 0xFF;
        break;
      case 0xFF00FF00:
        base[offset + 0] = (base[offset + 0] * ((legs >> 0) & 0xFF)) / 0xFF;
        base[offset + 1] = (base[offset + 1] * ((legs >> 8) & 0xFF)) / 0xFF;
        base[offset + 2] = (base[offset + 2] * ((legs >> 16) & 0xFF)) / 0xFF;
        break;
      case 0xFFFF0000:
        base[offset + 0] = (base[offset + 0] * ((feet >> 0) & 0xFF)) / 0xFF;
        base[offset + 1] = (base[offset + 1] * ((feet >> 8) & 0xFF)) / 0xFF;
        base[offset + 2] = (base[offset + 2] * ((feet >> 16) & 0xFF)) / 0xFF;
        break;
    }

  }

}

SpriteBuffer.prototype.evict = function(index) {

  /*
   * SpriteBuffer.evict
   * Evicts sprite at the current position
   */

  // The current slot is empty: nothing evict
  if(this.spriteRingBuffer[index] === null) {
    return;
  }

  // Delete entry in the hashmap: this sprite is no longer in the sprite buffer
  this.spriteBufferLookup.delete(this.spriteRingBuffer[index]);

}

SpriteBuffer.prototype.getPosition = function(index) {

  /*
   * SpriteBuffer.getPosition
   * Returns the x, y position (offset) in the sprite buffer for an index
   */

  // Get the coordinates
  let x = Math.floor(index % this.size);
  let y = Math.floor(index / this.size);

  return new Position(x, y);

}

export { SpriteBuffer };
