import { PacketReader } from "../network/packet-reader.js";
import { Position } from "../core/position.js";
import { OTBM_HEADERS } from "./otbm-headers.js";
import { Splash } from "../items/fluid-splash.js";
import { FluidContainer } from "../items/fluid-container.js";

const OTBMPacketReader = function(buffer) {

  /*
   * Class OTBMPacketReader
   * Wrapper for a readable OTBM node packet
   */

  // Inherits from PacketReader but adds some functions
  PacketReader.call(this, buffer)

}

OTBMPacketReader.prototype = Object.create(PacketReader.prototype);
OTBMPacketReader.constructor = OTBMPacketReader;

OTBMPacketReader.prototype.escapeString = function(buffer) {

  /*
   * OTBMPacketReader.escapeString
   * Removes the escape character 0xFD from the buffer before parsing
   */

  let iEsc = 0;
  let index;

  while(true) {
    
    // Find the next escape character
    index = buffer.subarray(iEsc++).indexOf(OTBM_HEADERS.OTBM_NODE_ESC);
     
    // No more: stop iteration
    if(index === -1) {
      return buffer;
    }

    iEsc = iEsc + index;

    // Remove the character from the buffer
    buffer = Buffer.concat([
      buffer.subarray(0, iEsc),
      buffer.subarray(iEsc + 1)
    ]);

  }

}

OTBMPacketReader.prototype.readOTBMHeader = function() {

  /*
   * OTBMPacketReader.readOTBMHeader
   * Reads the properties of the OTBM header node
   */

  return new Object({
    "version": this.internalReadUInt32(),
    "mapWidth": this.internalReadUInt16(),
    "mapHeight": this.internalReadUInt16(),
    "itemsMajorVersion": this.internalReadUInt32(),
    "itemsMinorVersion": this.internalReadUInt32()
  });

}

OTBMPacketReader.prototype.readPositionInvertedZ = function() {
    
  /*
   * OTBMPacketReader.readPositionInvertedZ
   * Reads an OTBM position with the z-coordinate inverted
   */ 
    
  // We use inverted Z so teleport destinations need this inverted too
  return new Position( 
    this.internalReadUInt16(),
    this.internalReadUInt16(),
    15 - this.internalReadUInt8()
  );
      
} 

OTBMPacketReader.prototype.readPosition = function() {

  /*
   * OTBMPacketReader.readPosition
   * Reads an OTBM position
   */

  return new Position( 
    this.internalReadUInt16(),
    this.internalReadUInt16(),
    this.internalReadUInt8()
  );

}

OTBMPacketReader.prototype.readOTBMTown = function() {

  /*
   * OTBMPacketReader.readOTBMTown
   * Reads the properties of an OTBM town node
   */

  return new Object({
    "id": this.internalReadUInt32(),
    "name": this.internalReadString16(),
    "position": this.readPositionInvertedZ()
  });

}

OTBMPacketReader.prototype.readOTBMWaypoint = function() {

  /*
   * OTBMPacketReader.readOTBMWaypoint
   * Reads the properties of an OTBM Waypoint node
   */

  return new Object({
    "name": this.internalReadString16(),
    "position": this.readPosition()
  });

}

OTBMPacketReader.prototype.internalReadUInt32 = function() {

  /*
   * OTBMPacketReader.internalReadUInt32
   * Reads an escaped 32 bit unsigned integer
   */

  return this.internalReadUInt16() + (this.internalReadUInt16() << 16);

}

OTBMPacketReader.prototype.internalReadUInt16 = function() {

  /*
   * OTBMPacketReader.internalReadUInt16
   * Reads an escaped 16 bit unsigned integer
   */

  return this.internalReadUInt8() + (this.internalReadUInt8() << 8);

}

OTBMPacketReader.prototype.internalReadUInt8 = function() {

  /*
   * OTBMPacketReader.internalReadUInt8
   * Reads an escaped 8 bit unsigned integer: this uses a modified version of packet reader to skip escape characters
   */

  let value = this.readUInt8();

  // Not escaped: return this value
  if(value !== OTBM_HEADERS.OTBM_NODE_ESC) {
    return value;
  }

  // It was escaped; return the intended value
  return this.readUInt8();

}

OTBMPacketReader.prototype.readOTBMHouseTile = function() {

  /*
   * OTBMPacketReader.readOTBMHouseTile
   * The position and identifier of the house tile
   */

  return new Object({
    "x": this.internalReadUInt8(),
    "y": this.internalReadUInt8(),
    "id": this.internalReadUInt32(),
    "attributes": this.readAttributes()
  });

}

OTBMPacketReader.prototype.readOTBMItem = function() {

  /*
   * OTBMPacketReader.readOTBMItem
   * Reads the properties of an OTBM item
   */

  // Shortcut for > OTBM_1 versions
  if(gameServer.database.worldParser.version === OTBM_HEADERS.MAP_OTBM_1) {
    return this.readOTBMItemOld();
  }

  return new Object({
    "id": this.internalReadUInt16(),
    "attributes": this.readAttributes()
  });

}

OTBMPacketReader.prototype.readOTBMItemOld = function() {

  /*
   * OTBMPacketReader.readOTBMItemOld
   * Reads old versions of the OTBM format
   */

  // For older versions we need to apply a fix for the count
  let id = this.internalReadUInt16();
  let thing = gameServer.database.createClass(id);
  let countAttribute = Buffer.from([ OTBM_HEADERS.OTBM_ATTR_COUNT ]);

  // Insert the property count before the value
  if(thing.isStackable() || (thing instanceof Splash) || thing instanceof FluidContainer) {
    this.buffer = Buffer.concat([
      this.buffer.slice(0, 3),
      countAttribute,
      this.buffer.slice(3)
    ]);
  }

  // Item identifier and a list of attributes
  return new Object({
    "id": id,
    "attributes": this.readAttributes()
  });

}

OTBMPacketReader.prototype.readOTBMTileArea = function() {

  /*
   * OTBMPacketReader.readOTBMTileArea
   * Reads the properties of an OTBM tile area
   */

  // Is just a position, x, y, z
  return new Object({
    "position": this.readPosition()
  });

}

OTBMPacketReader.prototype.readOTBMData = function() {

  /*
   * OTBMPacketReader.readOTBMData
   * Read the properties of the OTBM metadata
   */

  return new Object({
    "attributes": this.readAttributes()
  });

}

OTBMPacketReader.prototype.readOTBMTile = function() {

  /*
   * OTBMPacketReader.readOTBMTile
   * Read the properties of an OTBM tile
   */

  // Has predefined x, y and random attributes
  return new Object({
    "x": this.internalReadUInt8(),
    "y": this.internalReadUInt8(),
    "attributes": this.readAttributes()
  });

}

OTBMPacketReader.prototype.internalReadString16 = function() {

  /*
   * OTBMPacketReader.internalReadString16
   * Reads and escaped a string of max length 2^15
   */

  let length = this.internalReadUInt16();
  let slice = this.buffer.subarray(this.index, this.index + length);

  // Make sure to remove escaped characters from the string
  let string = this.escapeString(slice).toString();
  this.index = this.index + length;

  return string;

}

OTBMPacketReader.prototype.readAttributes = function() {

  /*
   * OTBMPacketReader.readAttributes
   * Parses the attributes of a node
   */

  // Collect additional attributes
  let attributes = new Map();

  // Read buffer from beginning
  while(this.isReadable(1)) {
    this.setAttribute(attributes, this.internalReadUInt8());
  }

  return attributes;

}

OTBMPacketReader.prototype.setAttribute = function(attributes, type) {

  /*
   * OTBMPacketReader.setAttribute
   * Reads a single attribute of the given type and sets it on the attribute map
   */

  // Read the leading byte
  switch(type) {

    // The attributes
    case OTBM_HEADERS.OTBM_ATTR_HOUSEDOORID:
    case OTBM_HEADERS.OTBM_ATTR_COUNT:
      return attributes.set(type, this.internalReadUInt8());
    case OTBM_HEADERS.OTBM_ATTR_DEPOT_ID:
    case OTBM_HEADERS.OTBM_ATTR_RUNE_CHARGES:
    case OTBM_HEADERS.OTBM_ATTR_ITEM:
    case OTBM_HEADERS.OTBM_ATTR_ACTION_ID:
    case OTBM_HEADERS.OTBM_ATTR_UNIQUE_ID:
    case OTBM_HEADERS.OTBM_ATTR_CHARGES:
      return attributes.set(type, this.internalReadUInt16());
    case OTBM_HEADERS.OTBM_ATTR_TILE_FLAGS:
      return attributes.set(type, this.internalReadUInt32());
    case OTBM_HEADERS.OTBM_ATTR_TEXT:
    case OTBM_HEADERS.OTBM_ATTR_EXT_SPAWN_FILE:
    case OTBM_HEADERS.OTBM_ATTR_EXT_HOUSE_FILE:
    case OTBM_HEADERS.OTBM_ATTR_DESCRIPTION:
    case OTBM_HEADERS.OTBM_ATTR_DESC:
      return attributes.set(type, this.internalReadString16());
    case OTBM_HEADERS.OTBM_ATTR_TELE_DEST:
      return attributes.set(type, this.readPositionInvertedZ());
  }

}

export { OTBMPacketReader };
