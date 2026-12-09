import { Canvas } from "./canvas.js";

const LIGHT_BLUR_RADIUS = 64;
const LIGHT_MASK_SCALE = 1.0;
const LIGHT_MASK_BLUR_RADIUS = LIGHT_BLUR_RADIUS * LIGHT_MASK_SCALE;

const LightSystem = function(screen) {

  /*
   * Class LightSystem
   * Container for a canvas that handles lighting
   */

  // References the game screen
  this.screen = screen;

  // Create another canvas
  this.canvas = new Canvas(null, screen.getWidth(), screen.getHeight());

  let maskWidth = Math.ceil(screen.getWidth() * LIGHT_MASK_SCALE);
  let maskHeight = Math.ceil(screen.getHeight() * LIGHT_MASK_SCALE);

  this.lightMask = new Canvas(null, maskWidth, maskHeight);
  this.blurredLightMask = new Canvas(null, maskWidth, maskHeight);

  // Light sources scheduled during the world render and reusable opaque cutouts for each radius
  this.lightCutouts = new Array();

  // Cache for cutouts of specific size
  this.cutoutCache = new Map();

}

LightSystem.prototype = Object.create(Canvas.prototype);
LightSystem.prototype.constructor = LightSystem;

LightSystem.prototype.getNightSine = function(phase) {

  /*
   * LightSystem.getNightSine
   * Returns the fraction of tee night proportion. Nights are simulated using a sine-wave from -1 to 1 over a particular period
   */

  // Calculate the sine but give it an 1/8th PI offset
  return Math.sin(0.25 * Math.PI + (2 * Math.PI * phase / (24 * 60 * 60 * 1000)));

}

LightSystem.prototype.getLightCutout = function(size) {

  /*
   * LightSystem.getLightCutout
   * Returns a cached opaque circle used to stamp a light radius into the combined light mask
   */

  // Was cached
  if(this.cutoutCache.has(size)) {
    return this.cutoutCache.get(size);
  }

  let cutout = document.createElement("canvas");

  cutout.width = 2 * size;
  cutout.height = 2 * size;

  let context = cutout.getContext("2d");

  context.fillStyle = "rgba(0, 0, 0, 1)";
  context.beginPath();
  context.arc(size, size, size, 0, 2 * Math.PI);
  context.fill();

  this.cutoutCache.set(size, cutout);

  return cutout;

}

LightSystem.prototype.getNumberOfLightItems = function() {

  /*
   * LightSystem.getNumberOfLightItems
   * Returns the number of light sources scheduled for the current frame
   */

  return this.lightCutouts.length;

}

LightSystem.prototype.createLightBubble = function(x, y, size) {

  /*
   * LightSystem.createLightBubble
   * Schedules a light bubble to be rendered
   */

  if(size === 0) {
    return;
  }

  // Convert world coordinates directly into the reduced-resolution light mask
  x = LIGHT_MASK_SCALE * ((32 * x) + 32);
  y = LIGHT_MASK_SCALE * ((32 * y) + 32);
  size = LIGHT_MASK_SCALE * 32 * size;

  this.lightCutouts.push({ x, y, size });

}

LightSystem.prototype.renderLightThing = function(position, light) {

  /*
   * LightSystem.renderLightThing
   * Renders light buble for a particular tile or item
   */

  if(light === null) {
    return;
  }

  // Delegate to the canvas to render a light bubble
  this.createLightBubble(position.x, position.y, light.level);

}

LightSystem.prototype.renderLight = function(position, thing, renderPosition) {

  /*
   * LightSystem.renderLight
   * Renders the light at a position
   */

  // Disabled
  if(!gameClient.interface.settings.isLightingEnabled()) {
    return;
  }

  // Can we see the light at all
  if(gameClient.world.lattice.canSee(position)) {
    this.renderLightThing(renderPosition, thing.getLight());
  }

}

LightSystem.prototype.getDarknessFraction = function() {

  /*
   * LightSystem.getDarknessFraction
   * Returns the night fraction
   */

  const MAXIMUM = 0.9;

  // Underground is always in full darkness
  if(gameClient.player.isUnderground()) {
    return MAXIMUM;
  }

  // Simulate the day & night cycle
  return Math.min(MAXIMUM, 0.5 * (this.getNightSine(gameClient.world.clock.getUnix()) + 1));

}

LightSystem.prototype.drawLighting = function(screen) {

  /*
   * LightSystem.drawLighting
   * Renders all light bubbles to the light canvas
   */

  if(!gameClient.interface.settings.isLightingEnabled()) {
    return;
  }

  let context = this.canvas.getContext();
  let maskContext = this.lightMask.getContext();
  let blurContext = this.blurredLightMask.getContext();
  let fraction = this.getDarknessFraction();

  // Clear lightscreen and create ambient color
  context.globalCompositeOperation = "source-over";

  this.canvas.clear();
  this.canvas.fill(`rgba(0, 0, 0, ${fraction})`);

  // Stamp cached circles into one hard-edged mask. Arc construction only happens once per radius.
  this.lightMask.clear();

  if(this.lightCutouts.length > 0) {

    maskContext.globalCompositeOperation = "source-over";

    for(let { x, y, size } of this.lightCutouts) {
      maskContext.drawImage(this.getLightCutout(size), x - size, y - size);
    }

    // Blur the completed mask once
    let shadowOffset = this.lightMask.getWidth() + (2 * LIGHT_MASK_BLUR_RADIUS);

    this.blurredLightMask.clear();

    // Safari supports this; not context filter
    blurContext.save();
    blurContext.globalCompositeOperation = "source-over";
    blurContext.shadowColor = "rgba(0, 0, 0, 1)";
    blurContext.shadowBlur = LIGHT_MASK_BLUR_RADIUS;
    blurContext.shadowOffsetX = shadowOffset;
    blurContext.shadowOffsetY = 0;
    blurContext.drawImage(this.lightMask.getCanvas(), -shadowOffset, 0);
    blurContext.restore();

    // Scale the finished reduced-resolution blur over the full darkness layer in one smooth composite.
    context.save();
    context.globalCompositeOperation = "destination-out";
    context.imageSmoothingEnabled = true;
    context.drawImage(
      this.blurredLightMask.getCanvas(),
      0, 0,
      this.canvas.getWidth(), this.canvas.getHeight()
    );
    context.restore();

  }

  this.screen.context.drawImage(this.canvas.getCanvas(), 0, 0);
  this.lightCutouts = new Array();

}

export { LightSystem };
