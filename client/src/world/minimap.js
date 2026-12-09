import { Canvas } from "../rendering/canvas.js";
import { Position } from "../core/position.js";
import { MinimapChunk } from "./minimap-chunk.js";
import { MinimapPathfinder } from "./minimap-pathfinder.js";
import { MinimapMarkers } from "./minimap-markers.js";

const Minimap = function() {

  /*
   * Class Minimap
   * Creates an off-screen canvas that holds the full minimap
   */

  // Odd to have a center pixel
  this.width = 239;
  this.height = 201;
  this.halfWidth = Math.floor(this.width / 2);
  this.halfHeight = Math.floor(this.height / 2);

  this.minimap = new Canvas("minimap", this.width, this.height);
  this.minimap.context.globalCompositeOperation = "copy";

  // Current world position and the zoom level
  this.zoom = 0;
  this.center = new Position(0, 0, 0);

  // NPC markers (traders, dealers, healers, banks) drawn on top of the minimap
  this.markers = new MinimapMarkers(this);

  // State of the mouse that is dragging the minimap around
  this.drag = null;

  this.addEventListeners();

}

Minimap.prototype.getZoom = function() {

  /*
   * Minimap.getZoom
   * Returns the current zoom level of the minimap
   */

  return this.zoom;

}

Minimap.prototype.setCenter = function(position) {

  /*
   * Minimap.setCenter
   * Updates the center of the minimap
   */

  document.getElementById("minimap-current-layer").textContent = position.z;

  this.center = position;

}

Minimap.prototype.getMinimapTiles = async function(position) {

  /*
   * Minimap.getMinimapTiles
   * Returns the required minimap chunks around the position
   */

  // Box around the center
  let identifiers = new Array();

  for(let x = -1; x <= 1; x++) {
    for(let y = -1; y <= 1; y++) {
      identifiers.push(MinimapChunk.getIdentifier(
        position.x + x * MinimapChunk.prototype.SIZE,
        position.y + y * MinimapChunk.prototype.SIZE,
        position.z
      ));
    }
  }

  // Await for all chunks to be loaded
  return await gameClient.minimapStorage.getMinimapChunks(identifiers);

}

Minimap.prototype.update = async function(drawViewport = false) {

  /*
   * Minimap.update
   * Loads and renders the latest requested minimap position
   */

  let tiles = await this.getMinimapTiles(this.getCenter());

  // Storage ignores requests superseded while IndexedDB was loading
  if(tiles === null) {
    return;
  }

  if(drawViewport) {
    this.drawViewport(tiles);
  }

  this.render(tiles);

}

Minimap.prototype.addEventListeners = function() {

  /*
   * Minimap.addEventListeners
   * Adds event listeners to the minimap
   */

  document.getElementById("minimap-current-layer").addEventListener("click", this.reset.bind(this));
  document.getElementById("minimap-zoom-up").addEventListener("click", this.changeZoomLevel.bind(this, +1));
  document.getElementById("minimap-zoom-down").addEventListener("click", this.changeZoomLevel.bind(this, -1));
  document.getElementById("minimap-zoom-el").addEventListener("click", this.changeLevel.bind(this, +1));
  document.getElementById("minimap-zoom-dl").addEventListener("click", this.changeLevel.bind(this, -1));

  // Pointer events unify mouse, pen, and touch; capture follows the drag off the minimap
  this.minimap.canvas.addEventListener("wheel", this.scroll.bind(this));
  this.minimap.canvas.addEventListener("pointerdown", this.handlePointerDown.bind(this));
  this.minimap.canvas.addEventListener("pointermove", this.handlePointerMove.bind(this));
  this.minimap.canvas.addEventListener("pointerup", this.handlePointerUp.bind(this));
  this.minimap.canvas.addEventListener("pointercancel", this.handlePointerCancel.bind(this));
  this.minimap.canvas.addEventListener("pointerleave", this.markers.hide.bind(this.markers));

}

Minimap.prototype.handlePointerDown = function(event) {

  /*
   * Minimap.handlePointerDown
   * Callback fired when the minimap is pressed to pan or walk
   */

  // Only the primary button or a single touch drags and walks
  if(!event.isPrimary || event.button !== 0) {
    return;
  }

  // Blocks the window from being dragged and the interface from being selected
  event.preventDefault();

  // A pan is starting: the marker label would only get in the way
  this.markers.hide();

  this.drag = new Object({
    "x": event.clientX,
    "y": event.clientY,
    "distance": 0,
    "pointerId": event.pointerId
  });

  // Capture so the pan is followed even after leaving the minimap
  this.minimap.canvas.setPointerCapture(event.pointerId);

}

Minimap.prototype.handlePointerMove = function(event) {

  /*
   * Minimap.handlePointerMove
   * Pans the minimap while dragging, or reveals the marker under the pointer
   */

  if(this.drag === null) {
    return this.markers.handleMove(event);
  }

  if(event.pointerId !== this.drag.pointerId) {
    return;
  }

  return this.pan(event);

}

Minimap.prototype.pan = function(event) {

  /*
   * Minimap.pan
   * Drags the minimap along with the pointer to pan the view
   */

  let dx = event.clientX - this.drag.x;
  let dy = event.clientY - this.drag.y;

  // Remember how far the mouse travelled to tell a drag from a click
  this.drag.x = event.clientX;
  this.drag.y = event.clientY;
  this.drag.distance += Math.abs(dx) + Math.abs(dy);

  let rect = this.minimap.canvas.getBoundingClientRect();
  let scale = Math.pow(2, this.getZoom());
  let center = this.getCenter();

  // The center moves against the cursor by the number of tiles that were dragged over
  this.setCenter(new Position(
    center.x - dx * (this.width / rect.width) / scale,
    center.y - dy * (this.height / rect.height) / scale,
    center.z
  ));

  return this.update();

}

Minimap.prototype.handlePointerUp = async function(event) {

  /*
   * Minimap.handlePointerUp
   * Autowalks to the tapped position when the minimap was not panned
   */

  if(this.drag === null || event.pointerId !== this.drag.pointerId) {
    return;
  }

  if(this.minimap.canvas.hasPointerCapture(event.pointerId)) {
    this.minimap.canvas.releasePointerCapture(event.pointerId);
  }

  let { distance } = this.drag;
  this.drag = null;

  // The minimap was panned and not tapped
  if(distance > gameClient.interface.settings.getDragThreshold()) {
    return;
  }

  return this.walkTo(this.getWorldPosition(event));

}

Minimap.prototype.handlePointerCancel = function(event) {

  /*
   * Minimap.handlePointerCancel
   * Abandons a pan interrupted by the browser or operating system
   */

  if(this.drag === null || event.pointerId !== this.drag.pointerId) {
    return;
  }

  if(this.minimap.canvas.hasPointerCapture(event.pointerId)) {
    this.minimap.canvas.releasePointerCapture(event.pointerId);
  }

  this.drag = null;

}

Minimap.prototype.getCanvasPixel = function(event) {

  /*
   * Minimap.getCanvasPixel
   * Returns a pointer event in the internal canvas resolution (239x201)
   */

  // The canvas is CSS-stretched: scale the displayed offset back to its own pixels
  let offset = this.minimap.getCanvasCoordinates(event);
  let rect = this.minimap.canvas.getBoundingClientRect();

  return new Object({
    "x": offset.x * (this.width / rect.width),
    "y": offset.y * (this.height / rect.height)
  });

}

Minimap.prototype.getWorldPosition = function(event) {

  /*
   * Minimap.getWorldPosition
   * Returns the world position of the minimap pixel under the pointer
   */

  let center = this.getCenter();
  let scale = Math.pow(2, this.getZoom());
  let pixel = this.getCanvasPixel(event);

  return new Position(
    Math.round(center.x + (pixel.x - this.halfWidth) / scale),
    Math.round(center.y + (pixel.y - this.halfHeight) / scale),
    center.z
  );

}

Minimap.prototype.walkTo = async function(position) {

  /*
   * Minimap.walkTo
   * Autowalks the player to a position that was clicked on the minimap
   */

  if(gameClient.player === null) {
    return;
  }

  // A modal owns the screen: minimap walking is suspended, and a running chase is left untouched
  if(gameClient.interface.modalManager.isOpened()) {
    return;
  }

  let source = gameClient.player.getPosition();
  let pathfinder = gameClient.player.movementSystem.pathfinder;

  // The minimap does not record how one floor connects to another
  if(source.z !== position.z) {
    return gameClient.interface.setCancelMessage("There is no way.");
  }

  let search = new MinimapPathfinder(await this.getSearchChunks(source, position), source.z);

  // A single pixel is a single tile: the click is allowed to miss the road it was aimed at
  let destination = search.getNearestWalkable(position);

  if(destination === null) {
    return gameClient.interface.setCancelMessage("There is no way.");
  }

  // Already standing there
  if(source.equals(destination)) {
    return;
  }

  // Inside the loaded gameworld: the tiles themselves know more than the minimap does
  if(gameClient.world.getTileFromWorldPosition(destination) !== null) {
    return pathfinder.findPath(source, destination);
  }

  return pathfinder.followPath(search.search(source, destination));

}

Minimap.prototype.getSearchChunks = async function(source, destination) {

  /*
   * Minimap.getSearchChunks
   * Returns the minimap chunks that cover the walk from the source to the destination
   */

  // Tiles that are searched around the walk to path around any obstacles
  const SEARCH_MARGIN = 32;

  // Box around both positions that leaves room to path around obstacles
  let minimumX = Math.min(source.x, destination.x) - SEARCH_MARGIN;
  let maximumX = Math.max(source.x, destination.x) + SEARCH_MARGIN;
  let minimumY = Math.min(source.y, destination.y) - SEARCH_MARGIN;
  let maximumY = Math.max(source.y, destination.y) + SEARCH_MARGIN;

  let size = MinimapChunk.prototype.SIZE;
  let identifiers = new Array();

  // Every chunk that overlaps the box
  for(let x = Math.floor(minimumX / size); x <= Math.floor(maximumX / size); x++) {
    for(let y = Math.floor(minimumY / size); y <= Math.floor(maximumY / size); y++) {
      identifiers.push(MinimapChunk.getIdentifier(x * size, y * size, source.z));
    }
  }

  return await gameClient.minimapStorage.readChunks(identifiers);

}

Minimap.prototype.reset = async function() {

  /*
   * Minimap.reset
   * Scrolls the minimap with the scroll wheel
   */

  if(gameClient.player === null) {
    return;
  }

  // Set center to the player position
  this.setCenter(gameClient.player.getPosition());

  return this.update(true);

}

Minimap.prototype.scroll = function(event) {

  /*
   * Minimap.scroll
   * Scrolls the minimap with the scroll wheel
   */

  // Check the direction of the scrollwheel
  return this.changeZoomLevel(-Math.sign(event.deltaY));

}


Minimap.prototype.changeLevel = async function(level) {

  /*
   * Renderer.changeLevel
   * Sets the render layer
   */

  let current = this.getCenter();
  let z = (current.z + level).clamp(0, 15);
  
  this.setCenter(new Position(current.x, current.y, z));

  return this.update();

}

Minimap.prototype.getCenter = function() {

  /*
   * Minimap.getCenter
   * Returns the position that the minimap is centered on
   */

  return this.center;

}

Minimap.prototype.drawViewport = function(minimapTiles) {

  /*
   * Minimap.drawViewport
   * Updates the minimap canvas
   */

  // Players current floor
  let floor = gameClient.player.getFloor();
  let updatesTiles = new Set();

  for(let chunk of gameClient.world.lattice.getChunks()) {

    for(let tile of chunk.getFloorTiles(floor)) {
    
      // Missing tile
      if(tile === null) {
        continue;
      }

      let position = tile.getPosition();

      // Cannot be viewed: player needs to explore farther
      if(gameClient.world.lattice.isOutsideViewport(position, 9, 7)) {
        continue;
      }

      // Which minimap chunk it belongs to
      let identifier = MinimapChunk.getIdentifier(position.x, position.y, position.z);
      if(!minimapTiles.has(identifier)) {
        continue;
      }

      // Record the color of the tile and the cost of walking over it
      let changed = minimapTiles.get(identifier).setTile(
        position.x,
        position.y,
        this.getMinimapColor(tile),
        tile.getStaticWeight()
      );

      // Only mark as updatesTiles if the color or the cost is different
      if(changed) {
        updatesTiles.add(identifier);
      }

    }

  }

  // Save the updates tiles to indexeddb async
  gameClient.minimapStorage.saveMinimap(minimapTiles, updatesTiles);

}

Minimap.prototype.getMinimapColor = function(tile) {

  /*
   * Minimap.getMinimapColor
   * Returns the color of the tile on the minimap
   */

  let colorIndex = this.getTileColorIndex(tile);

  // Black on failure
  if(colorIndex === null) {
    return 0;
  }

  if(colorIndex < 0 || colorIndex >= this.colors.length) {
    return 0;
  }

  return this.colors[colorIndex];

}

Minimap.prototype.getTileColorIndex = function(tile) {

  /*
   * Minimap.getTileColorIndex
   * Returns the minimap color of a particular tile
   */

  // Perhaps check items
  let itemColors = tile.getItems().map(item => item.getMinimapColor()).filter(x => x !== null);

  // Return the color of the last item
  if(itemColors.length > 0) {
    return itemColors.last();
  }

  // Color of the tile then
  return tile.getMinimapColor();

}

Minimap.prototype.changeZoomLevel = async function(value) {

  /*
   * Minimap.changeZoomLevel
   * Changes the state of the zoom level (clamped between 0 & 4) and renders the minimap
   */

  // Async query for tiles
  this.zoom = (this.getZoom() + value).clamp(0, 4);

  return this.update();

}

Minimap.prototype.render = function(minimapTiles) {

  /*
   * Minimap.render
   * Renders the minimap to the screen
   */

  this.minimap.context.globalCompositeOperation = "copy";
  this.minimap.fill("black");

  // Relative to player position
  // Go the active minimap chunks
  for(let [ id, chunk ] of minimapTiles) {

    // And paste it at the right position on the minimap canvas
    this.minimap.context.putImageData(
      chunk.data,
      Math.round((chunk.x * MinimapChunk.prototype.SIZE - this.center.x) + this.halfWidth),
      Math.round((chunk.y * MinimapChunk.prototype.SIZE - this.center.y) + this.halfHeight)
    );

  }

  // Recursively scale the canvas to the appropriate zoom level
  this.minimap.context.setTransform(1, 0, 0, 1, 0, 0);
  this.minimap.context.translate(this.halfWidth, this.halfHeight);

  let zoom = this.getZoom();
  for(let i = 0; i < zoom; i++) {
    this.minimap.context.scale(2, 2);
  }

  // Center offset when zooming in far enough
  if(zoom > 2) {
    this.minimap.context.drawImage(this.minimap.canvas, -this.halfWidth - 0.5, -this.halfHeight - 0.5);
  } else {
    this.minimap.context.drawImage(this.minimap.canvas, -this.halfWidth, -this.halfHeight);
  }

  // NPC markers are drawn on top of the finished minimap
  this.markers.render();

}

Minimap.prototype.colors = new Array(
  0xFF000000, 0xFF330000, 0xFF660000, 0xFF990000,
  0xFFCC0000, 0xFFFF0000, 0xFF003300, 0xFF333300,
  0xFF663300, 0xFF993300, 0xFFCC3300, 0xFFFF3300,
  0xFF006600, 0xFF336600, 0xFF666600, 0xFF996600,
  0xFFCC6600, 0xFFFF6600, 0xFF009900, 0xFF339900,
  0xFF669900, 0xFF999900, 0xFFCC9900, 0xFFFF9900,
  0xFF00CC00, 0xFF33CC00, 0xFF66CC00, 0xFF99CC00,
  0xFFCCCC00, 0xFFFFCC00, 0xFF00FF00, 0xFF33FF00,
  0xFF66FF00, 0xFF99FF00, 0xFFCCFF00, 0xFFFFFF00,
  0xFF000033, 0xFF330033, 0xFF660033, 0xFF990033,
  0xFFCC0033, 0xFFFF0033, 0xFF003333, 0xFF333333,
  0xFF663333, 0xFF993333, 0xFFCC3333, 0xFFFF3333,
  0xFF006633, 0xFF336633, 0xFF666633, 0xFF996633,
  0xFFCC6633, 0xFFFF6633, 0xFF009933, 0xFF339933,
  0xFF669933, 0xFF999933, 0xFFCC9933, 0xFFFF9933,
  0xFF00CC33, 0xFF33CC33, 0xFF66CC33, 0xFF99CC33,
  0xFFCCCC33, 0xFFFFCC33, 0xFF00FF33, 0xFF33FF33,
  0xFF66FF33, 0xFF99FF33, 0xFFCCFF33, 0xFFFFFF33,
  0xFF000066, 0xFF330066, 0xFF660066, 0xFF990066,
  0xFFCC0066, 0xFFFF0066, 0xFF003366, 0xFF333366,
  0xFF663366, 0xFF993366, 0xFFCC3366, 0xFFFF3366,
  0xFF006666, 0xFF336666, 0xFF666666, 0xFF996666,
  0xFFCC6666, 0xFFFF6666, 0xFF009966, 0xFF339966,
  0xFF669966, 0xFF999966, 0xFFCC9966, 0xFFFF9966,
  0xFF00CC66, 0xFF33CC66, 0xFF66CC66, 0xFF99CC66,
  0xFFCCCC66, 0xFFFFCC66, 0xFF00FF66, 0xFF33FF66,
  0xFF66FF66, 0xFF99FF66, 0xFFCCFF66, 0xFFFFFF66,
  0xFF000099, 0xFF330099, 0xFF660099, 0xFF990099,
  0xFFCC0099, 0xFFFF0099, 0xFF003399, 0xFF333399,
  0xFF663399, 0xFF993399, 0xFFCC3399, 0xFFFF3399,
  0xFF006699, 0xFF336699, 0xFF666699, 0xFF996699,
  0xFFCC6699, 0xFFFF6699, 0xFF009999, 0xFF339999,
  0xFF669999, 0xFF999999, 0xFFCC9999, 0xFFFF9999,
  0xFF00CC99, 0xFF33CC99, 0xFF66CC99, 0xFF99CC99,
  0xFFCCCC99, 0xFFFFCC99, 0xFF00FF99, 0xFF33FF99,
  0xFF66FF99, 0xFF99FF99, 0xFFCCFF99, 0xFFFFFF99,
  0xFF0000CC, 0xFF3300CC, 0xFF6600CC, 0xFF9900CC,
  0xFFCC00CC, 0xFFFF00CC, 0xFF0033CC, 0xFF3333CC,
  0xFF6633CC, 0xFF9933CC, 0xFFCC33CC, 0xFFFF33CC,
  0xFF0066CC, 0xFF3366CC, 0xFF6666CC, 0xFF9966CC,
  0xFFCC66CC, 0xFFFF66CC, 0xFF0099CC, 0xFF3399CC,
  0xFF6699CC, 0xFF9999CC, 0xFFCC99CC, 0xFFFF99CC,
  0xFF00CCCC, 0xFF33CCCC, 0xFF66CCCC, 0xFF99CCCC,
  0xFFCCCCCC, 0xFFFFCCCC, 0xFF00FFCC, 0xFF33FFCC,
  0xFF66FFCC, 0xFF99FFCC, 0xFFCCFFCC, 0xFFFFFFCC,
  0xFF0000FF, 0xFF3300FF, 0xFF6600FF, 0xFF9900FF,
  0xFFCC00FF, 0xFFFF00FF, 0xFF0033FF, 0xFF3333FF,
  0xFF6633FF, 0xFF9933FF, 0xFFCC33FF, 0xFFFF33FF,
  0xFF0066FF, 0xFF3366FF, 0xFF6666FF, 0xFF9966FF,
  0xFFCC66FF, 0xFFFF66FF, 0xFF0099FF, 0xFF3399FF,
  0xFF6699FF, 0xFF9999FF, 0xFFCC99FF, 0xFFFF99FF,
  0xFF00CCFF, 0xFF33CCFF, 0xFF66CCFF, 0xFF99CCFF,
  0xFFCCCCFF, 0xFFFFCCFF, 0xFF00FFFF, 0xFF33FFFF,
  0xFF66FFFF, 0xFF99FFFF, 0xFFCCFFFF, 0xFFFFFFFF
);

export { Minimap };
