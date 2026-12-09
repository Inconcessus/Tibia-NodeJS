import { PacketReader } from "../network/packet-reader.js";

const SpriteDirectory = function() {

  /*
   * Class SpriteDirectory
   * Directory of all available sprites from Tibia.spr
   */

  // Pointers of id to address in the buffer
  this.spriteAddressPointers = new Map();

  this.buffer = null;
  this.version = null;
  this.spriteCount = 0;

}

SpriteDirectory.prototype.SIGNATURES = new Object({
  "41B9EA86": 740,
  "439852BE": 760
});

SpriteDirectory.prototype.getVersion = function() {

  /*
   * SpriteDirectory.getVersion
   * Returns the sprite version
   */

  return this.version;

}

SpriteDirectory.prototype.getSpriteCount = function() {

  /*
   * SpriteDirectory.getSpriteCount
   * Returns the number of sprites in the sprite file
   */

  // Either two or four bytes
  if(this.version <= 760) {
    return this.buffer.readUInt16();
  }

  return this.buffer.readUInt32();

}

SpriteDirectory.prototype.load = function(name, buffer) {

  /*
   * SpriteDirectory.load
   * Internal function to load the Tibia spr file from disk
   */

  let start = performance.now();

  // Create a readable buffer from the file data
  this.buffer = new PacketReader(buffer);

  // Get the file signature and sprite count
  let signature = this.buffer.readUInt32().toString(16).toUpperCase();

  // Verify the 4 byte data signature
  if(!this.SIGNATURES.hasOwnProperty(signature)) {
    throw("Unknown Tibia.spr file supplied.");
  }

  // Set the version from the signature
  this.version = this.SIGNATURES[signature];
  this.spriteCount = this.getSpriteCount();

  // Go over each sprite
  for(let i = 1; i < this.spriteCount; i++) {

    // Read the sprite address (32-bit)
    let address = this.buffer.readUInt32();

    // NULL address: continue
    if(address === 0) {
      continue;
    }

    // Reference the address in the spritesheet lookup. When the sprite is requested it is loaded from this pointer address
    this.spriteAddressPointers.set(i, address);

  }

  console.log(`Completed loading sprite directory of ${this.spriteAddressPointers.size} sprites in ${performance.now() - start} miliseconds.`);

}

SpriteDirectory.prototype.getAddress = function(id) {

  /*
   * SpriteDirectory.getAddress
   * Returns the buffer address of a sprite or null when it is not known
   */

  if(!this.spriteAddressPointers.has(id)) {
    return null;
  }

  return this.spriteAddressPointers.get(id);

}

SpriteDirectory.prototype.loadSprite = function(id) {

  /*
   * SpriteDirectory.loadSprite
   * Loads a single sprite from the full sprite buffer
   */

  let address = this.spriteAddressPointers.get(id);

  // Error: black
  if(address === null) {
    return new ImageData(new Uint8ClampedArray(4 * SPRITE_SIZE * SPRITE_SIZE), SPRITE_SIZE, SPRITE_SIZE);
  }

  // Read ahead to get the sprite length
  let spriteLength = this.buffer.buffer[address + 3] + (this.buffer.buffer[address + 4] << 8);

  // Cut off the right slice counting from the address
  let spritePacket = this.buffer.slice(address, address + 5 + spriteLength);

  // Alpha color
  let alpha = spritePacket.readRGB();

  // Skip RGB transparency color and the pre-read length
  spritePacket.skip(2);

  // Allocate a buffer for 32x32 image reconstruction
  let u32buffer = new Uint32Array(SPRITE_SIZE * SPRITE_SIZE);
  let index = 0;

  // Go over the sprite buffer itself
  while(spritePacket.isReadable()) {

    // Read the number of transparent pixels
    let transparentPixels = spritePacket.readUInt16();
    let coloredPixels = spritePacket.readUInt16();

    // Skip all the transparent pixels
    index = index + transparentPixels;

    // Copy over the RGB values and add full transparency
    for(let i = index; i < index + coloredPixels; i++) {
      u32buffer[i] = spritePacket.readRGB();
    }

    index = index + coloredPixels;

  }

  // Create the image data
  return new ImageData(new Uint8ClampedArray(u32buffer.buffer), SPRITE_SIZE, SPRITE_SIZE);

}

export { SpriteDirectory };
