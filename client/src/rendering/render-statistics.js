const RenderStatistics = function(renderer) {

  /*
   * Class RenderStatistics
   * Wrapper for statistics concerning rendering
   */

  this.renderer = renderer;

  // State variables of the renderer
  this.totalDrawTime = 0;
  this.totalLightItems = 0;
  this.totalLightRenderTime = 0;
  this.lightRenderStart = null;
  this.frame = 0;
  this.lastFlushTime = performance.now();

}

RenderStatistics.prototype.increment = function() {
  
  /*
   * RenderStatistics.increment
   * Increments the renderer by a number of miliseconds
   */
  
  this.frame++;

}   

RenderStatistics.prototype.updateDrawTime = function(delta) {

  /*
   * RenderStatistics.updateDrawTime
   * Updates the time it took to render a frame
   */

  this.totalDrawTime = this.totalDrawTime + delta;

}

RenderStatistics.prototype.beginLightRendering = function() {

  /*
   * RenderStatistics.beginLightRendering
   * Starts profiling the lighting pass and records its queued light count
   */

  this.totalLightItems = this.totalLightItems + this.renderer.lightSystem.getNumberOfLightItems();
  this.lightRenderStart = performance.now();

}

RenderStatistics.prototype.endLightRendering = function() {

  /*
   * RenderStatistics.endLightRendering
   * Finishes profiling the lighting pass
   */

  this.totalLightRenderTime = this.totalLightRenderTime + (performance.now() - this.lightRenderStart);
  this.lightRenderStart = null;

}

RenderStatistics.prototype.getNumberOfTiles = function() {

  /*
   * RenderStatistics.getNumberOfTiles
   * Returns the number of tiles in the tile cache
   */

  let count = 0;

  for(let diagonal of gameClient.world.lattice.getViewport()) {
    count += diagonal.length;
  }

  return count;

}

RenderStatistics.prototype.getNumberOfDrawCalls = function() {

  /*
   * RenderStatistics.getNumberOfDrawCalls
   * Returns the number of draw calls from the game screen 
   */

  return this.renderer.screen.getNumberOfDrawCalls();

}

RenderStatistics.prototype.flush = function() {

  /*
   * RenderStatistics.flush
   * Flushes the statistics to usable numbers for display and resets them
   */

  // Miliseconds since last flush
  let elapsed = (performance.now() - this.lastFlushTime);
  let fps = Math.round((1000 / elapsed) * this.frame);

  let statistics = new Object({
    "framesPerSecond": fps,
    "averageDrawTime": Math.round(1000 * this.totalDrawTime / this.frame),
    "averageDrawCalls": Math.round(this.getNumberOfDrawCalls() / this.frame),
    "averageLightItems": Math.round(this.totalLightItems / this.frame),
    "averageLightRenderTime": Math.round(1000 * this.totalLightRenderTime / this.frame),
    "numberOfTiles": this.getNumberOfTiles()
  });

  this.frame = 0;
  this.totalDrawTime = 0;
  this.totalLightItems = 0;
  this.totalLightRenderTime = 0;
  this.lastFlushTime = performance.now();

  return statistics;

}

export { RenderStatistics };
