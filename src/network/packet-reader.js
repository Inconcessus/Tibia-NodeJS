import CONST from "#const/constants.json" with { "type": "json" };
import { Outfit } from "../player/outfit.js";
import { Packet } from "./packet.js";
import { Position } from "../core/position.js";

const PacketReader = function(buffer) {

  /*
   * Class PacketReader
   * Wrapper a buffer to make it a binary buffer easily readable (used in networking protocol)
   */

  // Inherits from packet
  Packet.call(this, buffer);

}

PacketReader.prototype = Object.create(Packet.prototype);
PacketReader.constructor = PacketReader;

PacketReader.prototype.readMoveItem = function(player) {

  /*
   * PacketReader.readMoveItem
   * Read a complete move item event from the packet
   */

  // Packet length otherwise ignore
  if(!this.isReadable(18)) {
    return null;
  }

  return new Object({
    "fromWhere": this.readMoveEvent(player),
    "fromIndex": this.readUInt8(),
    "toWhere": this.readMoveEvent(player),
    "toIndex": this.readUInt8(),
    "count": this.readUInt16()
  });

}

PacketReader.prototype.readClientMessage = function() {

  /*
   * PacketReader.readClientMessage
   * Reads a message sent by the client
   */

  // Must have at least three bytes
  if(!this.isReadable(3)) {
    return null;
  }

  return new Object({
    "id": this.readUInt8(),
    "loudness": this.readUInt8(),
    "message": this.readString()
  });

}

PacketReader.prototype.readPrivateMessage = function() {

  /*
   * PacketReader.readPrivateMessage
   * Reads a private message from the packet
   */

  let name = this.readString();
  let message = this.readString();

  return new Object({
    "name": name,
    "message": message
  });

}

PacketReader.prototype.readItemUseWith = function(player) {

  /*
   * PacketReader.readItemUseWith
   * Reads a packet for a use-with event
   */

  // Must have at least 16 bytes
  if(!this.isReadable(16)) {
    return null;
  }

  return new Object({
    "fromWhere": this.readMoveEvent(player),
    "fromIndex": this.readUInt8(),
    "toWhere": this.readMoveEvent(player),
    "toIndex": this.readUInt8()
  });

}

PacketReader.prototype.discard = function() {

  /*
   * PacketReader.discard
   * Discards remaining bytes in the buffer
   */

  return this.seek(this.buffer.length);

}

PacketReader.prototype.isReadable = function(n) {

  /*
   * PacketReader.isReadable
   * Returns whether the packet is still readable
   */

  return (this.index + n) <= this.buffer.length;

}

PacketReader.prototype.seek = function(offset) {

  /*
   * PacketReader.seek
   * Goes to a particular offset in the packet (use with care)
   */

  this.index = offset;

}

PacketReader.prototype.readPositionAndIndex = function(player) {

  /*
   * PacketReader.readPositionAndIndex
   * Reads a position (tile or container) and an index
   */

  // Minimum length of 8
  if(!this.isReadable(8)) {
    return null;
  }

  return new Object({
    "toWhere": this.readMoveEvent(player),
    "toIndex": this.readUInt8()
  });

}

PacketReader.prototype.readMoveEvent = function(player) {

  /*
   * PacketReader.readMoveEvent
   * Read an item movement event (from tile, container, equipment)
   */

  switch(this.readUInt8()) {
    case CONST.SPACE.SLOT:
      this.advance(2);
      return player.containerManager.getContainerFromId(this.readUInt32());
    case CONST.SPACE.TILE:
      return gameServer.world.getTileFromWorldPosition(this.readWorldPosition());
    default:
      this.advance(6);
      return null;
  }

}

PacketReader.prototype.readString = function() {

  /*
   * PacketReader.readString
   * Reads a string from the packet of max length 0xFFFF
   */

  if(!this.isReadable(2)) {
    return null;
  }

  let length = this.readUInt16();
  
  if(!this.isReadable(length)) {
    return null;
  }

  let string = this.buffer.subarray(this.index, this.index + length).toString();
  this.advance(length);

  return string;

}

PacketReader.prototype.readContainer = function() {

  /*
   * PacketReader.readContainer
   * Reads the container identifier from the packet
   */

  if(!this.isReadable(4)) {
    return null;
  }

  return this.readUInt32();

}

PacketReader.prototype.readChannel = function() {

  /*
   * PacketReader.readChannel
   * Reads the channel identifier from the packet
   */

  if(!this.isReadable(1)) {
    return null;
  }

  return this.readUInt8();

}

PacketReader.prototype.readUInt8 = function() {

  /*
   * PacketReader.readUInt8
   * Reads a single byte unsigned integer from the packet
   */

  let result = this.buffer.readUInt8(this.index)
  this.advance(1);

  return result;

}

PacketReader.prototype.readUInt16 = function() {

  /*
   * PacketReader.readUInt16
   * Reads a 2 byte unsigned integer from the packet
   */

  let result = this.buffer.readUInt16LE(this.index);
  this.advance(2);

  return result;

}

PacketReader.prototype.readUInt32 = function() {

  /*
   * PacketReader.readUInt32
   * Reads a 4 byte unsigned integer (usually identifiers) from the packet
   */

  let result = this.buffer.readUInt32LE(this.index);
  this.advance(4);

  return result;

}

PacketReader.prototype.readBoolean = function() {

  /*
   * PacketReader.readBoolean
   * Reads a boolean value 
   */

  return this.readUInt8() === 1;

}

PacketReader.prototype.readOutfit = function() {

  /*
   * PacketReader.readOutfit
   * Reads an outfit from a websocket packet
   */

  // Length of 6
  if(!this.isReadable(6)) {
    return null;
  }

  return new Outfit({
    "id": this.readUInt16(),
    "details": this.readUInt32()
  });

}

PacketReader.prototype.readWorldPosition = function() {

  /*
   * PacketReader.readWorldPosition
   * Reads a world position from the packet
   */

  if(!this.isReadable(6)) {
    return null;
  }

  // Four double bytes
  return new Position(
    this.readUInt16(),
    this.readUInt16(),
    this.readUInt16()
  );

}

export { PacketReader };
