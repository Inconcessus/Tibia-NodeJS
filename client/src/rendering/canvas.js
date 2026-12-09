import { FrameGroup } from "./frame-group.js";
import { Position } from "../core/position.js";
import { LoopedAnimation } from "./animation-looped.js";
import { Item } from "../entities/item.js";

const Canvas = function(id, width, height) {

  /*
   * Class Canvas
   * Container for drawing to an HTML5 canvas
   */

  // Reference the passed canvas or identifier
  this.canvas = this.reference(id);

  // Set the width and height of the canvas element
  this.canvas.width = width;
  this.canvas.height = height;

  // Reference the canvas context (2d), we do not use WebGL: this still uses the GPU is available
  this.context = this.canvas.getContext("2d");
  this.context.imageSmoothingEnabled = false;
  this.drawCalls = 0;

}

Canvas.prototype.getCanvas = function() {

  /*
   * Canvas.getCanvas
   * Return the canvas
   */

  return this.canvas;

}

Canvas.prototype.getContext = function() {

  /*
   * Canvas.getContext
   * Return the 2d context of the canvas
   */

  return this.context;

}

Canvas.prototype.getWidth = function() {

  /*
   * Canvas.getWidth
   * Returns the width of the canvas
   */

  return this.getCanvas().width;

}

Canvas.prototype.getHeight = function() {

  /*
   * Canvas.getHeight
   * Returns the height of the canvas
   */

  return this.getCanvas().height;

}

Canvas.prototype.setScale = function(scale) {

  /*
   * Canvas.setScale
   * Updates the scale of the canvas 
   */

  this.getCanvas().style.transform = `scale(${scale})`;

}

Canvas.prototype.getWorldCoordinates = function(event) {

  /*
   * Canvas.getWorldCoordinates
   * Returns the clicked canvas coordinates in world coordinates
   */

  // Where on the canvas the event happens
  let { x, y } =  this.getCanvasCoordinates(event);

  // The scaling that needs to be applied
  let scaling = gameClient.interface.getSpriteScaling();
  let position = gameClient.player.getPosition();

  // The chunk can easily be determined
  let projectedViewPosition = new Position(
    Math.floor(x / scaling) + position.x - 7,
    Math.floor(y / scaling) + position.y - 5,
    position.z
  );

  // Get the sector from the viewed position
  let chunk = gameClient.world.lattice.getChunkFromWorldPosition(projectedViewPosition);

  // Somehow we did not recover a chunk
  if(chunk === null) {
    return null;
  }

  // Now apply a correction to get the top tile of the stack
  return chunk.getFirstTileFromTop(projectedViewPosition.projected());

}

Canvas.prototype.getCanvasCoordinates = function(event) {

  /*
   * Canvas.getCanvasCoordinates
   * Returns the clicked canvas coordinates from 0, 0 to canvas width & height in pixels
   */

  // Calculate the relative coordinates
  let { left, top }  = this.getCanvas().getBoundingClientRect();

  let x = (event.clientX - left);
  let y = (event.clientY - top);

  return { x, y }

}

Canvas.prototype.clear = function() {

  /*
   * Canvas.clear
   * Clears the canvas fully and transparently
   */

  // Clear transparently
  this.context.clearRect(0, 0, this.getWidth(), this.getHeight());

}

Canvas.prototype.fill = function(color) {

  /*
   * Canvas.fill
   * Covers the canvas fully and opaquely with the passed color
   */

  this.context.fillStyle = color;
  this.context.fillRect(0, 0, this.getWidth(), this.getHeight());

}


Canvas.prototype.drawTileRect = function(position, inset, color) {

  /*
   * Canvas.drawTileRect
   * Strokes a square border inside the tile at a position
   */

  let width = 2;
  let offset = inset + 0.5 * width;

  this.drawRect(
    SPRITE_SIZE * position.x + offset,
    SPRITE_SIZE * position.y + offset,
    SPRITE_SIZE - 2 * offset,
    width,
    color
  );

}

Canvas.prototype.drawOuterCombatRect = function(position, color) {

  /*
   * Canvas.drawOuterCombatRect
   * Marks a targeted (red) or followed (green) creature with a border on the tile edge
   */

  this.drawTileRect(position, 0, color);

}

Canvas.prototype.drawInnerCombatRect = function(position, color) {

  /*
   * Canvas.drawInnerCombatRect
   * Marks a creature attacking the player (black) with a border just inside the target border
   */

  this.drawTileRect(position, 2, color);

}

Canvas.prototype.drawRect = function(x, y, size, width, color) {

  /*
   * Canvas.drawRect
   * Strokes a square outline of the given pixel size and line width at a pixel position
   */

  this.context.beginPath();
  this.context.strokeStyle = gameClient.interface.webcolors.getColor(color);
  this.context.lineWidth = width;
  this.context.rect(x, y, size, size);
  this.context.stroke();

}

Canvas.prototype.drawCharacter = function(creature, position) {

  /*
   * Canvas.drawCharacter
   * Renders a character to the screen
   */

  // Invisible creatures are special
  if(creature.hasCondition(CONST.CONDITION.INVISIBLE)) {
    return this.drawSprite(LoopedAnimation.prototype.MAGIC_BLUE, position);
  }

  if(creature.outfit.isItem()) {
    let item = new Item(creature.outfit.getDetails());
    if(item.hasDisplacement()) {
      position.x -= 0.25;
      position.y -= 0.25;
    }
    return this.drawSprite(item, position);
  }

  // Get the required character frame groups and frames
  let frames = creature.getCharacterFrames();

  // Somehow no frames could be found?
  if(frames === null) {
    return;
  }

  // Pattern is based on the facing direction
  let pattern = new Position(creature.getDirection(), 0, 0);

  // Multi-tile creatures are anchored at their south-east tile and otherwise spill a full tile to the
  if(creature.outfit.getDataObject().hasDisplacement()) {
    position.x -= 0.25
    position.y -= 0.25
  }

  let renderPosition = new Position(position.x, position.y);

  // Delegate to the internal draw handler
  this.internalDrawCharacter(
    creature.spriteBuffer,
    creature.outfit,
    renderPosition,
    frames.characterGroup,
    frames.characterFrame,
    pattern
  );

}

Canvas.prototype.drawSprite = function(thing, position) {

  /*
   * Canvas.drawSprite
   * Draws a particular thing to the canvas: this function is called MANY times
   */

  // Things always have frame group none
  let frameGroup = thing.getFrameGroup(FrameGroup.prototype.NONE);
  let frame = thing.getFrame();
  let pattern = thing.getPattern();

  // Must handle big sprites: go over width and height
  for(let x = 0; x < frameGroup.getWidth(); x++) {
    for(let y = 0; y < frameGroup.getHeight(); y++) {
      for(let l = 0; l < frameGroup.getLayers(); l++) {

        // Calculate the sprite index
        let sprite = frameGroup.getSprite(frame, pattern, l, x, y);
        
        // Draw the actual sprite
        this.internalDrawSprite(sprite, position, x, y);
  
      }
    }
  }
  
}

Canvas.prototype.getNumberOfDrawCalls = function() {

  /*
   * Canvas.getNumberOfDrawCalls
   * Returns the total number of draw calls and resets the value
   */

  let drawCalls = this.drawCalls;
  this.drawCalls = 0;

  return drawCalls;

}

Canvas.prototype.internalDrawSprite = function(sprite, position, x, y) {

  /*
   * Canvas.internalDrawSprite
   * Internal function to draw a sprite to the game screen
   */

  // Stop on remaining null pointers
  if(sprite === null) {
    return;
  }

  // Increment the drawcall number
  this.drawCalls++;

  this.context.drawImage(
    sprite.src,
    SPRITE_SIZE * sprite.position.x,
    SPRITE_SIZE * sprite.position.y,
    SPRITE_SIZE, SPRITE_SIZE,
    Math.round(SPRITE_SIZE * (position.x - x)),
    Math.round(SPRITE_SIZE * (position.y - y)),
    SPRITE_SIZE, SPRITE_SIZE
  );

}

Canvas.prototype.internalDrawCharacter = function(spriteBuffer, outfit, position, characterGroup, characterFrame, pattern) {

  /*
   * Canvas.internalDrawCharacter
   * Internal function to render a character to the screen
   */

  // Go over the width and height of the sprite
  for(let x = 0; x < characterGroup.getWidth(); x++) {
    for(let y = 0; y < characterGroup.getHeight(); y++) {

      // Get the base identifier for the outfit (yPattern = 0)
      let baseIdentifier = characterGroup.getSpriteId(characterFrame, pattern, 0, x, y);

      // No customizable outfit: just draw the outfit as is (i.e., normal monsters) and proceed
      if(!outfit.hasLookDetails()) {
        this.internalDrawSprite(spriteBuffer.get(baseIdentifier), position, x, y);
        continue;
      }

      // Nothing found: stop trying here
      if(baseIdentifier === 0) {
        continue;
      }

      // If the sprite is not in the buffer lets compose and add it to the spritebuffer
      if(!spriteBuffer.has(baseIdentifier)) {
        spriteBuffer.addComposedOutfit(baseIdentifier, outfit, characterGroup, characterFrame, pattern, x, y);
      }

      // Draw the sprite from the spritebuffer to the game screen
      this.internalDrawSprite(spriteBuffer.get(baseIdentifier), position, x, y);

    }

  }

}

Canvas.prototype.reference = function(id) {

  /*
   * Canvas.reference
   * References a new or existing canvas
   */

  // Create an offscreen canvas or find the one existing in the DOM from string, or use a passed canvas
  if(id === null) {
    return document.createElement("canvas");
  } else if(typeof id === "string") {
    return document.getElementById(id);
  }

  return id;

}

export { Canvas };
