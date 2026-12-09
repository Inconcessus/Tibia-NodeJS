const Debugger = function() {

  /*
   * Class Debugger
   * Container for debugging information toggled from the settings menu
   */

   // Debugger state
  this.showStatistics = false;

  // Information on the GPU
  this.GPU = this.getGPUInformation();

}

Debugger.prototype.isActive = function() {

  /*
   * Debugger.isActive
   * Returns true if the debugger is active
   */

  return this.showStatistics;

}

Debugger.prototype.setStatistics = function(enabled) {

  /*
   * Debugger.setStatistics
   * Shows or hides the debugging statistics overlay
   */

  this.showStatistics = enabled;

  if(enabled) {
    document.getElementById("debug-statistics").style.display = "block";
  } else {
    document.getElementById("debug-statistics").style.display = "none";
  }

}

Debugger.prototype.getGPUInformation = function() {

  /*
   * Debugger.getGPUInformation
   * Returns the GPU information if available
   */

  let webgl = document.createElement("canvas").getContext("webgl");

  return webgl.getParameter(webgl.RENDERER);

}

Debugger.prototype.getMemoryUsage = function() {

  /*
   * Debugger.getMemoryUsage
   * Returns the number of bytes used in memory (MB) - may not be supported by a browser
   */

  try {
    return (1E-6 * performance.memory.totalJSHeapSize).toFixed(0);
  } catch(exception) {
    return "- ";
  }

}

Debugger.prototype.renderStatistics = function() {

  /*
   * Debugger.renderStatistics
   * Renders debug statistics to the top-left of the gamescreen
   */

  let renderStatistics = gameClient.renderer.renderStatistics.flush();
  let networkStatistics = gameClient.networkManager.networkStatistics.flush();

  if(!this.isActive()) {
    return;
  }

  // Update the text of the statistics element
  let content = new Array(
    // Version information
    `Server Version: ${gameClient.serverVersion}`,
    `Client Version: ${CLIENT_VERSION}`,
    `Data Version: ${gameClient.dataVersion}`,
    `Protocol Version: ${PROTOCOL_VERSION}`,
    `Server Tick Interval: ${gameClient.eventQueue.getTickInterval()}ms`,
    `Frame Rate: ${renderStatistics.framesPerSecond}fps`,
    `Draw Calls: ${renderStatistics.averageDrawCalls}`,
    `Draw Time: ${renderStatistics.averageDrawTime}µs`,
    `Draw Tiles: ${renderStatistics.numberOfTiles}`,
    `Light Items: ${renderStatistics.averageLightItems}`,
    `Light Render Time: ${renderStatistics.averageLightRenderTime}µs`,
    `Active Entities: ${gameClient.world.getActiveCreatures().size}`,
    `Latency: ${networkStatistics.latency}ms`,
    `Packets Recv: ${networkStatistics.packetsRecv}`,
    `Packets Sent: ${networkStatistics.packetsSent}`,
    `Bytes Recv: ${networkStatistics.bytesRecv}b/s`,
    `Bytes Sent: ${networkStatistics.bytesSent}b/s`,
    // Performance
    `Sprite Buffer Size: ${gameClient.spriteBuffer.getSize()}MB`,
    `Memory Usage: ${this.getMemoryUsage()}MB`,
    `GPU: ${this.GPU}`,
    // Player information
    `Identifier: ${gameClient.player.id}`,
    `Current Position: ${gameClient.player.getPosition().toString()}`,
    `Current Chunk: ${gameClient.player.getChunk().id}`,
    `Opened Containers: ${gameClient.player.containerSystem.getOpenedContainers().length}`,
    `Outfit: ${gameClient.player.outfit.toString()}`
  );

  document.getElementById("debug-statistics").textContent = content.join("\n");

}

export { Debugger };
