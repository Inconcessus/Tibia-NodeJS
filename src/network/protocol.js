import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { PacketWriter } from "./packet-writer.js";

const FriendlistPacket = function(friendlist) {

  /*
   * Class FriendlistPacket
   * Wrapper for a packet with the online status of every friend of the player
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.FRIENDLIST);

  let friendStatus = friendlist.getOnlineStatus();

  this.writeUInt8(friendStatus.length);
  for(let { name, online } of friendStatus) {
    this.writeString(name);
    this.writeBoolean(online);
  }

}

FriendlistPacket.prototype = Object.create(PacketWriter.prototype);
FriendlistPacket.prototype.constructor = FriendlistPacket;

const IgnorelistPacket = function(ignorelist) {

  /*
   * Class IgnorelistPacket
   * Wrapper for a packet that contains the character names ignored by the player
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.IGNORELIST);

  let ignored = Array.from(ignorelist.getIgnored());

  this.writeUInt8(ignored.length);
  for(let name of ignored) {
    this.writeString(name);
  }

}

IgnorelistPacket.prototype = Object.create(PacketWriter.prototype);
IgnorelistPacket.prototype.constructor = IgnorelistPacket;

const CreaturePropertyPacket = function(cid, property, value) {

  /*
   * Class CreaturePropertyPacket
   * Wrapper for a packet that describes a property change
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CREATURE_PROPERTY);

  // Three properties: creautre id, property type, and value
  this.writeUInt32(cid);
  this.writeUInt8(property);
  this.writeUInt32(value);

}

CreaturePropertyPacket.prototype = Object.create(PacketWriter.prototype);
CreaturePropertyPacket.prototype.constructor = CreaturePropertyPacket;

const CombatEventPacket = function(source, controller, target, value, heal) {

  /*
   * Class CombatEventPacket
   * Reports a health change (damage or heal) to either side of a combat event
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.COMBAT_EVENT);

  this.writeUInt32(source?.getId() ?? 0);
  this.writeUInt32(controller?.getId() ?? 0);
  this.writeUInt32(target.getId());
  this.writeUInt32(value);
  this.writeBoolean(heal);

}

CombatEventPacket.prototype = Object.create(PacketWriter.prototype);
CombatEventPacket.prototype.constructor = CombatEventPacket;

const OutfitPacket = function(guid, outfit) {

  /*
   * Class OutfitPacket
   * Wrapper for a packet that describes an outfit change
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.OUTFIT);

  // Write the identifier of the creature & new outfit
  this.writeUInt32(guid);
  this.writeOutfit(outfit);

}

OutfitPacket.prototype = Object.create(PacketWriter.prototype);
OutfitPacket.prototype.constructor = OutfitPacket;

const AvailableOutfitsPacket = function(outfits) {

  /*
   * Class AvailableOutfitsPacket
   * Wrapper for a packet with the outfits that are available to the player, including the name of each outfit
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.OUTFITS);

  let catalog = gameServer.database.getOutfitCatalog();

  // Write the looktype and name of every available outfit
  this.writeUInt8(outfits.length);

  for(let outfit of outfits) {
    this.writeUInt8(outfit);
    this.writeString(catalog.getName(outfit));
  }

}

AvailableOutfitsPacket.prototype = Object.create(PacketWriter.prototype);
AvailableOutfitsPacket.prototype.constructor = AvailableOutfitsPacket;

const EmotePacket = function(creature, message, color) {

  /*
   * Class EmotePacket
   * Wrapper for a packet that describes an emote spoken above a creature
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.EMOTE);

  // Write creature information
  this.writeUInt32(creature.getId());
  this.writeUInt8(creature.getType());
  this.writeString(message.toString());
  this.writeUInt8(color);

}

EmotePacket.prototype = Object.create(PacketWriter.prototype);
EmotePacket.prototype.constructor = EmotePacket;

const CreatureMessagePacket = function(creature, message, color, loudness) {

  /*
   * Class CreatureMessagePacket
   * Wrapper for a spoken message (whisper, say or yell) with the loudness, name and position needed to render it
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CREATURE_SAY);

  // The identifier and type allow a lookup when the creature is loaded, while the name and
  // position let unaware clients render the text standalone
  this.writeUInt32(creature.getId());
  this.writeUInt8(creature.getType());
  this.writeUInt8(loudness);
  this.writeString(creature.getName());
  this.writePosition(creature.getPosition());
  this.writeString(message);
  this.writeUInt8(color);

}

CreatureMessagePacket.prototype = Object.create(PacketWriter.prototype);
CreatureMessagePacket.prototype.constructor = CreatureMessagePacket;

const EffectMagicPacket = function(position, type) {

  /*
   * Class EffectMagicPacket
   * Wrapper for a packet that describes a magic effect at a position
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.MAGIC_EFFECT);

  // Properties
  this.writePosition(position);
  this.writeUInt8(type);

}

EffectMagicPacket.prototype = Object.create(PacketWriter.prototype);
EffectMagicPacket.prototype.constructor = EffectMagicPacket;

const EffectDistancePacket = function(positionFrom, positionTo, type) {
  
  /*
   * Class EffectDistancePacket
   * Wrapper for a packet that describes a distance effect between two positions
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.DISTANCE_EFFECT);

  // Properties
  this.writePosition(positionFrom);
  this.writePosition(positionTo);
  this.writeUInt8(type);

}

EffectDistancePacket.prototype = Object.create(PacketWriter.prototype);
EffectDistancePacket.prototype.constructor = EffectDistancePacket;

const PlayerStatusPacket = function(name, online) {
 
  /*
   * Class PlayerStatusPacket
   * Wrapper for a packet that describes the online status of a character
   */
  
  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.PLAYER_STATUS);

  // Write the property
  this.writeString(name);
  this.writeBoolean(online);

}

PlayerStatusPacket.prototype = Object.create(PacketWriter.prototype);
PlayerStatusPacket.prototype.constructor = PlayerStatusPacket;

const CreatureMovePacket = function(creature, tile) {

  /*
   * Class CreatureMovePacket
   * Wrapper for a packet that describes a creature moving to a tile
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CREATURE_MOVE);

  this.writeUInt32(creature.getId());
  this.writePosition(tile.getPosition());
  this.writeUInt16(creature.getStepDuration(tile));

}

CreatureMovePacket.prototype = Object.create(PacketWriter.prototype);
CreatureMovePacket.prototype.constructor = CreatureMovePacket;

const CreatureTeleportPacket = function(creature, tile) {

  /*
   * Class CreatureTeleportPacket
   * Wrapper for a packet that describes a creature teleporting to a tile
   */
  
  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CREATURE_TELEPORT);

  this.writeUInt32(creature.getId());
  this.writePosition(tile.getPosition());
  this.writeUInt16(creature.getStepDuration(tile));

} 

CreatureTeleportPacket.prototype = Object.create(PacketWriter.prototype);
CreatureTeleportPacket.prototype.constructor = CreatureTeleportPacket;

const ServerMessagePacket = function(message, color = CONST.COLOR.RED) {
 
  /*
   * Class ServerMessagePacket
   * Wrapper for a packet that describes a message from the server
   */
 
  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.MESSAGE_SERVER);

  // Write the property
  this.writeString(message);
  this.writeUInt8(color);

}

ServerMessagePacket.prototype = Object.create(PacketWriter.prototype);
ServerMessagePacket.prototype.constructor = ServerMessagePacket;

const ChunkPacket = function(chunk) {

  /*
   * Class ChunkPacket
   * Packet for a game world chunk
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CHUNK);
 
  // This is the number that unique identifies the chunk
  this.writeUInt32(chunk.getId());
  this.writePosition(chunk.getPosition());

  for(let layer of chunk.getLayers()) {
    this.writeLayer(layer);
  }

}

ChunkPacket.prototype = Object.create(PacketWriter.prototype);
ChunkPacket.prototype.constructor = ChunkPacket;

const CreatureStatePacket = function(creature) {

  /*
   * Class CreatureStatePacket
   * Wrapper for a packet that completely describes a creature
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CREATURE_STATE);

  // State of the creature
  this.writeCreatureState(creature);

}

CreatureStatePacket.prototype = Object.create(PacketWriter.prototype);
CreatureStatePacket.prototype.constructor = CreatureStatePacket;

const CancelMessagePacket = function(message) {

  /*
   * Class CancelMessagePacket
   * Wrapper for a packet that describes a cancel message to the player
   */

  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.MESSAGE_CANCEL);

  this.writeString(message);

}

CancelMessagePacket.prototype = Object.create(PacketWriter.prototype);
CancelMessagePacket.prototype.constructor = CancelMessagePacket;

const ConditionPacket = function(conditionHandler) {
  
  /*
   * Class ConditionPacket
   * Wrapper for a packet that describes all the conditions of a creature
   */
  
  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CONDITION);

  // Write all conditions
  this.writeUInt32(conditionHandler.creature.getId())
  this.writeConditions(conditionHandler.getConditions());

}

ConditionPacket.prototype = Object.create(PacketWriter.prototype);
ConditionPacket.prototype.constructor = ConditionPacket;

const ServerStatePacket = function(message) {

  /*
   * Class ServerStatePacket
   * Wrapper for a packet that contains the server state
   */
  
  // Inherits from packet writer
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.STATE_SERVER);

  // World info
  this.writeUInt16(gameServer.world.lattice.getWidth());
  this.writeUInt16(gameServer.world.lattice.getHeight());
  this.writeUInt8(gameServer.world.lattice.getDepth());

  // Chunk info
  this.writeUInt8(CONFIG.WORLD.CHUNK.WIDTH);
  this.writeUInt8(CONFIG.WORLD.CHUNK.HEIGHT);
  this.writeUInt8(CONFIG.WORLD.CHUNK.DEPTH);
  
  // Other information that is very impportant like the server tick rate
  this.writeUInt8(CONFIG.SERVER.MS_TICK_INTERVAL);
  this.writeUInt16(CONFIG.WORLD.CLOCK.SPEED);
  this.writeString(CONFIG.SERVER.VERSION);
  this.writeUInt16(Number(CONFIG.SERVER.CLIENT_VERSION));

}

ServerStatePacket.prototype = Object.create(PacketWriter.prototype);
ServerStatePacket.prototype.constructor = ServerStatePacket;

const WorldTimePacket = function(timeOffset) {

  /*
   * Class WorldTimePacket
   * Wrapper for a packet that contains the current world time
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.WORLD_TIME);

  this.writeUInt32(timeOffset);

}

WorldTimePacket.prototype = Object.create(PacketWriter.prototype);
WorldTimePacket.prototype.constructor = WorldTimePacket;

const CreatureForgetPacket = function(cid) {

  /*
   * Class CreatureForgetPacket
   * Wrapper for a packet to forget about a creature
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CREATURE_REMOVE);

  this.writeUInt32(cid);

}

CreatureForgetPacket.prototype = Object.create(PacketWriter.prototype);
CreatureForgetPacket.prototype.constructor = CreatureForgetPacket;

const ContainerPacket = function(container) {

  /*
   * Class ContainerPacket
   * Wrapper for a packet that opens a container with the specified id
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CONTAINER);

  // The unique identifier
  this.writeUInt32(container.getContainerId());
  this.writeClientId(container.getId());
  this.writeString(container.getName());
  this.writeUInt8(container.getSize());
  this.writeBoolean(container.isNested());
  this.writeItems(container.getItems());
  this.writeUInt32(container.getWeight());

}

ContainerPacket.prototype = Object.create(PacketWriter.prototype);
ContainerPacket.prototype.constructor = ContainerPacket;

const ContainerWeightPacket = function(container) {

  /*
   * Class ContainerWeightPacket
   * Lightweight packet that updates only the visible weight of an already opened container
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CONTAINER_WEIGHT);

  this.writeUInt32(container.getContainerId());
  this.writeUInt32(container.getWeight());

}

ContainerWeightPacket.prototype = Object.create(PacketWriter.prototype);
ContainerWeightPacket.prototype.constructor = ContainerWeightPacket;

const ContainerClosePacket = function(container) {

  /*
   * Class ContainerClosePacket
   * Wrapper for a packet that closes a container with the specified id
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CONTAINER_CLOSE);

  this.writeUInt32(container.getContainerId());

}

ContainerClosePacket.prototype = Object.create(PacketWriter.prototype);
ContainerClosePacket.prototype.constructor = ContainerClosePacket;

const MailboxPacket = function(mailbox) {

  /*
   * Class MailboxPacket
   * Wrapper for a packet that informs the player of the number of items in the mailbox
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.MAILBOX);

  this.writeUInt16(mailbox.getNumberMailItems());

}

MailboxPacket.prototype = Object.create(PacketWriter.prototype);
MailboxPacket.prototype.constructor = MailboxPacket;

const ChannelJoinPacket = function(channel) {

  /*
   * Class ChannelJoinPacket
   * Wrapper for a packet that joins a specific channel with a name
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CHANNEL_JOIN);

  this.writeUInt32(channel.getId());
  this.writeString(channel.getName());

}

ChannelJoinPacket.prototype = Object.create(PacketWriter.prototype);
ChannelJoinPacket.prototype.constructor = ChannelJoinPacket;

const ChannelWritePacket = function(cid, name, message, color) {

  /*
   * Class ChannelWritePacket
   * Packet to write a message from a creature to a specific channel
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CREATURE_MESSAGE);

  this.writeUInt32(cid);
  this.writeString(name);
  this.writeString(message);
  this.writeUInt8(color);

}

ChannelWritePacket.prototype = Object.create(PacketWriter.prototype);
ChannelWritePacket.prototype.constructor = ChannelWritePacket;

const TilePacket = function(tile) {

  /*
   * Class TilePacket
   * Wrapper class for a network packet containing the tile state
   */

  // Size is 10 + 3 per item
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.TILE);

  // Position and identifier of the tile
  this.writePosition(tile.getPosition());
  this.writeClientId(tile.getId());
  this.writeItems(tile.getItems().slice(-8));

}

TilePacket.prototype = Object.create(PacketWriter.prototype);
TilePacket.prototype.constructor = TilePacket;

const ServerErrorPacket = function(message) {

  /*
   * Class ServerErrorPacket
   * Packet for a server error
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.SERVER_ERROR);

  this.writeString(message);

}

ServerErrorPacket.prototype = Object.create(PacketWriter.prototype);
ServerErrorPacket.prototype.constructor = ServerErrorPacket;

const TargetPacket = function(target) {

  /*
   * Class TargetPacket
   * Wrapper for a packet that selects a target
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.TARGET);

  if(target === null) {
    this.writeUInt32(0);
  } else {
    this.writeUInt32(target.getId());
  }

}

TargetPacket.prototype = Object.create(PacketWriter.prototype);
TargetPacket.prototype.constructor = TargetPacket;

const EquipmentPacket = function(equipment) {

  /*
   * Class EquipmentPacket
   * Writes the players' equipment
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.EQUIPMENT);

  // Write in this specific order
  this.writeItem(equipment.getSlot(CONST.EQUIPMENT.BACKPACK));
  this.writeItem(equipment.getSlot(CONST.EQUIPMENT.ARMOR));
  this.writeItem(equipment.getSlot(CONST.EQUIPMENT.LEGS));
  this.writeItem(equipment.getSlot(CONST.EQUIPMENT.BOOTS));
  this.writeItem(equipment.getSlot(CONST.EQUIPMENT.RIGHT));
  this.writeItem(equipment.getSlot(CONST.EQUIPMENT.LEFT));
  this.writeItem(equipment.getSlot(CONST.EQUIPMENT.HELMET));
  this.writeItem(equipment.getSlot(CONST.EQUIPMENT.NECKLACE));
  this.writeItem(equipment.getSlot(CONST.EQUIPMENT.RING));
  this.writeItem(equipment.getSlot(CONST.EQUIPMENT.QUIVER));

}

EquipmentPacket.prototype = Object.create(PacketWriter.prototype);
EquipmentPacket.prototype.constructor = EquipmentPacket;

const CloseTextPacket = function() {

  /*
   * Class CloseTextPacket
   * Writes a closing text packet
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.CLOSE_TEXT);

}

CloseTextPacket.prototype = Object.create(PacketWriter.prototype);
CloseTextPacket.prototype.constructor = CloseTextPacket;

const DeathPacket = function() {

  /*
   * Class DeathPacket
   * Informs the client that the player has died so it can show the death screen
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.DEATH);

}

DeathPacket.prototype = Object.create(PacketWriter.prototype);
DeathPacket.prototype.constructor = DeathPacket;

const TradeAcceptPacket = function(cid, bool) {

  /*
   * Class TradeAcceptPacket
   * Writes a packet that one party accepted the trade
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.TRADE_ACCEPT);

  this.writeUInt8(cid);
  this.writeBoolean(bool);

}
  
TradeAcceptPacket.prototype = Object.create(PacketWriter.prototype);
TradeAcceptPacket.prototype.constructor = TradeAcceptPacket;

const TradeCancelPacket = function() {
  
  /*
   * Class TradeCancelPacket
   * Writes a packet that the trade was cancelled
   */
  
  PacketWriter.call(this, CONST.PROTOCOL.SERVER.TRADE_CANCEL);
  
} 
  
TradeCancelPacket.prototype = Object.create(PacketWriter.prototype);
TradeCancelPacket.prototype.constructor = TradeCancelPacket;

const TradeCompletePacket = function() {

  /*
   * Class TradeCompletePacket
   * Writes a packet that the trade was completed
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.TRADE_COMPLETE);

}

TradeCompletePacket.prototype = Object.create(PacketWriter.prototype);
TradeCompletePacket.prototype.constructor = TradeCompletePacket;

const ReadTextPacket = function(item) {

  /*
   * Class ReadTextPacket
   * Writes a reading text packet
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.ITEM_TEXT);

  this.writeBoolean(item.isWritable());
  this.writeString(item.getContent());
  this.writeString(item.getName());
  this.writeString(item.getWrittenAt());
  this.writeString(item.getWrittenBy());
  this.writeUInt16(item.getMaximumLength());

}

ReadTextPacket.prototype = Object.create(PacketWriter.prototype);
ReadTextPacket.prototype.constructor = ReadTextPacket;

const ChannelPrivatePacket = function(name, message) {

  /*
   * Class ChannelPrivatePacket
   * Wrapper for a private message to another player
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.MESSAGE_PRIVATE);

  // Write the sender name and the message
  this.writeString(name);
  this.writeString(message);

}

ChannelPrivatePacket.prototype = Object.create(PacketWriter.prototype);
ChannelPrivatePacket.prototype.constructor = ChannelPrivatePacket;

const SkillPacket = function(skills) {

  /*
   * Class SkillPacket
   * Writes all skills in a packet
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.SKILLS);

  // Level and experience are 16 and 64 bit respectively
  this.writeUInt32(skills.getSkillLevel(CONST.SKILLS.EXPERIENCE));
  this.writeUInt8(skills.getSkillPercentage(CONST.SKILLS.EXPERIENCE));
  this.writeUInt64(skills.getSkillValue(CONST.SKILLS.EXPERIENCE));
  this.writeUInt32(skills.getSkillLevel(CONST.SKILLS.MAGIC));
  this.writeUInt8(skills.getSkillPercentage(CONST.SKILLS.MAGIC));
  this.writeUInt32(skills.getSkillLevel(CONST.SKILLS.FIST));
  this.writeUInt8(skills.getSkillPercentage(CONST.SKILLS.FIST));
  this.writeUInt32(skills.getSkillLevel(CONST.SKILLS.CLUB));
  this.writeUInt8(skills.getSkillPercentage(CONST.SKILLS.CLUB));
  this.writeUInt32(skills.getSkillLevel(CONST.SKILLS.SWORD));
  this.writeUInt8(skills.getSkillPercentage(CONST.SKILLS.SWORD));
  this.writeUInt32(skills.getSkillLevel(CONST.SKILLS.AXE));
  this.writeUInt8(skills.getSkillPercentage(CONST.SKILLS.AXE));
  this.writeUInt32(skills.getSkillLevel(CONST.SKILLS.DISTANCE));
  this.writeUInt8(skills.getSkillPercentage(CONST.SKILLS.DISTANCE));
  this.writeUInt32(skills.getSkillLevel(CONST.SKILLS.SHIELDING));
  this.writeUInt8(skills.getSkillPercentage(CONST.SKILLS.SHIELDING));
  this.writeUInt32(skills.getSkillLevel(CONST.SKILLS.FISHING));
  this.writeUInt8(skills.getSkillPercentage(CONST.SKILLS.FISHING));

}

SkillPacket.prototype = Object.create(PacketWriter.prototype);
SkillPacket.prototype.constructor = SkillPacket;

const PlayerSkillPacket = function(skills, type) {

  /*
   * Class PlayerSkillPacket
   * Wrapper for a packet that updates a single skill of the player: its level and progress. The
   * experience skill maps to the level row; its running total is sent separately by ExperiencePacket
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.SKILL);

  this.writeUInt8(type);
  this.writeUInt32(skills.getSkillLevel(type));
  this.writeUInt8(skills.getSkillPercentage(type));

}

PlayerSkillPacket.prototype = Object.create(PacketWriter.prototype);
PlayerSkillPacket.prototype.constructor = PlayerSkillPacket;

const ExperiencePacket = function(experience, total, name) {

  /*
   * Class ExperiencePacket
   * Wrapper for a packet that reports an experience gain: the amount gained, the new total, and the
   * name of the creature that granted it (empty when it came from another source) so the client can
   * update the total and log the gain
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.EXPERIENCE);

  this.writeUInt32(experience);
  this.writeUInt64(total);
  this.writeString(name);

}

ExperiencePacket.prototype = Object.create(PacketWriter.prototype);
ExperiencePacket.prototype.constructor = ExperiencePacket;

const PlayerStatePacket = function(player) {

  /*
   * Class PlayerStatePacket
   * Wrapper for a packet that describes the full state of the player at login
   */

  PacketWriter.call(this, CONST.PROTOCOL.SERVER.PLAYER_STATE);

  this.writeUInt32(player.getId());
  this.writeString(player.getName());
  this.writePosition(player.getPosition());
  this.writeUInt8(player.getDirection());
  this.writeOutfit(player.getOutfit());
  this.writeUInt16(player.getSpeed());
  this.writeUInt32(player.getHealth());
  this.writeUInt32(player.getHealthMax());
  this.writeUInt32(player.getMana());
  this.writeUInt32(player.getManaMax());
  this.writeUInt32(player.getCapacity());
  this.writeUInt32(player.getCapacityMax());
  this.writeUInt32(player.getLight());
  this.writeConditions(player.conditionHandler.getConditions());
  this.writeUInt8(player.getStance());

}

PlayerStatePacket.prototype = Object.create(PacketWriter.prototype);
PlayerStatePacket.prototype.constructor = PlayerStatePacket;

export {
  AvailableOutfitsPacket,
  CombatEventPacket,
  CancelMessagePacket,
  ChannelJoinPacket,
  ChannelPrivatePacket,
  ChannelWritePacket,
  ChunkPacket,
  CloseTextPacket,
  ConditionPacket,
  ContainerClosePacket,
  ContainerPacket,
  ContainerWeightPacket,
  CreatureForgetPacket,
  CreatureMovePacket,
  CreaturePropertyPacket,
  CreatureMessagePacket,
  CreatureStatePacket,
  CreatureTeleportPacket,
  DeathPacket,
  EffectDistancePacket,
  EffectMagicPacket,
  EmotePacket,
  EquipmentPacket,
  FriendlistPacket,
  IgnorelistPacket,
  MailboxPacket,
  OutfitPacket,
  PlayerStatusPacket,
  PlayerStatePacket,
  ReadTextPacket,
  ServerErrorPacket,
  ServerMessagePacket,
  ServerStatePacket,
  SkillPacket,
  PlayerSkillPacket,
  ExperiencePacket,
  TargetPacket,
  TilePacket,
  TradeAcceptPacket,
  TradeCancelPacket,
  TradeCompletePacket,
  WorldTimePacket
}
