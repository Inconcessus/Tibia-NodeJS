import { MinimapChunk } from "./minimap-chunk.js";

// Generated from the NPC catalog by generate-markers.js and bundled at build
import markers from "../../data/740/markers.json";

// Markers are drawn at the native size of a grid.png cell
const MARKER_SIZE = 16;

const MinimapMarkers = function(minimap) {

  /*
   * Class MinimapMarkers
   * Draws and labels the NPC markers layered on top of the minimap
   */

  this.minimap = minimap;
  this.context = minimap.minimap.context;
  this.canvas = minimap.minimap.canvas;

  // The bundled NPC markers and the floating hover label
  this.markers = markers;
  this.tooltip = document.getElementById("minimap-tooltip");

}

MinimapMarkers.prototype.isEnabled = function() {

  /*
   * MinimapMarkers.isEnabled
   * Returns whether the player wants the NPC markers shown
   */

  return gameClient.interface.settings.isMinimapIconsEnabled();

}

MinimapMarkers.prototype.render = function() {

  /*
   * MinimapMarkers.render
   * Draws every marker on the viewed floor on top of the minimap
   */

  if(!this.isEnabled()) {
    return;
  }

  this.context.resetTransform();
  this.context.globalCompositeOperation = "source-over";

  for(let marker of this.markers) {

    // Only explored markers on the floor being viewed are drawn
    if(marker.z !== this.minimap.center.z || !this.isExplored(marker)) {
      continue;
    }

    let icon = this.icons[marker.type];
    let screen = this.getScreen(marker);

    this.context.drawImage(
      gameClient.interface.imageLoader.minimapIcons,
      icon.x, icon.y, MARKER_SIZE, MARKER_SIZE,
      Math.round(screen.x - MARKER_SIZE / 2),
      Math.round(screen.y - MARKER_SIZE / 2),
      MARKER_SIZE, MARKER_SIZE
    );

  }

}

MinimapMarkers.prototype.getScreen = function(marker) {

  /*
   * MinimapMarkers.getScreen
   * Returns the canvas pixel a marker is drawn at, snapped to the minimap tile grid
   */

  let zoom = this.minimap.getZoom();
  let scale = Math.pow(2, zoom);

  // The map paints one pixel per tile then upscales: round to whole tiles and match the deep-zoom half-pixel nudge or markers float against it while panning
  let offset = 0;
  if(zoom > 2) {
    offset = 0.5;
  }

  return new Object({
    "x": (Math.round(marker.x - this.minimap.center.x) - offset) * scale + this.minimap.halfWidth,
    "y": (Math.round(marker.y - this.minimap.center.y) - offset) * scale + this.minimap.halfHeight
  });

}

MinimapMarkers.prototype.getMarkerAt = function(pixel) {

  /*
   * MinimapMarkers.getMarkerAt
   * Returns the marker whose icon covers a canvas pixel, or null when none does
   */

  let reach = MARKER_SIZE / 2;

  for(let marker of this.markers) {

    if(marker.z !== this.minimap.center.z || !this.isExplored(marker)) {
      continue;
    }

    let screen = this.getScreen(marker);

    if(Math.abs(pixel.x - screen.x) <= reach && Math.abs(pixel.y - screen.y) <= reach) {
      return marker;
    }

  }

  return null;

}

MinimapMarkers.prototype.isExplored = function(marker) {

  /*
   * MinimapMarkers.isExplored
   * Returns whether the tile under a marker has been recorded on the minimap
   */

  let identifier = MinimapChunk.getIdentifier(marker.x, marker.y, marker.z);

  // A chunk that was never loaded holds no explored tiles
  if(!gameClient.minimapStorage.loadedChunks.has(identifier)) {
    return false;
  }

  let chunk = gameClient.minimapStorage.loadedChunks.get(identifier);

  // An unexplored tile is fully transparent; any recorded color is opaque
  return chunk.view[chunk.getIndex(marker.x, marker.y)] !== 0;

}

MinimapMarkers.prototype.handleMove = function(event) {

  /*
   * MinimapMarkers.handleMove
   * Names the marker beneath the pointer with the floating label
   */

  if(!this.isEnabled()) {
    return this.hide();
  }

  let marker = this.getMarkerAt(this.minimap.getCanvasPixel(event));

  if(marker === null) {
    return this.hide();
  }

  let rect = this.canvas.getBoundingClientRect();

  // Positioned in the wrapper against the pointer, offset up by the CSS transform
  this.tooltip.style.left = `${event.clientX - rect.left}px`;
  this.tooltip.style.top = `${event.clientY - rect.top}px`;
  this.tooltip.textContent = this.icons[marker.type].label;
  this.tooltip.hidden = false;

}

MinimapMarkers.prototype.hide = function() {

  /*
   * MinimapMarkers.hide
   * Hides the floating marker label
   */

  this.tooltip.hidden = true;

}

// Source offsets into the 16x16 icon grid and the hover label keyed by marker type
MinimapMarkers.prototype.icons = new Object({
  "trade": { "x": 0, "y": 0, "label": "Trader" },
  "bank": { "x": 16, "y": 0, "label": "Bank" },
  "blacksmith": { "x": 32, "y": 0, "label": "Blacksmith" },
  "healer": { "x": 48, "y": 0, "label": "Healer" },
  "travel": { "x": 0, "y": 16, "label": "Boat" },
  "postman": { "x": 16, "y": 16, "label": "Postman" },
  "magic": { "x": 48, "y": 16, "label": "Magister" },
  "armor": { "x": 0, "y": 32, "label": "Armorer" },
  "promotion": { "x": 16, "y": 32, "label": "Promotion" },
  "food": { "x": 32, "y": 32, "label": "Food" },
  "furniture": { "x": 48, "y": 32, "label": "Furniture" },
  "jewel": { "x": 0, "y": 48, "label": "Jeweller" },
  "potion": { "x": 16, "y": 48, "label": "Potions" },
  "priest": { "x": 32, "y": 48, "label": "Priest" }
});

export { MinimapMarkers };
