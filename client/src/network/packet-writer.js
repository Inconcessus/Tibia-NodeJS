import { Packet } from "./packet.js";
import { Tile } from "../world/tile.js";
import { Container } from "../entities/container.js";
import { Equipment } from "../entities/equipment.js";
import { TradeBox } from "../entities/trade-box.js";

const PacketWriter = function(opcode, length) {

  /*
   * Class PacketWriter
   * Handler for a buffer to write bytes can be written
   */

  // Inherits from a generic packet
  Packet.call(this);

  // Create a packet of the right size (include the opcode automatically)
  this.buffer = new Uint8Array(1 + length);

  // Write the opcode
  this.writeUInt8(opcode);

}

PacketWriter.prototype = Object.create(Packet.prototype);
PacketWriter.prototype.constructor = PacketWriter;

PacketWriter.prototype.writeTileAndIndex = function({ which, index }) {

  /*
   * PacketWriter.writeTileAndIndex
   * Writes a tile and index on the tile
   */

  this.writeUInt8(CONST.SPACE.TILE);
  this.writePosition(which.getPosition());
  this.writeUInt8(index);

}

PacketWriter.prototype.writeSlotAndIndex = function({ which, index }) {

  /*
   * PacketWriter.writeSlotAndIndex
   * Writes a position and slot index
   */

  this.writeUInt8(CONST.SPACE.SLOT);
  this.writeUInt16(0);
  this.writeUInt32(which.getContainerId());
  this.writeUInt8(index);

}

PacketWriter.prototype.writePositionAndIndex = function(object) {

  /*
   * PacketWriter.writePositionAndIndex
   * Writes a position and index for either slot or tile
   */
  
  // Difference writing position or container: unpacked on the server side
  if(object.which instanceof Tile) {
    return this.writeTileAndIndex(object);
  } else if(object.which instanceof Container) {
    return this.writeSlotAndIndex(object);
  } else if(object.which instanceof Equipment) {
    return this.writeSlotAndIndex(object);
  } else if(object.which instanceof TradeBox) {
    return this.writeSlotAndIndex(object);
  }

  return null;

}

PacketWriter.prototype.getBuffer = function() {

  /*
   * PacketWriter.getBuffer
   * Returns the buffer that has been written
   */

  // Completely full
  if(this.index === this.buffer.length) {
    return this.buffer;
  }
  
  // Only return the written part
  return this.buffer.subarray(0, this.index);

}

PacketWriter.prototype.encodeString = function(string) {

  /*
   * PacketWriter.encodeString
   * Encodes the string to UTF-8 and creates a buffer from it
   */

  const MAX_BYTES = 1024;

  let encoder = new TextEncoder();
  let bytes = encoder.encode(string);

  if(bytes.length > MAX_BYTES) {
    bytes = bytes.slice(0, MAX_BYTES);
  }

  return bytes;

}

PacketWriter.prototype.writeBuffer = function(buffer) {
    
  /*
   * PacketWriter.writeBuffer
   * Writes a string of variable length to the packet
   */

  // Write the length of the string and the bytes
  this.writeUInt16(buffer.length);
  this.set(buffer);

}

PacketWriter.prototype.set = function(buffer) {

  /*
   * PacketWriter.set
   * Writes a full buffer to the internal buffer and advanced the packet index
   */

  this.buffer.set(buffer, this.index);
  this.skip(buffer.length)

} 

PacketWriter.prototype.writeUInt8 = function(value) {

  /*
   * PacketWriter.writeUInt8
   * Writes an unsigned 1 byte integer to the packet
   */

  this.buffer[this.index++] = value;

}

PacketWriter.prototype.writeUInt16 = function(value) {

  /*
   * PacketWriter.writeUInt16
   * Writes an unsigned 2 byte integer to the packet
   */

  // LE
  this.buffer[this.index++] = value;
  this.buffer[this.index++] = value >> 8;

}

PacketWriter.prototype.writeUInt32 = function(value) {

  /*
   * PacketWriter.writeUInt32
   * Writes an unsigned 4 byte integer to the packet
   */

  // LE
  this.buffer[this.index++] = value;
  this.buffer[this.index++] = value >> 8;
  this.buffer[this.index++] = value >> 16;
  this.buffer[this.index++] = value >> 24;

}

PacketWriter.prototype.writeBoolean = function(value) {
  
  /*
   * PacketWriter.writeBoolean
   * Writes a boolean as an uint8 (1 = true, 0 = false)
   */

  this.writeUInt8(value ? 1 : 0);

} 

PacketWriter.prototype.writePosition = function(position) {

  /*
   * PacketWriter.writePosition
   * Writes a position to a buffer
   */

  this.writeUInt16(position.x);
  this.writeUInt16(position.y);
  this.writeUInt16(position.z);

}

export { PacketWriter };
