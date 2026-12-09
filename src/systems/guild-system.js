import { Guild } from "./guild.js";

const RETVAL_GUILD = {
  SUCCESS: 0,             // success
  NO_GUILD: 1,            // the acting player is not in a guild
  NO_PERMISSION: 2,       // the acting player lacks the required rank
  PLAYER_NOT_FOUND: 3,    // the target player does not exist
  TARGET_SELF: 4,         // the acting player targeted themselves
  ALREADY_MEMBER: 5,      // the target player is already a member
  ALREADY_INVITED: 6,     // the target player is already invited
  NOT_MEMBER: 7,          // the target player is not a member
  NAME_TAKEN: 8,          // a guild with this name already exists
  ALREADY_IN_GUILD: 9,    // the acting player is already in a guild
  GUILD_NOT_FOUND: 10,    // the requested guild does not exist
  NOT_INVITED: 11,        // the acting player has not been invited
  IS_GUILDMASTER: 12,     // a guildmaster may not perform this action (e.g., leave)
  RANK_NOT_PERMITTED: 13, // the rank change is not permitted by the hierarchy
  INVALID_NAME: 14,       // the requested guild name is not a well-formed name
  INVALID_RANK: 15,       // the requested guild rank does not exist
  INVALID_RANK_NAME: 16,  // the requested guild rank name is not well-formed
  RANK_NAME_TAKEN: 17,    // another rank already has the requested name
  INVALID_NICKNAME: 18    // the requested guild nickname is not well-formed
}

const GuildRanks = {
  "GUILDMASTER": 0,
  "VICELEADER":  1,
  "SENIOR": 2,
  "MEMBER": 3,
  "APPRENTICE": 4
}

const GuildSystem = function(guilds) {

  /*
   * Class GuildSystem
   * Wrapper for the system managing guild
   */

  // All information is kept in memory and synced on server shutdown
  this.guilds = new Map();
  this.playerMap = new Map();

  // Map for guild name --> guild for lookup
  for(let guild of guilds) {
    let data = JSON.parse(guild.data);
    this.guilds.set(data.name, new Guild(data));
  }

  // Map for player --> guild for lookup
  for(let guild of this.guilds.values()) {
    for(let member of guild.getMembers()) {
      this.playerMap.set(member.getCharacterId(), guild);
    }
  }

}

GuildSystem.prototype.getPlayerGuildDescription = function(player) {

  /*
   * GuildSystem.getPlayerGuildDescription
   * Returns the description of the player guild
   */

  let guild = this.getPlayerGuild(player.getCharacterId());

  if(guild === null) {
    return null;
  }

  let description = `${guild.getTitle(player.getCharacterId())} of ${guild.getName()}`;
  let nickname = guild.getNickname(player.getCharacterId());

  if(nickname !== null) {
    description += ` (${nickname})`;
  }

  return description;

}

GuildSystem.prototype.getPlayerGuild = function(playerId) {

  /*
   * GuildSystem.getPlayerGuild
   * Returns the guild a player belongs to
   */

  // Must be in the map
  if(!this.playerMap.has(playerId)) {
    return null;
  }

  return this.playerMap.get(playerId);

}

GuildSystem.prototype.removeMember = function(guild, playerId) {

  /*
   * GuildSystem.removeMember
   * Removes a member from the guild
   */

  guild.removeMember(playerId);

  // Dereference
  this.playerMap.delete(playerId);

}

GuildSystem.prototype.disbandGuild = function(playerId) {

  /*
   * GuildSystem.disbandGuild
   * Completely disbands the guild
   */

  // Check own guild
  let guild = this.getPlayerGuild(playerId);

  // Does not exist
  if(guild === null) {
    return RETVAL_GUILD.NO_GUILD;
  }

  // Only guildmasters may disband
  if(guild.getRank(playerId) !== GuildRanks.GUILDMASTER) {
    return RETVAL_GUILD.NO_PERMISSION;
  }

  guild.disband();

  // Remove each member
  for(let member of Array.from(guild.getMembers())) {
    this.removeMember(guild, member.getCharacterId());
  }

  // Delete the guild itself
  this.guilds.delete(guild.getName());

  return RETVAL_GUILD.SUCCESS;

}

GuildSystem.prototype.addMember = function(guild, playerId, rank) {

  /*
   * GuildSystem.addMember
   * Adds a member to the guild
   */

  // Add the player as rank 0
  guild.addMember(playerId, rank);

  // Reference player --> guild
  this.playerMap.set(playerId, guild);

}

GuildSystem.prototype.isValidGuildName = function(name) {

  /*
   * GuildSystem.isValidGuildName
   * Returns true if the guild name follows the character casing rule within the longer bounds allowed for a guild
   */

  const MINIMUM_LENGTH = 3;
  const MAXIMUM_LENGTH = 30;

  if(typeof name !== "string") {
    return false;
  }

  if(name.length < MINIMUM_LENGTH || name.length > MAXIMUM_LENGTH) {
    return false;
  }

  return name.isWellCasedName();

}

GuildSystem.prototype.isValidRankName = function(name) {

  /*
   * GuildSystem.isValidRankName
   * Returns true if a rank name is a short, well-formed title
   */

  const MINIMUM_LENGTH = 2;
  const MAXIMUM_LENGTH = 20;

  if(typeof name !== "string") {
    return false;
  }

  if(name.length < MINIMUM_LENGTH || name.length > MAXIMUM_LENGTH) {
    return false;
  }

  return name.isWellCasedName();

}

GuildSystem.prototype.renameGuildRank = function(rank, name, playerId) {

  /*
   * GuildSystem.renameGuildRank
   * Renames one of the fixed guild ranks on behalf of its guildmaster
   */

  let guild = this.getPlayerGuild(playerId);

  if(guild === null) {
    return RETVAL_GUILD.NO_GUILD;
  }

  if(guild.getRank(playerId) !== GuildRanks.GUILDMASTER) {
    return RETVAL_GUILD.NO_PERMISSION;
  }

  let ranks = guild.getRanks();

  if(!Number.isInteger(rank) || rank < 0 || rank >= ranks.length) {
    return RETVAL_GUILD.INVALID_RANK;
  }

  if(!this.isValidRankName(name)) {
    return RETVAL_GUILD.INVALID_RANK_NAME;
  }

  name = name.capitalizeWords();

  for(let index = 0; index < ranks.length; index++) {
    if(index !== rank && ranks[index].toLowerCase() === name.toLowerCase()) {
      return RETVAL_GUILD.RANK_NAME_TAKEN;
    }
  }

  guild.setRankName(rank, name);

  return RETVAL_GUILD.SUCCESS;

}

GuildSystem.prototype.isValidNickname = function(nickname) {

  /*
   * GuildSystem.isValidNickname
   * Returns true if a guild nickname is a short, well-formed title
   */

  const MINIMUM_LENGTH = 2;
  const MAXIMUM_LENGTH = 20;

  if(typeof nickname !== "string") {
    return false;
  }

  if(nickname.length < MINIMUM_LENGTH || nickname.length > MAXIMUM_LENGTH) {
    return false;
  }

  return nickname.isWellCasedName();

}

GuildSystem.prototype.setGuildMemberNickname = function(characterId, nickname, playerId) {

  /*
   * GuildSystem.setGuildMemberNickname
   * Sets or clears a member's nickname on behalf of the guildmaster
   */

  let guild = this.getPlayerGuild(playerId);

  if(guild === null) {
    return RETVAL_GUILD.NO_GUILD;
  }

  if(guild.getRank(playerId) !== GuildRanks.GUILDMASTER) {
    return RETVAL_GUILD.NO_PERMISSION;
  }

  if(!guild.isMember(characterId)) {
    return RETVAL_GUILD.NOT_MEMBER;
  }

  if(nickname !== null) {
    if(!this.isValidNickname(nickname)) {
      return RETVAL_GUILD.INVALID_NICKNAME;
    }

    nickname = nickname.capitalizeWords();
  }

  guild.setNickname(characterId, nickname);

  return RETVAL_GUILD.SUCCESS;

}

GuildSystem.prototype.createNewGuild = function(name, playerId) {

  /*
   * GuildSystem.createNewGuild
   * Creates a new guild in the system under its stored (recased) name
   */

  if(!this.isValidGuildName(name)) {
    return RETVAL_GUILD.INVALID_NAME;
  }

  // A guild with this name already exists: names must stay unique regardless
  // of casing because the name is the database key
  for(let existing of this.guilds.keys()) {
    if(existing.toLowerCase() === name.toLowerCase()) {
      return RETVAL_GUILD.NAME_TAKEN;
    }
  }

  // The player is already in a guild
  if(this.playerMap.has(playerId)) {
    return RETVAL_GUILD.ALREADY_IN_GUILD;
  }

  // Stored in the same recased form a character name is stored in
  name = name.capitalizeWords();

  // Create a new guild with default settings
  let guild = new Guild({
    "name": name,
    "members": new Array(),
    "ranks": new Array("Guildmaster", "Vice Leader", "Senior", "Member", "Apprentice"),
    "invited": new Array(),
    "created": Date.now()
  });

  // Add as guild master
  this.addMember(guild, playerId, GuildRanks.GUILDMASTER);

  // Store the guild name
  this.guilds.set(name, guild);

  return RETVAL_GUILD.SUCCESS;

}

GuildSystem.prototype.getAllGuilds = function() {

  /*
   * GuildSystem.getAllGuilds
   * Returns all available guilds as an array for storing 
   */

  return Array.from(this.guilds.values());

}

GuildSystem.prototype.getGuild = function(name) {

  /*
   * GuildSystem.getGuild
   * Returns the guild with { name }, matched regardless of casing because guild names are unique on those terms
   */

  for(let [ existing, guild ] of this.guilds) {
    if(existing.toLowerCase() === name.toLowerCase()) {
      return guild;
    }
  }

  return null;

}

GuildSystem.prototype.inviteGuild = function(name, playerId) {

  /*
   * GuildSystem.inviteGuild
   * Invites a player to the guild
   */

  // Check own guild
  let guild = this.getPlayerGuild(playerId);

  // Does not exist
  if(guild === null) {
    return RETVAL_GUILD.NO_GUILD;
  }

  // Only guildmasters may invite
  if(guild.getRank(playerId) !== GuildRanks.GUILDMASTER) {
    return RETVAL_GUILD.NO_PERMISSION;
  }

  // Get the character identifier
  let characterId = gameServer.world.playerHandler.getPlayerIdByName(name);

  // Player does not exist 
  if(characterId === null) {
    return RETVAL_GUILD.PLAYER_NOT_FOUND;
  }

  // Cannot invite self
  if(characterId === playerId) {
    return RETVAL_GUILD.TARGET_SELF;
  }

  // Already member
  if(guild.isMember(characterId)) {
    return RETVAL_GUILD.ALREADY_MEMBER;
  }

  // Already invited
  if(guild.isInvited(characterId)) {
    return RETVAL_GUILD.ALREADY_INVITED;
  }

  // Invite
  guild.inviteMember(characterId);

  return RETVAL_GUILD.SUCCESS;

}


GuildSystem.prototype.kickGuild = function(name, playerId) {

  /*
   * GuildSystem.kickGuild
   * Kicks a player with name from the guild
   */

  // Check own guild
  let guild = this.getPlayerGuild(playerId);

  // Does not exist
  if(guild === null) {
    return RETVAL_GUILD.NO_GUILD;
  }

  // Only guildmasters may kick
  if(guild.getRank(playerId) !== GuildRanks.GUILDMASTER) {
    return RETVAL_GUILD.NO_PERMISSION;
  }

  let characterId = gameServer.world.playerHandler.getPlayerIdByName(name);

  // Player does not exist
  if(characterId === null) {
    return RETVAL_GUILD.PLAYER_NOT_FOUND;
  }

  // Cannot kick self
  if(characterId === playerId) {
    return RETVAL_GUILD.TARGET_SELF;
  }

  // Not member
  if(!guild.isMember(characterId)) {
    return RETVAL_GUILD.NOT_MEMBER;
  }

  this.removeMember(guild, characterId);

  return RETVAL_GUILD.SUCCESS;

}

GuildSystem.prototype.leaveGuild = function(playerId) {

  /*
   * GuildSystem.leaveGuild
   * Leaves the current guild
   */

  let guild = this.getPlayerGuild(playerId);

  // Not in a guild
  if(guild === null) {
    return RETVAL_GUILD.NO_GUILD;
  }

  // Disband if player is the only member
  if(guild.members.length === 1) {
    return this.disbandGuild(playerId);
  }

  // Guildmasters may not leave the guild
  if(guild.getRank(playerId) === GuildRanks.GUILDMASTER) {
    return RETVAL_GUILD.IS_GUILDMASTER;
  }

  this.removeMember(guild, playerId);

  return RETVAL_GUILD.SUCCESS;

}

GuildSystem.prototype.changeGuildRank = function(name, playerId, direction) {

  /*
   * GuildSystem.changeGuildRank
   * Changes the guild rank of a player in a particular direction
   */

  // Check own guild
  let guild = this.getPlayerGuild(playerId);

  // Does not exist
  if(guild === null) {
    return RETVAL_GUILD.NO_GUILD;
  }

  // Only guildmasters and leaders may change ranks
  let ownRank = guild.getRank(playerId);
  if(ownRank !== GuildRanks.GUILDMASTER && ownRank !== GuildRanks.VICELEADER) {
    return RETVAL_GUILD.NO_PERMISSION;
  }

  let characterId = gameServer.world.playerHandler.getPlayerIdByName(name);

  // Player does not exist 
  if(characterId === null) {
    return RETVAL_GUILD.PLAYER_NOT_FOUND;
  }

  // Not member
  if(!guild.isMember(characterId)) {
    return RETVAL_GUILD.NOT_MEMBER;
  }

  // Cannot promote/demote self
  if(characterId === playerId) {
    return RETVAL_GUILD.TARGET_SELF;
  }

  let currentRank = guild.getRank(characterId);

  // Promote or demote
  if(direction === 1) {
    if(ownRank >= currentRank - 1) {
      return RETVAL_GUILD.RANK_NOT_PERMITTED;
    }
    guild.promote(characterId);
  } else {
    if(currentRank <= ownRank) {
      return RETVAL_GUILD.RANK_NOT_PERMITTED;
    }
    guild.demote(characterId);
  }

  return RETVAL_GUILD.SUCCESS;

}

GuildSystem.prototype.changeGuildmaster = function(name, playerId) {

  /*
   * GuildSystem.changeGuildmaster
   * Sets the guildmaster to another player
   */

  // Check own guild
  let guild = this.getPlayerGuild(playerId);

  // Does not exist
  if(guild === null) {
    return RETVAL_GUILD.NO_GUILD;
  }

  // Only guildmasters may change guild master
  let ownRank = guild.getRank(playerId);
  if(ownRank !== GuildRanks.GUILDMASTER) {
    return RETVAL_GUILD.NO_PERMISSION;
  }

  let characterId = gameServer.world.playerHandler.getPlayerIdByName(name);

  // Player does not exist 
  if(characterId === null) {
    return RETVAL_GUILD.PLAYER_NOT_FOUND;
  }

  // Not member
  if(!guild.isMember(characterId)) {
    return RETVAL_GUILD.NOT_MEMBER;
  }

  // Cannot promote/demote self
  if(characterId === playerId) {
    return RETVAL_GUILD.TARGET_SELF;
  }

  // Demote self to viceleader, other to guildmaster. The guildhall is leased by the guild and
  // its holder is resolved as the current guildmaster, so it follows the leadership on its own
  guild.setRank(playerId, GuildRanks.VICELEADER);
  guild.setRank(characterId, GuildRanks.GUILDMASTER);

  return RETVAL_GUILD.SUCCESS;

}

GuildSystem.prototype.joinGuild = function(name, playerId) {

  /*
   * GuildSystem.joinGuild
   * Attempt to join a guild with { name }
   */

  // Player is already in a guild
  let playerGuild = this.getPlayerGuild(playerId);
  if(playerGuild !== null) {
    return RETVAL_GUILD.ALREADY_IN_GUILD;
  }

  // Get the guild
  let guild = this.getGuild(name);

  // Does not exist
  if(guild === null) {
    return RETVAL_GUILD.GUILD_NOT_FOUND;
  }

  // Not invited
  if(!guild.isInvited(playerId)) {
    return RETVAL_GUILD.NOT_INVITED;
  }

  // Always add the member as lowest possible rank
  this.addMember(guild, playerId, guild.ranks.length - 1); 

  return RETVAL_GUILD.SUCCESS;

}

export {
  GuildSystem,
  RETVAL_GUILD,
  GuildRanks
};
