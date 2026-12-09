const WeatherSystem = function(screen) {

  /*
   * Class WeatherSystem
   * Wraps the screen and adds weather effects to the gameworld
   */

  // Wrapper for the screen canvas: we do not need an extra canvas
  this.screen = screen;

  // Fading state
  this.ambientAlpha = 0;
  this.ambientAlphaTarget = 0;
  this.ambientAlphaStart = 0;
  this.steps = 0;
  this.counter = 0;
  this.pattern = Object.assign(new Image(), {"src": "/png/cloud.png"});

}

WeatherSystem.prototype.setWeather = function(alpha) {

  /*
   * WeatherSystem.setWeather
   * Sets up the weather to be shown through a fade
   */

  // Set start and target
  this.ambientAlphaStart = this.ambientAlpha;
  this.ambientAlphaTarget = alpha;

  // Number of steps to interpolate
  this.steps = (500 * Math.abs(this.ambientAlpha - alpha)) | 0;
  this.counter = this.steps;

}

WeatherSystem.prototype.drawWeather = function() {

  /*
   * WeatherSystem.drawWeather
   * Draws the weather (e.g., clouds) to the gamescreen canvas
   */

  // Disabled
  if(!gameClient.interface.settings.isWeatherEnabled()) {
    return;
  }

  // Still interpolating
  if(this.counter > 0) {
    this.ambientAlpha = this.ambientAlphaTarget + ((this.counter - 1) / this.steps) * (this.ambientAlphaStart - this.ambientAlphaTarget);
    this.counter--;
  }

  // No ambient alpha no weather
  if(this.ambientAlpha === 0) {
    return;
  }

  this.screen.context.globalAlpha = this.ambientAlpha;
  this.screen.context.filter = "blur(8px)";
  
  let t = performance.now();
  let position = gameClient.player.getPosition();
  let off = gameClient.player.movementSystem.getMoveOffset();
  
  let baseX = (32 * (position.x - off.x) | 0);
  let baseY = (32 * (position.y - off.y) | 0);
  
  let selfx = 64 * Math.cos(0.0001 * t);
  let selfy = 64 * Math.sin(0.0001 * t);
  this.drawPattern(this.pattern, baseX + selfx, baseY + selfy);
  
  let selfx2 = -0.015 * t + 256;
  let selfy2 = -0.015 * t + 256;
  this.drawPattern(this.pattern, baseX + selfx2, baseY + selfy2);
  
  this.screen.context.globalAlpha = 1;
  this.screen.context.filter = "none";

}

WeatherSystem.prototype.drawPattern = function(pattern, x, y) {

  /*
   * WeatherSystem.drawPattern
   * Draws a pattern a tilealble pattern to the screen  (x, y) are arbitarry
   */

  let width = this.screen.getWidth();
  let height = this.screen.getHeight();
  let context = this.screen.getContext();

  // Clamp
  x = Math.round(Math.max(0, x) % width);
  y = Math.round(Math.max(0, y) % height);

  // Draw the image four times to make sure the seamless texture overlaps the entire screen: 
  // (top left corner, right slice, bottom slice, right-bottom corner
  //
  // +----+
  // |  + +--+
  // +--+-+  | y
  //    +----+
  //      x

  // Top left corner
  context.drawImage(
    pattern,
    x, y,
    width - x, height - y,
    0, 0,
    width - x, height - y
  );

  // Bottom slice
  context.drawImage(
    pattern,
    0, y,
    x, height - y,
    width - x, 0,
    x, height - y
  );

  // Right slice
  context.drawImage(
    pattern,
    x, 0,
    width - x, y,
    0, height - y,
    width - x, y
  );

  // Bottom right corner
  context.drawImage(
    pattern,
    0, 0,
    x, y,
    width - x, height - y,
    x, y
  );

}

export { WeatherSystem };
