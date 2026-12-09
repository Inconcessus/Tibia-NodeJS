import "./src/core/__proto__.js";

import { SpriteDirectory } from "./src/rendering/sprite-directory.js";
import { ObjectBuffer } from "./src/entities/object-buffer.js";
import { SpriteBuffer } from "./src/rendering/sprite-buffer.js";
import { Canvas } from "./src/rendering/canvas.js";
import { Outfit } from "./src/entities/outfit.js";
import { Position } from "./src/core/position.js";

// The world client caches Tibia.spr and Tibia.dat in this IndexedDB once a player launches the
// world. The character page renders outfits only from that cached copy: it never ships or serves
// the proprietary sprite files itself, so a visitor who never launched the game simply sees nothing
const DATABASE_NAME = "game";
const FILE_STORE = "files";

// Face the viewer, on a two-tile preview canvas large enough for a 64x64 outfit
const DIRECTION_SOUTH = 2;
const PREVIEW_TILES = 2;

// The sprite pipeline reads a global SPRITE_SIZE exactly as the bundled client does
window.SPRITE_SIZE = 32;

const OutfitRenderer = function() {

  /*
   * Class OutfitRenderer
   * Draws a player outfit to a canvas by reusing the client's own cached sprite files
   */

  // The load promise is cached so the cached files are read and parsed at most once per page
  this.loaded = null;
  this.spriteBuffer = null;

}

OutfitRenderer.prototype.render = async function(outfit) {

  /*
   * OutfitRenderer.render
   * Returns a canvas with the outfit drawn to it, or null when it cannot be rendered
   */

  let ready = await this.prepare();

  if(!ready) {
    return null;
  }

  // A malformed look type must never break the page: fall back to showing nothing
  try {
    return this.draw(outfit);
  } catch(exception) {
    return null;
  }

}

OutfitRenderer.prototype.prepare = function() {

  /*
   * OutfitRenderer.prepare
   * Loads and parses the cached sprite files once, resolving whether they are available
   */

  if(this.loaded === null) {
    this.loaded = this.load();
  }

  return this.loaded;

}

OutfitRenderer.prototype.load = async function() {

  /*
   * OutfitRenderer.load
   * Reads the cached files, parses the sprite pipeline, and wires it to the shared global
   */

  let files = await this.readFiles();

  if(files === null) {
    return false;
  }

  let sprites = files.get("Tibia.spr");
  let objects = files.get("Tibia.dat");

  if(sprites === undefined || objects === undefined) {
    return false;
  }

  // Both cached files must share a client version or their sprite identifiers diverge
  if(sprites.version !== objects.version) {
    return false;
  }

  let spriteDirectory = new SpriteDirectory();
  let dataObjects = new ObjectBuffer();
  this.spriteBuffer = new SpriteBuffer(PREVIEW_TILES);

  // The pipeline resolves its sprite and object sources from this global, and ObjectBuffer.load
  // reaches back through it while eagerly building animations, so it must be wired before either
  // file is parsed. This mirrors the live client, which constructs its buffers before loading them
  window.gameClient = {
    "spriteDirectory": spriteDirectory,
    "dataObjects": dataObjects,
    "spriteBuffer": this.spriteBuffer
  };

  // Parsing rejects a truncated or foreign file: treat any such failure as "unavailable"
  try {
    spriteDirectory.load(sprites.filename, sprites.data);
    dataObjects.load(objects.filename, objects.data);
    return true;
  } catch(exception) {
    return false;
  }

}

OutfitRenderer.prototype.readFiles = function() {

  /*
   * OutfitRenderer.readFiles
   * Reads the cached game files from the shared IndexedDB without ever creating its schema
   */

  return new Promise(function(resolve) {

    let request = indexedDB.open(DATABASE_NAME);

    // Opening a missing database fires an upgrade: remember it so the empty database we
    // accidentally created is deleted again rather than left to shadow the real one
    let created = false;

    request.onupgradeneeded = function() {
      created = true;
    }

    request.onerror = function() {
      resolve(null);
    }

    request.onsuccess = function(event) {

      let database = event.target.result;

      // No cached files: the visitor has not launched the world in this browser
      if(created || !database.objectStoreNames.contains(FILE_STORE)) {
        database.close();
        if(created) {
          indexedDB.deleteDatabase(DATABASE_NAME);
        }
        resolve(null);
        return;
      }

      let store = database.transaction(FILE_STORE, "readonly").objectStore(FILE_STORE);
      let all = store.getAll();

      all.onerror = function() {
        database.close();
        resolve(null);
      }

      all.onsuccess = function() {
        let files = new Map(all.result.map(file => [ file.filename, file ]));
        database.close();
        resolve(files);
      }

    }

  });

}

OutfitRenderer.prototype.draw = function(outfit) {

  /*
   * OutfitRenderer.draw
   * Composes the outfit onto a fresh preview canvas and returns its canvas element
   */

  let wearer = new Outfit(outfit);
  let dataObject = wearer.getDataObject();

  // The cached files do not describe this look type
  if(dataObject === null || dataObject === undefined) {
    return null;
  }

  let frameGroup = dataObject.getFrameGroup(0);

  if(frameGroup === null || frameGroup === undefined) {
    return null;
  }

  // A creature outfit faces the viewer; an item disguise has only its single facing
  let facing = DIRECTION_SOUTH;

  if(wearer.isItem()) {
    facing = 0;
  }

  let pattern = new Position(facing, 0, 0);
  let canvas = new Canvas(null, PREVIEW_TILES * SPRITE_SIZE, PREVIEW_TILES * SPRITE_SIZE);

  this.spriteBuffer.clear();

  // The creature is anchored on its bottom-right tile: offset by half its size to center
  // both small (32x32) and large (64x64) outfits on the preview canvas
  let position = new Position(frameGroup.getWidth() / 2, frameGroup.getHeight() / 2);

  canvas.internalDrawCharacter(this.spriteBuffer, wearer, position, frameGroup, 0, pattern);

  return canvas.getCanvas();

}

const outfitRenderer = new OutfitRenderer();

export { outfitRenderer };
