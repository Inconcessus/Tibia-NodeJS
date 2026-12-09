import { PacketWriter } from "./packet-writer.js";

const OutfitChangePacket = function(outfit) {

  /*
   * Class OutfitChangePacket
   * Message for an outfit change packet
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.OUTFIT, 6);

  // Look type identifier and the packed details (colors) as a uint32
  this.writeUInt16(outfit.getId());
  this.writeUInt32(outfit.getDetails());

}

OutfitChangePacket.prototype = Object.create(PacketWriter.prototype);
OutfitChangePacket.prototype.constructor = OutfitChangePacket;

const WriteReadablePacket = function(content) {

  /*
   * Class WriteReadablePacket
   * Message for writing a readable packet
   */

  let encodedString = this.encodeString(content);

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.WRITE_READABLE, encodedString.length + 2);

  // Identifier
  this.writeBuffer(encodedString);

}

WriteReadablePacket.prototype = Object.create(PacketWriter.prototype);
WriteReadablePacket.prototype.constructor = WriteReadablePacket;

const ContainerClosePacket = function(id) {

  /*
   * Class ContainerClosePacket
   * Message for a container close
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.CONTAINER_CLOSE, 4);

  // Identifier
  this.writeUInt32(id);

}

ContainerClosePacket.prototype = Object.create(PacketWriter.prototype);
ContainerClosePacket.prototype.constructor = ContainerClosePacket;

const ContainerParentPacket = function(id) {

  /*
   * Class ContainerParentPacket
   * Message that opens the parent of a container
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.CONTAINER_PARENT, 4);

  // Identifier
  this.writeUInt32(id);

}

ContainerParentPacket.prototype = Object.create(PacketWriter.prototype);
ContainerParentPacket.prototype.constructor = ContainerParentPacket;

const ChannelMessagePacket = function(id, string, loudness) {

  /*
   * Class ChannelMessagePacket
   * Wrapper for a mesasge to a particular channel
   */

  let encodedString = this.encodeString(string);

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.CHANNEL_MESSAGE, encodedString.length + 2 + 2);

  this.writeUInt8(id);
  this.writeUInt8(loudness);
  this.writeBuffer(encodedString);

}

ChannelMessagePacket.prototype = Object.create(PacketWriter.prototype);
ChannelMessagePacket.prototype.constructor = ChannelMessagePacket;

const ChannelJoinPacket = function(id) {

  /*
   * Class ChannelJoinPacket
   * Wrapper to join a channel
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.CHANNEL_JOIN, 1);

  this.writeUInt8(id);

}

ChannelJoinPacket.prototype = Object.create(PacketWriter.prototype);
ChannelJoinPacket.prototype.constructor = ChannelJoinPacket;

const ChannelLeavePacket = function(id) { 

  /*
   * Class ChannelLeavePacket
   * Message to leave a channel 
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.CHANNEL_LEAVE, 1);

  this.writeUInt8(id);

}

ChannelLeavePacket.prototype = Object.create(PacketWriter.prototype);
ChannelLeavePacket.prototype.constructor = ChannelLeavePacket;

const ChannelPrivatePacket = function(name, message) {

  /*
   * Class ChannelPrivatePacket
   * Message to send a private message
   */

  let encodedName = this.encodeString(name);
  let encodedMessage = this.encodeString(message);

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.CHANNEL_PRIVATE_MESSAGE, 1 + encodedName.length + encodedMessage.length + 4);

  this.writeBuffer(encodedName);
  this.writeBuffer(encodedMessage);

}

ChannelPrivatePacket.prototype = Object.create(PacketWriter.prototype);
ChannelPrivatePacket.prototype.constructor = ChannelPrivatePacket;

const MovementPacket = function(direction) {

  /*
   * Class MovementPacket
   * Message to write a movement packet
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.MOVE, 1); 
  
  this.writeUInt8(direction);

} 
  
MovementPacket.prototype = Object.create(PacketWriter.prototype);
MovementPacket.prototype.constructor = MovementPacket;

const CombatStancePacket = function(stance) {

  /*
   * Class CombatStancePacket
   * Message that informs the server of the selected combat stance
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.COMBAT_STANCE, 1);

  this.writeUInt8(stance);

}

CombatStancePacket.prototype = Object.create(PacketWriter.prototype);
CombatStancePacket.prototype.constructor = CombatStancePacket;

const ItemRotatePacket = function(thing) {
  
  /*
   * Class ItemRotatePacket
   * Message that rotates an item
   */
  
  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.ROTATE_ITEM, 8);
  
  this.writePositionAndIndex(thing);

} 
  
ItemRotatePacket.prototype = Object.create(PacketWriter.prototype);
ItemRotatePacket.prototype.constructor = ItemRotatePacket;

const PlayerTurnPacket = function(direction) {

  /*
   * Class PlayerTurnPacket
   * Message to write a turn packet
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.TURN, 1);          
  
  this.writeUInt8(direction);

} 
  
PlayerTurnPacket.prototype = Object.create(PacketWriter.prototype);
PlayerTurnPacket.prototype.constructor = PlayerTurnPacket;

const ItemMovePacket = function(fromThing, toThing, count) {
  
  /*
   * Class ItemMovePacket
   * Message to write an item move packet
   */
  
  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.THING_MOVE, 18);

  this.writePositionAndIndex(fromThing);
  this.writePositionAndIndex(toThing);
  this.writeUInt16(count);

} 
  
ItemMovePacket.prototype = Object.create(PacketWriter.prototype);
ItemMovePacket.prototype.constructor = ItemMovePacket;

const ItemLookPacket = function(thing) {
  
  /*
   * Class ItemLookPacket
   * Message for an look at message
   */
  
  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.THING_LOOK, 8);
    
  this.writePositionAndIndex(thing);
  
}
 
ItemLookPacket.prototype = Object.create(PacketWriter.prototype);
ItemLookPacket.prototype.constructor = ItemLookPacket;

const ItemUsePacket = function(thing) {
 
  /*
   * Class ItemUsePacket
   * Message for an item use packet
   */
 
  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.THING_USE, 8);
   
  this.writePositionAndIndex(thing);
 
}

ItemUsePacket.prototype = Object.create(PacketWriter.prototype);
ItemUsePacket.prototype.constructor = ItemUsePacket;

const ItemUseWithPacket = function(fromThing, toThing) {

  /*
   * Class ItemUseWithPacket
   * Message for an item use with packet
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.THING_USE_WITH, 16);
  
  this.writePositionAndIndex(fromThing);
  this.writePositionAndIndex(toThing);

}

ItemUseWithPacket.prototype = Object.create(PacketWriter.prototype);
ItemUseWithPacket.prototype.constructor = ItemUseWithPacket;

const TradePacket = function(toThing) {
  
  /*
   * Class TradePacket
   * Message that requests a trade with another player
   */
  
  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.TRADE_REQUEST, 8);
  
  this.writePositionAndIndex(toThing);
  
} 
  
TradePacket.prototype = Object.create(PacketWriter.prototype);
TradePacket.prototype.constructor = TradePacket;

const TradeAcceptPacket = function() {
  
  /*
   * Class TradeAcceptPacket
   * Message that accepts the current trade
   */
  
  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.TRADE_ACCEPT, 0);
  
} 
  
TradeAcceptPacket.prototype = Object.create(PacketWriter.prototype);
TradeAcceptPacket.prototype.constructor = TradeAcceptPacket;

const TradeCancelPacket = function() {

  /*
   * Class TradeCancelPacket
   * Message that cancels the current trade
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.TRADE_CANCEL, 0);

}

TradeCancelPacket.prototype = Object.create(PacketWriter.prototype);
TradeCancelPacket.prototype.constructor = TradeCancelPacket;

const TargetPacket = function(id) {

  /*
   * Class TargetPacket
   * Message for a target creature packet
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.TARGET, 4);

  this.writeUInt32(id);

} 
  
TargetPacket.prototype = Object.create(PacketWriter.prototype);
TargetPacket.prototype.constructor = TargetPacket;

const LogoutPacket = function() {

  /*
   * Class LogoutPacket
   * Message for a logout request packet
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.LOGOUT, 0);

}

LogoutPacket.prototype = Object.create(PacketWriter.prototype);
LogoutPacket.prototype.constructor = LogoutPacket;

const KeyringOpenPacket = function() {

  /*
   * Class KeyringOpenPacket
   * Message for a keyring toggle packet
   */

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.OPEN_KEYRING, 0);

}

KeyringOpenPacket.prototype = Object.create(PacketWriter.prototype);
KeyringOpenPacket.prototype.constructor = KeyringOpenPacket;

const FriendRemovePacket = function(string) {

  /*
   * Class FriendRemovePacket
   * Message for a friendlist remove packet
   */

  let encodedString = this.encodeString(string);

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.FRIEND_REMOVE, encodedString.length + 2);

  this.writeBuffer(encodedString);

} 
  
FriendRemovePacket.prototype = Object.create(PacketWriter.prototype);
FriendRemovePacket.prototype.constructor = FriendRemovePacket;

const FriendAddPacket = function(string) {
  
  /*
   * Class FriendAddPacket
   * Message for a friendlist add packet
   */

  let encodedString = this.encodeString(string);

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.FRIEND_ADD, encodedString.length + 2);

  this.writeBuffer(encodedString);

}
  
FriendAddPacket.prototype = Object.create(PacketWriter.prototype);
FriendAddPacket.prototype.constructor = FriendAddPacket;

const IgnoreRemovePacket = function(string) {

  /*
   * Class IgnoreRemovePacket
   * Message for an ignore list remove packet
   */

  let encodedString = this.encodeString(string);

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.IGNORE_REMOVE, encodedString.length + 2);

  this.writeBuffer(encodedString);

}

IgnoreRemovePacket.prototype = Object.create(PacketWriter.prototype);
IgnoreRemovePacket.prototype.constructor = IgnoreRemovePacket;

const IgnoreAddPacket = function(string) {

  /*
   * Class IgnoreAddPacket
   * Message for an ignore list add packet
   */

  let encodedString = this.encodeString(string);

  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.IGNORE_ADD, encodedString.length + 2);

  this.writeBuffer(encodedString);

}

IgnoreAddPacket.prototype = Object.create(PacketWriter.prototype);
IgnoreAddPacket.prototype.constructor = IgnoreAddPacket;

const LatencyPacket = function() {
  
  /*
   * Class LatencyPacket
   * Message for latency packet
   */
  
  PacketWriter.call(this, CONST.PROTOCOL.CLIENT.LATENCY, 0);

}

LatencyPacket.prototype = Object.create(PacketWriter.prototype);
LatencyPacket.prototype.constructor = LatencyPacket;

export {
  OutfitChangePacket,
  WriteReadablePacket,
  ContainerClosePacket,
  ContainerParentPacket,
  ChannelMessagePacket,
  ChannelJoinPacket,
  ChannelLeavePacket,
  ChannelPrivatePacket,
  MovementPacket,
  CombatStancePacket,
  PlayerTurnPacket,
  ItemMovePacket,
  ItemLookPacket,
  ItemRotatePacket,
  ItemUsePacket,
  ItemUseWithPacket,
  TradePacket,
  TradeCancelPacket,
  TradeAcceptPacket,
  TargetPacket,
  LogoutPacket,
  KeyringOpenPacket,
  FriendRemovePacket,
  FriendAddPacket,
  IgnoreRemovePacket,
  IgnoreAddPacket,
  LatencyPacket
}
