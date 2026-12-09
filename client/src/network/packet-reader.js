import { Packet } from "./packet.js";
import { Position } from "../core/position.js";
import { Chunk } from "../world/chunk.js";
import { Thing } from "../entities/thing.js";
import { Item } from "../entities/item.js";
import { FluidThing } from "../entities/fluid-container.js";
import { Outfit } from "../entities/outfit.js";

const PacketReader = function(buffer) {

  /*
   * Class PacketReader
   * Container for a packet (writeable or readable)
   */

  Packet.call(this);

  // Set the buffer
  this.buffer = new Uint8Array(buffer);

}

PacketReader.prototype = Object.create(Packet.prototype);
PacketReader.prototype.constructor = PacketReader;

PacketReader.prototype.readCombatEvent = function() {

  /*
   * PacketReader.readCombatEvent
   * Reads actor, controller, target, the final value, and whether it is a heal
   */

  return new Object({
    "source": this.readUInt32(),
    "controller": this.readUInt32(),
    "target": this.readUInt32(),
    "value": this.readUInt32(),
    "heal": this.readBoolean()
  });

}

PacketReader.prototype.readAcceptTrade = function() {

  /*
   * PacketReader.readAcceptTrade
   * Reads the container identifier and whether the trade was accepted
   */

  return new Object({
    "cid": this.readUInt8(),
    "accepted": this.readBoolean()
  });

}

PacketReader.prototype.readTrade = function() {

  /*
   * PacketReader.readTrade
   * Reads the items of the offer and the counter offer
   */

  return new Object({
    "offer": this.readItems(),
    "counterOffer": this.readItems()
  });

}

PacketReader.prototype.readPlayerStatus = function() {

  /*
   * PacketReader.readPlayerStatus
   * Reads the name and online status of a character
   */

  return new Object({
    "name": this.readString(),
    "online": this.readBoolean()
  });

}

PacketReader.prototype.slice = function(start, end) {

  /*
   * PacketReader.slice
   * Returns the slice of a packetreader class as a new packetreader class
   */

  return new PacketReader(this.buffer.subarray(start, end));

}

PacketReader.prototype.readProperty = function() {

  /*
   * PacketReader.readProperty
   * Reads a creature identifier with the property that changed and its value
   */

  return new Object({
    "guid": this.readUInt32(),
    "property": this.readUInt8(),
    "value": this.readUInt32()
  });

}

PacketReader.prototype.readServerMessage = function() {

  /*
   * PacketReader.readServerMessage
   * Reads a server message with the color to render it in
   */

  return new Object({
    "message": this.readString(),
    "color": this.readUInt8()
  });

}

PacketReader.prototype.readConditionPacket = function() {

  /*
   * PacketReader.readConditionPacket
   * Reads a packet that contains a condition toggle
   */

  return new Object({
    "cid": this.readUInt32(),
    "conditions": this.readConditions()
  });

}

PacketReader.prototype.readReadable = function() {

  /*
   * PacketReader.readReadable
   * Reads a readable thing
   */

  return new Object({
    "writeable": this.readBoolean(),
    "content": this.readString(),
    "name": this.readString(),
    "writtenAt": this.readString(),
    "writtenBy": this.readString(), 
    "maxLength": this.readUInt16()
  });

}

PacketReader.prototype.readDefaultMessage = function() {

  /*
   * PacketReader.readDefaultMessage
   * Reads a message in the default channel
   */

  return new Object({
    "id": this.readUInt32(),
    "type": this.readUInt8(),
    "message": this.readString(),
    "color": this.readUInt8()
  });

}

PacketReader.prototype.readCreatureMessage = function() {

  /*
   * PacketReader.readCreatureMessage
   * Reads a spoken message with the loudness, name and position needed to render it
   */

  return new Object({
    "id": this.readUInt32(),
    "type": this.readUInt8(),
    "loudness": this.readUInt8(),
    "name": this.readString(),
    "position": this.readPosition(),
    "message": this.readString(),
    "color": this.readUInt8()
  });

}

PacketReader.prototype.readFriend = function() {

  /*
   * PacketReader.readFriend
   * Reads friend name and online status from server message
   */

  // Name and current online status
  return new Object({
    "name": this.readString(),
    "online": this.readBoolean()
  });

}

PacketReader.prototype.readAnimationLength = function() {

  /*
   * PacketReader.readAnimationLength
   * Read the minimum and maximum length of an animation (1098 client versions)
   */

  return new Object({
    "min": this.readUInt32(),
    "max": this.readUInt32()
  });

}

PacketReader.prototype.readLight = function() {

  /*
   * PacketReader.readLight
   * Reads the light properties of a data object
   */

  return new Object({
    "level": this.readUInt16(),
    "color": this.readUInt16()
  });

}

PacketReader.prototype.readSkill = function() {

  /*
   * PacketReader.readSkill
   * Reads a single-skill update: the skill type with its level and progress percentage
   */

  return new Object({
    "type": this.readUInt8(),
    "value": this.readUInt32(),
    "percentage": this.readUInt8()
  });

}

PacketReader.prototype.readExperience = function() {

  /*
   * PacketReader.readExperience
   * Reads an experience gain: the amount gained, the new total, and the granting creature's name
   */

  return new Object({
    "experience": this.readUInt32(),
    "total": this.readUInt64(),
    "name": this.readString()
  });

}

PacketReader.prototype.readOpenChannel = function() {

  /*
   * PacketReader.readOpenChannel
   * Reads an open channel packet
   */

  return new Object({
    "id": this.readUInt32(),
    "name": this.readString()
  });

}

PacketReader.prototype.readInt8 = function() {

  /*
   * PacketReader.readInt8
   * Reads a signed 8-bit integer from the packet
   */

  let value = this.buffer[this.index];
  this.index += 1;

  // Some bithacking
  return value << 24 >> 24;

}

PacketReader.prototype.readContainerPacket = function() {

  /*
   * PacketReader.readContainerPacket
   * Data when a new container is opened
   */

  // Read new container with properties
  return new Object({
    "cid": this.readUInt32(),
    "id": this.readUInt16(),
    "title": this.readString(),
    "size": this.readUInt8(),
    "nested": this.readBoolean(),
    "items": this.readItems(),
    "weight": this.readUInt32()
  });

}

PacketReader.prototype.readContainerWeightPacket = function() {

  /*
   * PacketReader.readContainerWeightPacket
   * Data when only the weight of an already opened container changes
   */

  return new Object({
    "cid": this.readUInt32(),
    "weight": this.readUInt32()
  });

}

PacketReader.prototype.readUInt8 = function() {

  /*
   * PacketReader.readUInt8
   * Reads an unsigned 8-bit integer from the packet
   */

  // UInt8array so just read the value
  return this.buffer[this.index++];

}

PacketReader.prototype.readPosition = function() {

  /*
   * PacketReader.readPosition
   * Reads a position from the packet
   */

  return new Position(
    this.readUInt16(),
    this.readUInt16(),
    this.readUInt16()
  );

}

PacketReader.prototype.readCreatureTeleport = function() {

  /*
   * PacketReader.readCreatureTeleport
   * Reads a creature teleport event to a new position
   */

  return new Object({
    "id": this.readUInt32(),
    "position": this.readPosition(),
    "duration": this.readUInt16()
  });

}

PacketReader.prototype.readEntityMove = function() {

  /*
   * PacketReader.readEntityMove
   * Reads an entity move event towards a position with a particular speed
   */

  return new Object({
    "id": this.readUInt32(),
    "position": this.readPosition(),
    "speed": this.readUInt16()
  });

}

PacketReader.prototype.readChunkTiles = function() {

  /*
   * PacketReader.readChunkTiles
   * Reads all tile identifiers from the passed chunk
   */

  let tiles = new Array();

  for(let i = 0; i < 8; i++) {

    let ntiles = this.readUInt8();

    // Read the number of tiles in a chunk
    for(let j = 0; j < Chunk.prototype.getNumberTilesLayer(); j++) {

      if(ntiles === 0) {
        tiles.push(new Object({
          "id": 0,
          "flags": 0,
          "items": new Array()
        }));
      } else {
        tiles.push(new Object({
          "id": this.readUInt16(),
          "flags": this.readUInt8(),
          "items": this.readItems()
        }));
      }

    }

  }

  return tiles;

}

PacketReader.prototype.readServerData = function() {

  /*
   * PacketReader.readServerData
   * Reads important server data: this is the first packet sent by the server to the client
   */

  return new Object({
    "width": this.readUInt16(),
    "height": this.readUInt16(),
    "depth": this.readUInt8(),
    "chunk": {
      "width": this.readUInt8(),
      "height": this.readUInt8(),
      "depth": this.readUInt8()
    },
    "tick": this.readUInt8(),
    "clock": this.readUInt16(),
    "version": this.readString(),
    "clientVersion": this.readUInt16()
  });

}

PacketReader.prototype.readUInt16 = function() {

  /*
   * PacketReader.readUInt16
   * Unpacks and reads a value as an unsigned 2 byte integer
   */

  return this.buffer[this.index++] + (this.buffer[this.index++] << 8);

}

PacketReader.prototype.readCreatureTurn = function() {

  /*
   * PacketReader.readCreatureTurn
   * Reads a creature turn event by the creature identifier and the turn direction
   */

  return new Object({
    "id": this.readUInt32(),
    "direction": this.readUInt8()
  });

}

PacketReader.prototype.readDistanceEffect = function() {

  /*
   * PacketReader.readDistanceEffect
   * Reads a distance effect identified by a from and to position
   */

  return new Object({
    "from": this.readPosition(),
    "to": this.readPosition(),
    "type": this.readUInt8()
  });

}

PacketReader.prototype.readMagicEffect = function() {

  /*
   * PacketReader.readMagicEffect
   * Reads a magic effect with an identifier that happens at a position
   */

  return new Object({
    "position": this.readPosition(),
    "type": this.readUInt8()
  });

}

PacketReader.prototype.readChangeOutfit = function() {

  /*
   * PacketReader.readChangeOutfit
   * Reads a change outfit event
   */

  return new Object({
    "id": this.readUInt32(),
    "outfit": this.readOutfit()
  });

}

PacketReader.prototype.readTilePacket = function() {

  /*
   * PacketReader.readTilePacket
   * Reads the position, identifier and items of a tile
   */

  return new Object({
    "position": this.readPosition(),
    "id": this.readUInt16(),
    "items": this.readItems()
  });

}

PacketReader.prototype.readRGB = function() {

  /*
   * PacketReader.readRGB
   * Reads the R, G, B colors and puts A to 0xFF in a single 32-bit int
   */

  return this.buffer[this.index++] | (this.buffer[this.index++] << 8) | (this.buffer[this.index++] << 16) | 0xFF000000;

}

PacketReader.prototype.readLookType = function() {

  /*
   * PacketReader.readLookType
   * Reads the looktype of an entity
   */

  let id = this.readUInt16();

  let details = new Object({
    "head": this.readInt8(),
    "body": this.readInt8(),
    "legs": this.readInt8(),
    "feet": this.readInt8()
  });

  let mount = this.readUInt16();

  return new Outfit(id, details, mount);

}

PacketReader.prototype.readUInt64 = function() {

  /*
   * PacketReader.readUInt64
   * Reads an unsigned 64-bit integer (up to Number.MAX_SAFE_INTEGER) from the arraybuffer
   */

  let value = 0n;

  for(let i = 0; i < 8; i++) {
    value |= BigInt(this.buffer[this.index++]) << (8n * BigInt(i));
  }

  return Number(value);

}

PacketReader.prototype.readUInt32 = function() {

  /*
   * PacketReader.readUInt32
   * Reads an unsigned 32-bit integer from the arraybuffer
   */

  return this.buffer[this.index++] + (this.buffer[this.index++] << 8) + (this.buffer[this.index++] << 16) + (this.buffer[this.index++] << 24) >>> 0;

}

PacketReader.prototype.readThing = function(id, subtype) {

  /*
   * PacketReader.readThing
   * Returns the thing for an identifier as a fluid container or a regular item
   */

  // The flags decide how the subtype slot is read; the id alone selects the class
  let thing = new Thing(id);

  if(thing.isFluidContainer() || thing.isSplash()) {
    return new FluidThing(id, subtype);
  }

  return new Item(id, subtype);

}

PacketReader.prototype.readItem = function() {

  /*
   * PacketReader.readItem
   * Reads a single item from the buffer
   */


  let item = this.readUInt16();
  let subtype = this.readUInt16();

  if(item === 0) {
    return null;
  }

  return this.readThing(item, subtype);

}

PacketReader.prototype.readItems = function() {

  /*
   * PacketReader.readItems
   * Reads a consecutive number of items
   */

  let size = this.readUInt8();
  let items = new Array();

  for(let i = 0; i < size; i++) {
    items.push(this.readItem());
  }

  return items;

}

PacketReader.prototype.readString = function() {

  /*
   * PacketReader.readString
   * Reads a string from the arraybuffer
   */

  // Read the string & string lengths
  let length = this.readUInt16();

  // An empty string is returned
  if(length === 0) {
    return "";
  }

  // Decode the UTF-8 string
  let string = new TextDecoder("utf-8").decode(this.buffer.slice(this.index, this.index + length));
  this.index += length;

  // Return the string
  return string;

}

PacketReader.prototype.readBoolean = function() {

  /*
   * PacketReader.readBoolean
   * Reads a boolean from the packet; which is an uint8 either 0 or 1
   */

  return this.readUInt8() === 1;
	
}

PacketReader.prototype.readOutfit = function() {

  /*
   * PacketReader.readOutfit
   * Reads an outfit packet
   */

  // The details are a single uint32: packed colors for a character outfit, or the item
  // identifier when the look type is 0 (an item disguise). The class distinguishes them
  return new Outfit({
    "id": this.readUInt16(),
    "details": this.readUInt32()
  });

}

PacketReader.prototype.readUInt8Array = function() {

  /*
   * PacketReader.readUInt8Array
   * Reads a length prefixed array of unsigned bytes
   */

  let length = this.readUInt8();
  let values = new Array();

  for(let i = 0; i < length; i++) {
    values.push(this.readUInt8());
  }

  return values;

}

PacketReader.prototype.readAvailableOutfits = function() {

  /*
   * PacketReader.readAvailableOutfits
   * Reads the outfits (looktype and name) that are available to the player
   */

  let length = this.readUInt8();
  let outfits = new Array();

  for(let i = 0; i < length; i++) {
    outfits.push({
      "id": this.readUInt8(),
      "name": this.readString()
    });
  }

  return outfits;

}

PacketReader.prototype.readConditions = function() {

  /*
   * PacketReader.readConditions
   * Reads the conditions of the player
   */

  let length = this.readUInt8();
  let conditions = new Map();
    
  for(let i = 0; i < length; i++) {
    conditions.set(this.readUInt8(), 0);
  }
  
  return conditions;

}

PacketReader.prototype.readCreatureInfo = function() {

  /*
   * PacketReader.readCreatureInfo
   * Reads creature information from the packet
   */

  return new Object({
    "id": this.readUInt32(),
    "type": this.readUInt8(),
    "position": this.readPosition(),
    "name": this.readString(),
    "article": this.readString(),
    "direction": this.readUInt8(),
    "outfit": this.readOutfit(),
    "health": this.readUInt32(),
    "healthMax": this.readUInt32(),
    "light": this.readLight(),
    "conditions": this.readConditions(),
    "showName": this.readBoolean()
  });

}

PacketReader.prototype.readChunkData = function() {

  /*
   * PacketReader.readChunkData
   * Reads the chunk data from a packet
   */

  // Extract chunk information
  let id = this.readUInt32();
  let position = this.readPosition();
  let tiles = this.readChunkTiles();

  return new Chunk(id, position, tiles);

}

PacketReader.prototype.readPrivateMessage = function() {

  /*
   * PacketReader.readPrivateMessage
   * Reads a private message from the packet (sender & message)
   */

  return new Object({
    "name": this.readString(),
    "message": this.readString()
  });

}

PacketReader.prototype.readChannelMessage = function() {

  /*
   * PacketReader.readChannelMessage
   * Reads a channel message
   */

  return new Object({
    "id": this.readUInt32(),
    "name": this.readString(),
    "message": this.readString(),
    "color": this.readUInt8()
  });

}

PacketReader.prototype.readEquipment = function() {

  /*
   * PacketReader.readEquipment
   * Reads the equipment from the packet which are ten items
   */

  return new Object({
    "backpack": this.readItem(),
    "armor": this.readItem(),
    "legs": this.readItem(),
    "boots": this.readItem(),
    "right": this.readItem(),
    "left": this.readItem(),
    "helmet": this.readItem(),
    "necklace": this.readItem(),
    "ring": this.readItem(),
    "quiver": this.readItem()
  });

}

PacketReader.prototype.readSkills = function() {

  /*
   * PacketReader.readSkills
   * Reads the skill points for each skill
   */

  // Experience is 64 bit; all other entries pair a value with its progress percentage
  return new Object({
    "level": {
      "value": this.readUInt32(),
      "percentage": this.readUInt8()
    },
    "experience": {
      "value": this.readUInt64()
    },
    "magic": {
      "value": this.readUInt32(),
      "percentage": this.readUInt8()
    },
    "fist": {
      "value": this.readUInt32(),
      "percentage": this.readUInt8()
    },
    "club": {
      "value": this.readUInt32(),
      "percentage": this.readUInt8()
    },
    "sword": {
      "value": this.readUInt32(),
      "percentage": this.readUInt8()
    },
    "axe": {
      "value": this.readUInt32(),
      "percentage": this.readUInt8()
    },
    "distance": {
      "value": this.readUInt32(),
      "percentage": this.readUInt8()
    },
    "shielding": {
      "value": this.readUInt32(),
      "percentage": this.readUInt8()
    },
    "fishing": {
      "value": this.readUInt32(),
      "percentage": this.readUInt8()
    }
  });

}

PacketReader.prototype.readPlayerState = function() {

  /*
   * PacketReader.readPlayerState
   * Reads and serializes the player information during login
   */

  return new Object({
    "id": this.readUInt32(),
    "name": this.readString(),
    "type": CONST.TYPES.PLAYER,
    "position": this.readPosition(),
    "direction": this.readUInt8(),
    "outfit": this.readOutfit(),
    "speed": this.readUInt16(),
    "health": this.readUInt32(),
    "healthMax": this.readUInt32(),
    "mana": this.readUInt32(),
    "manaMax": this.readUInt32(),
    "capacity": this.readUInt32(),
    "capacityMax": this.readUInt32(),
    "light": this.readLight(),
    "conditions": this.readConditions(),
    "stance": this.readUInt8(),
    "showName": true
  });

}

PacketReader.prototype.readFriendlist = function() {

  /*
   * PacketReader.readFriendlist
   * Reads the friend list from the packet
   */

  let length = this.readUInt8();
  let friendlist = new Array();

  for(let i = 0; i < length; i++) {
    friendlist.push(this.readFriend());
  }

  return friendlist;

}

PacketReader.prototype.readIgnorelist = function() {

  /*
   * PacketReader.readIgnorelist
   * Reads the ignored character names from the packet
   */

  let length = this.readUInt8();
  let ignorelist = new Array();

  for(let i = 0; i < length; i++) {
    ignorelist.push(this.readString());
  }

  return ignorelist;

}

PacketReader.prototype.discard = function() {

  /*
   * PacketReader.discard
   * Discards the remainder of the packet
   */

  return this.index = this.buffer.length;

}

PacketReader.prototype.isReadable = function() {

  /*
   * PacketReader.isReadable
   * Returns false if the packet was exhausted
   */

  return this.index < this.buffer.length;

}

export { PacketReader };
