import { Packet } from "./packet.js";

const PacketWriter = function(opcode, length) {
    
  /*
   * Class PacketWriter
   * Wrapper for a packet buffer to write packets to the clients
   */ 
  
  // Inherits from packet with default 64 bytes
  Packet.call(this, Buffer.alloc(64));
  
  // Immediately write the opcode
  this.writeUInt8(opcode);

}

PacketWriter.prototype = Object.create(Packet.prototype);
PacketWriter.prototype.constructor = PacketWriter;

PacketWriter.prototype.writeCreatureState = function(creature) {

  /*
   * PacketWriter.writeCreatureState
   * Write the state of a particular creature
   */

  // Public creature info
  this.writeUInt32(creature.getId());
  this.writeUInt8(creature.getType());
  this.writePosition(creature.getPosition());
  this.writeString(creature.getName());
  this.writeString(creature.getArticle());
  this.writeUInt8(creature.getDirection());
  this.writeOutfit(creature.getOutfit());
  this.writeUInt32(creature.getHealth());
  this.writeUInt32(creature.getHealthMax());
  this.writeUInt32(creature.getLight());
  this.writeConditions(creature.conditionHandler.getConditions());
  this.writeBoolean(creature.getShowName());

}

PacketWriter.prototype.allocateMemory = function(bytes) {

  /*
   * PacketWriter.allocateMemory
   * Ensures there is enough capacity in the buffer by doubling it
   */

  // Calculate the required
  let required = this.getIndex() + bytes;
  let current = this.getLength();

  // No reallocation is required
  if(required <= current) {
    return;
  }

  // Keep doubling packet size until new length
  while(current < required) {
    current = 2 * current;
  }

  this.reallocate(current);

}

PacketWriter.prototype.reallocate = function(length) {

  /*
   * PacketWriter.reallocate
   * Realocates the buffer to a new size
   */

  // Allocate the new buffer
  let newBuffer = Buffer.alloc(length);

  this.buffer.copy(newBuffer, 0, 0, this.index);

  // Overwrite
  this.buffer = newBuffer;

}

PacketWriter.prototype.writeConditions = function(conditions) {

  /*
   * PacketWriter.writeConditions
   * Write all the conditions that affect the player
   */

  // Prepend length
  this.writeUInt8(conditions.length);
  for(let condition of conditions) {
    this.writeUInt8(condition.getId());
  }

}

PacketWriter.prototype.writeItems = function(items) {

  /*
   * PacketWriter.writeItems
   * Writes multiple items to the packet by appending the length
   */

  this.writeUInt8(items.length);
  for(let item of items) {
    this.writeItem(item);
  }

}

PacketWriter.prototype.writeItem = function(item) {
  
  /*
   * PacketWriter.writeItem
   * Writes packet that defines an item (id and count)
   */
  
  // If there is no item write four zero bytes
  if(item === null) {
    return this.writeNull(4);
  }

  this.writeClientId(item.getId());

  // A count, the remaining charges or the number of a key: the item decides what it carries here
  this.writeUInt16(item.getPacketCount());
  
} 

PacketWriter.prototype.writeLayer = function(layer) {

  /*  
   * PacketWriter.writeLayer
   * Writes a single chunk layer
   */

  if(layer === null) {
    return this.writeUInt8(0);
  }

  let tiles = layer.getTiles();

  // Write the number of tiles
  this.writeUInt8(tiles.length);

  for(let tile of tiles) {
    this.writeTile(tile);
  }

}

PacketWriter.prototype.writeTile = function(tile) {
        
  /*  
   * PacketWriter.writeTile
   * Serializes a single tile with its client side identifier
   */
    
  // The tile nullptr is identified by id 0
  if(tile === null) {
    return this.writeNull(4);
  }
        
  // Write the client identifier and flags
  this.writeClientId(tile.getId());
  this.writeUInt8(tile.getZoneFlags());

  // Write latest 8 items on the stack
  this.writeItems(tile.getItems().slice(-8));

}

PacketWriter.prototype.writePosition = function(position) {

  /*
   * PacketWriter.writePosition
   * Writes x, y, z position to the packet
   */

  this.writeUInt16(position.x);
  this.writeUInt16(position.y);
  this.writeUInt16(position.z);
  
}

PacketWriter.prototype.writeClientId = function(id) {

  /*
   * PacketWriter.writeClientId
   * Writes the client ID by converting server ID to client ID
   */
  
  if(id === 0) {
    return this.writeUInt16(0);
  }

  this.writeUInt16(gameServer.database.getClientId(id));
  
} 

PacketWriter.prototype.writeUInt8 = function(value) {
  
  /*
   * PacketWriter.writeUInt8
   * Writes an unsigned byte to the packet
   */
    
  this.allocateMemory(1);
  this.buffer.writeUInt8(value.clamp(0, 0xFF), this.index);
  this.advance(1);

} 

PacketWriter.prototype.writeUInt16 = function(value) {

  /*
   * PacketWriter.writeUInt16
   * Writes two unsigned bytes to the packet
   */

  this.allocateMemory(2);
  this.buffer.writeUInt16LE(value.clamp(0, 0xFFFF), this.index);
  this.advance(2);

}

PacketWriter.prototype.writeUInt32 = function(value) {

  /*
   * PacketWriter.writeUInt32
   * Writes four unsigned bytes to the packet
   */

  this.allocateMemory(4);
  this.buffer.writeUInt32LE(value.clamp(0, 0xFFFFFFFF), this.index);
  this.advance(4);

}

PacketWriter.prototype.writeUInt64 = function(value) {

  /*
   * PacketWriter.writeUInt64
   * Writes eight unsigned bytes to the packet
   */

  this.allocateMemory(8);
  this.buffer.writeBigUInt64LE(BigInt(value.clamp(0, Number.MAX_SAFE_INTEGER)), this.index);
  this.advance(8);

}

PacketWriter.prototype.writeNull = function(amount) {

  /*
   * PacketWriter.writeNull
   * Writes a number of null values to the buffer
   */

  // Impossible
  this.allocateMemory(amount);
  this.buffer.fill(0, this.index, this.index + amount);
  this.advance(amount);

}

PacketWriter.prototype.encodeString = function(message) {

  /*
   * PacketWriter.encodeString
   * Encodes a string to UTF-8 and returns the buffer and length
   */

  if(message === null) {
    return new Uint8Array();
  }

  return message.encode();

}

PacketWriter.prototype.writeString = function(string) {

  /*
   * PacketWriter.writeString
   * Writes a string (max length uint16) to the packet
   */

  this.writeBuffer(this.encodeString(string));

}

PacketWriter.prototype.writeBuffer = function(buffer) {

  /*
   * PacketWriter.writeBuffer
   * Writes a message to the packet
   */

  if(buffer.length >= 0xFFFF) {
    buffer = buffer.subarray(0, 0xFFFF);
  }

  this.allocateMemory(2 + buffer.length);

  // Write the message size
  this.writeUInt16(buffer.length);
  this.set(buffer);

}

PacketWriter.prototype.set = function(buffer) {

  /*
   * PacketWriter.set
   * Inserts a buffer or uint8array into the packet writer
   */

  this.allocateMemory(buffer.length);
  this.buffer.set(buffer, this.index);
  this.advance(buffer.length);

}

PacketWriter.prototype.writeBoolean = function(value) {

  /*
   * PacketWriter.writeBoolean
   * Writes a boolean value to the packet
   */

  this.allocateMemory(1);
  this.writeUInt8(value ? 1 : 0);
  
}

PacketWriter.prototype.writeOutfit = function(outfit) {

  /*
   * PacketWriter.writeOutfit
   * Writes a packet that contains the outfit information (11)
   */

  this.writeUInt16(outfit.getId());
  this.writeUInt32(outfit.getDetails());

}

export { PacketWriter };
