import CONFIG from "#config" with { "type": "json" };

import { OTBM_HEADERS } from "./otbm-headers.js";
import { OTBMNode } from "./otbm-node.js";
import { Position } from "../core/position.js";
import { World } from "./world.js";
import { Tile } from "./tile.js";
import { HouseTile } from "../systems/house-tile.js";

import fs from "node:fs";
import path from "node:path";

const WorldParser = function() {

  /*
   * Class WorldParser 
   * Parser for OTBM files that emits all tile/item nodes
   */

}

WorldParser.prototype.getItemVersion = function(version) {

  /*
   * WorldParser.getItemVersion
   * Maps the server version to the major and minor item version
   */

  // Implement other versions here mapping version string -> minor, major item version
  switch(version) {
    case "740":
    case "750":
      return [ 1, 1 ];
    case "755":
      return [ 1, 2 ];
    case "760":
    case "770":
      return [ 1, 3 ];
    case "780":
      return [ 1, 4 ];
    case "790":
      return [ 1, 5 ];
    case "792":
      return [ 1, 6 ];
    case "1098":
      return [ 3, 57 ];
    case "10100":
      return [ 3, 58 ];
  }

  return [ 0, 0 ];

}

WorldParser.prototype.load = function(filename) {

  /*
   * WorldParser.load
   * Loads the OTBM file and sets it to the game world
   */

  let start = performance.now();
  let filepath = path.join("data", CONFIG.SERVER.CLIENT_VERSION, "world", filename); 

  console.log(`Reading OTBM file ${filepath}.`);

  // Read the OTBM file
  this.read(filepath);

  // Set the required references in the world lattice (chunks)
  gameServer.world.lattice.setReferences();

  // Load the house items
  gameServer.world.houseSystem.loadItems();

  console.log(`Completed loading world in ${Math.round(performance.now() - start)} miliseconds`);

}

WorldParser.prototype.read = function(file) {

  /*
   * WorldParser.read
   * Reads an OTBM file
   */

  // Sync reading the OTBM from disk
  let data = fs.readFileSync(file);

  // Confirm OTBM format by reading magic bytes (NULL or "OTBM")
  let identifier = data.readUInt32LE(0);
  if(identifier !== 0x00000000 && identifier !== Buffer.from("OTBM").readUInt32LE()) {
    throw("Unknown OTBM format: unexpected magic bytes.");
  }

  this.version = data.readUInt32LE(6);

  // Determine the minor and major item versions
  [ this.majorVersion, this.minorVersion ] = this.getItemVersion(CONFIG.SERVER.CLIENT_VERSION);

  // Begin recursive reading of the OTBM tree
  this.readNode(null, data.subarray(4));

}

WorldParser.prototype.parseOTBMItem = function(item) {

  /*
   * WorldParser.parseOTBMItem
   * Parses a RME item definition that is present on the map
   */

  // Create a thing with an identifier
  let thing = gameServer.database.createThing(item.properties.id);

  // Attach the map attributes
  item.properties.attributes.forEach(function(value, attribute) {

    switch(attribute) {
      case OTBM_HEADERS.OTBM_ATTR_TEXT: return thing.setContent(value);
      case OTBM_HEADERS.OTBM_ATTR_TELE_DEST: return thing.setDestination(value);
      case OTBM_HEADERS.OTBM_ATTR_COUNT: return thing.setSubtype(value);
      case OTBM_HEADERS.OTBM_ATTR_ACTION_ID: return thing.setActionId(value);
      case OTBM_HEADERS.OTBM_ATTR_UNIQUE_ID: return thing.setUniqueId(value);
    }

  });

  return thing;

}

WorldParser.prototype.emitNode = function(node) {

  /*
   * WorldParser.emitNode
   * Called for every node that is emitted from OTBM format
   */

  // Map to the proper handler
  switch(node.type) {
    case OTBM_HEADERS.OTBM_MAP_HEADER: return this.createOTBMWorldNode(node);  
    case OTBM_HEADERS.OTBM_MAP_DATA: return this.handleMapDataNode(node);
    case OTBM_HEADERS.OTBM_TILE: return this.createOTBMTileNode(node, Tile);
    case OTBM_HEADERS.OTBM_HOUSETILE: return this.createOTBMTileNode(node, HouseTile);
    case OTBM_HEADERS.OTBM_ITEM: return this.createOTBMItemNode(node);
    default: return
  }

}

WorldParser.prototype.handleMapDataNode = function(node) {

  /*
   * WorldParser.handleMapDataNode
   * Returns nothing and logs to console
   */

  console.log(`Map description: ${node.properties.attributes.get(OTBM_HEADERS.OTBM_ATTR_DESCRIPTION)}`);

}

WorldParser.prototype.createOTBMWorldNode = function(node) {

  /*
   * WorldParser.createOTBMWorldNode
   * Creates the wrapper for the game world
   */

  // Confirm version
  if(this.majorVersion !== node.properties.itemsMajorVersion || this.minorVersion !== node.properties.itemsMinorVersion) {
    console.warn(`Item minor or major version (${this.minorVersion}, ${this.majorVersion}) does not match the server version (${CONFIG.SERVER.CLIENT_VERSION}).`);
  }

  // Determine the required world size based on chunks
  let width = CONFIG.WORLD.CHUNK.WIDTH * Math.ceil(node.properties.mapWidth / CONFIG.WORLD.CHUNK.WIDTH);
  let height = CONFIG.WORLD.CHUNK.HEIGHT * Math.ceil(node.properties.mapHeight / CONFIG.WORLD.CHUNK.HEIGHT);

  // Depth is fixed at 2 * depth (above and below ground)
  let worldSize = new Position(width, height, 2 * CONFIG.WORLD.CHUNK.DEPTH);

  // Create the empty world
  gameServer.world = new World(worldSize);

}

WorldParser.prototype.createOTBMItemNode = function(node) {

  /*
   * WorldParser.createOTBMItemNode
   * Creates an item node in the game world
   */

  let tile = gameServer.world.lattice.getTileFromWorldPosition(node.getPosition());

  // Somehow tiles with an action identifier become items
  if(tile.id === 0 && (node.hasAttribute(OTBM_HEADERS.OTBM_ATTR_ACTION_ID) || node.hasAttribute(OTBM_HEADERS.OTBM_ATTR_UNIQUE_ID))) {

    tile.id = node.properties.id;

    // Copy properties
    if(node.hasAttribute(OTBM_HEADERS.OTBM_ATTR_ACTION_ID)) {
      tile.setActionId(node.getAttribute(OTBM_HEADERS.OTBM_ATTR_ACTION_ID));
    }

    if(node.hasAttribute(OTBM_HEADERS.OTBM_ATTR_UNIQUE_ID)) {
      tile.setUniqueId(node.getAttribute(OTBM_HEADERS.OTBM_ATTR_UNIQUE_ID));
    }

    return;

  }

  // Create the thing
  let item = this.parseOTBMItem(node);

  // Simple: add
  if(node.parentNode.type !== OTBM_HEADERS.OTBM_ITEM) {
    return tile.internalAddThing(item);
  }

  // If this node is a child of a parent container we need to find the right container to add it
  let container = tile.peekIndex();
  let current = node.parentNode;

  // Go down the chain to find the container
  while(current.parentNode.type === OTBM_HEADERS.OTBM_ITEM) {
    container = container.peekIndex(container.getNumberItems() - 1);
    current = current.parentNode;
  }

  // Add the item to the container
  container.internalPushThing(item);

}

WorldParser.prototype.createOTBMTileNode = function(node, Class) {

  /*
   * WorldParser.createOTBMTileNode
   * Creates a tile node in the game world
   */

  let worldPosition = node.getPosition();

  // If chunk exists
  let chunk = gameServer.world.lattice.getChunkFromWorldPosition(worldPosition);

  // Create a new one
  if(chunk === null) {
    chunk = gameServer.world.lattice.createChunk(worldPosition);
  }

  // Create the tile
  let tile = chunk.createTile(worldPosition, node.properties.attributes.get(OTBM_HEADERS.OTBM_ATTR_ITEM) || 0, Class);

  // Add tilezone flags
  if(node.properties.attributes.has(OTBM_HEADERS.OTBM_ATTR_TILE_FLAGS)) {
    tile.setZoneFlags(node.properties.attributes.get(OTBM_HEADERS.OTBM_ATTR_TILE_FLAGS));
  }

  // Add the tile to the house
  if(Class === HouseTile) {

    let house = gameServer.world.houseSystem.getHouse(node.properties.id);

    if(house === null) {
      return;
    }

    house.addTile(tile);

  }

}

WorldParser.prototype.readNode = function(parentNode, data) {

  /*
   * WorldParser.readNode
   * Reads a single OTBM node from the data array
   */

  let i = 1;
  let currentNode = null;

  // Start reading the array
  while(i < data.length) {

    // Current byte
    let cByte = data.readUInt8(i);

    // Data belonging to this particular node, between 0xFE and (OxFE || 0xFF)
    if(currentNode === null && (cByte === OTBM_HEADERS.OTBM_NODE_INIT || cByte === OTBM_HEADERS.OTBM_NODE_TERM)) {
      currentNode = new OTBMNode(parentNode, data.subarray(1, i)); 
      this.emitNode(currentNode);
    }

    switch(cByte) {
      case OTBM_HEADERS.OTBM_NODE_TERM: // Terminate
        return i;
      case OTBM_HEADERS.OTBM_NODE_ESC: // Escape
        i++
        break;
      case OTBM_HEADERS.OTBM_NODE_INIT: // Recurse
        i = i + this.readNode(currentNode, data.subarray(i));
        break;
    }

    i++;

  }

}

export { WorldParser };
