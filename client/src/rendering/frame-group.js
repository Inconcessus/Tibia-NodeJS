import { Position } from "../core/position.js";

const FrameGroup = function() {

  /*
   * Class FrameGroup
   * Container for a single frame group
   */

  // All properties to be read
  this.width = 1;
  this.height = 1;
  this.layers = 1;
  this.pattern = new Position(0, 0, 0);
  this.animationLength = 1;

  // Array for references to the sprite identifiers
  this.sprites = new Array();

}

// For future versions
FrameGroup.prototype.NONE = 0;
FrameGroup.prototype.GROUP_IDLE = 0;
FrameGroup.prototype.GROUP_MOVING = 1;

FrameGroup.prototype.isValidIndex = function(index) {

  /*
   * FrameGroup.isValidIndex
   * Returns true if the sprite index is valid for the frame group
   */

  return index >= 0 && index < this.sprites.length;

}

FrameGroup.prototype.getWidth = function() {

  /*
   * FrameGroup.getWidth
   * Returns the width of the frame group
   */

  return this.width;

}

FrameGroup.prototype.getHeight = function() {

  /*
   * FrameGroup.getHeight
   * Returns the height of the frame group
   */

  return this.height

}

FrameGroup.prototype.getLayers = function() {

  /*
   * FrameGroup.getLayers
   * Returns the layers in the frame group
   */

  return this.layers;

}

FrameGroup.prototype.getPattern = function() {

  /*
   * FrameGroup.getPattern
   * Returns the configured pattern
   */

  return this.pattern;

}

FrameGroup.prototype.getAnimationLength = function() {

  /*
   * FrameGroup.getAnimationLength
   * Returns the number of animation frames
   */

  return this.animationLength;

}

FrameGroup.prototype.getAlwaysAnimatedFrame = function() {

  /*
   * FrameGroup.getAlwaysAnimatedFrame
   * Returns the frame for an always animated thing
   */

  return Math.floor(gameClient.gameLoop.getInternalTime() / 1000) % this.getAnimationLength();

}

FrameGroup.prototype.getSprite = function(frame, pattern, l, x, y) {

  /*
   * FrameGroup.getSprite
   * Returns the sprite of the data object
   */

  let id = this.getSpriteId(frame, pattern, l, x, y);

  if(id === 0) {
    return null;
  }

  // Get it from the framebuffer
  return gameClient.spriteBuffer.get(id);

}

FrameGroup.prototype.isAnimated = function() {

  /*
   * FrameGroup.isAnimated
   * Returns true if the data object has an animation and multiple frames
   */

  return this.getAnimationLength() > 1;

}

FrameGroup.prototype.setAnimationLength = function(length) {

  /*
   * FrameGroup.setAnimationLength
   * Sets the animation length
   */

  this.animationLength = length;

}

FrameGroup.prototype.getSpriteId = function(frame, pattern, layer, x, y) {

  /*
   * FrameGroup.getSpriteId
   * Returns the correct sprite index (copied over from Edubart OTClient)
   */

  let index = ((((((frame *
         this.pattern.z + pattern.z) *
         this.pattern.y + pattern.y) *
         this.pattern.x + pattern.x) *
         this.layers + layer) *
         this.height + y) *
         this.width + x);

  if(!this.isValidIndex(index)) {
    return null;
  }

  return this.sprites[index];
	
}

FrameGroup.prototype.setLayers = function(layers) {

  /*
   * FrameGroup.setLayers
   * Sets the number of layers of the data object
   */

  this.layers = layers;

}

FrameGroup.prototype.setPattern = function(x, y, z) {

  /*
   * FrameGroup.setPattern
   * Updates data object properties with the specified pattern (x, y, z)
   */

  this.pattern = new Position(x, y, z);

}

FrameGroup.prototype.setSize = function(width, height) {

  /*
   * FrameGroup.setSize
   * Sets the size of the data object
   */

  this.width = width;
  this.height = height;

}

FrameGroup.prototype.getNumberSprites = function() {

  /*
   * FrameGroup.getNumberSprites
   * Returns the total number of frames (sprites)
   */

  // Calculate the total number of sprites of the thing
  return (this.width * this.height * this.layers * this.pattern.x * this.pattern.y * this.pattern.z * this.animationLength);

}

export { FrameGroup };
