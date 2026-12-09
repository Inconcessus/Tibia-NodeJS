import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { GuildMember } from "./guild-member.js";
import { GlobalChannel } from "../communication/channel-global.js";
import { Guildhall } from "./guildhall.js";

const Guild = function(data) {

  /*
   * Class Guild
   * Wrapper for the guild
   */

  this.name = data.name;
  this.members = data.members.map(x => new GuildMember(x));
  this.ranks = data.ranks;
  this.invited = new Set(data.invited);
  this.created = data.created;

  // Guild channel
  this.channel = new GlobalChannel(CONST.CHANNEL.GUILD, "Guild " + this.name);

}

Guild.prototype.getChannel = function() {

  /*
   * Guild.getChannel
   * Returns the guild channel
   */

  return this.channel;

}

Guild.prototype.getName = function() {

  /*
   * Guild.getName
   * Returns the guild name
   */

  return this.name;

}

Guild.prototype.isMember = function(playerId) {

  /*
   * Guild.isMember
   * Returns true if the player is a member of the guild
   */

  return this.getRank(playerId) !== null;

}

Guild.prototype.getGuildmaster = function() {

  /*
   * Guild.getGuildmaster
   * Returns the member that is the guildmaster or null when the guild has none
   */

  for(let member of this.members) {
    if(member.isGuildmaster()) {
      return member;
    }
  }

  return null;

}

Guild.prototype.getMembers = function() {

  /*
   * Guild.getMembers
   * Returns the members of the guild
   */

  return this.members;

}

Guild.prototype.getRanks = function() {

  /*
   * Guild.getRanks
   * Returns the names of the ranks in hierarchical order
   */

  return Array.from(this.ranks);

}

Guild.prototype.setRankName = function(rank, name) {

  /*
   * Guild.setRankName
   * Sets the display name of an existing guild rank
   */

  if(!Number.isInteger(rank) || rank < 0 || rank >= this.ranks.length || typeof name !== "string") {
    return;
  }

  this.ranks[rank] = name;

}

Guild.prototype.getNickname = function(playerId) {

  /*
   * Guild.getNickname
   * Returns the guild nickname of a member or null
   */

  for(let member of this.members) {
    if(member.getCharacterId() === playerId) {
      return member.getNickname();
    }
  }

  return null;

}

Guild.prototype.setNickname = function(playerId, nickname) {

  /*
   * Guild.setNickname
   * Sets or clears the guild nickname of a member
   */

  for(let member of this.members) {
    if(member.getCharacterId() === playerId) {
      return member.setNickname(nickname);
    }
  }

}

Guild.prototype.setRank = function(playerId, rank) {

  /*
   * Guild.setRank
   * Sets the rank of the member with the passed character identifier
   */

  if(!Number.isInteger(rank) || rank < 0 || rank >= this.ranks.length) {
    return;
  }

  for(let member of this.members) {
    if(member.getCharacterId() === playerId) {
      return member.setRank(rank);
    }
  }

}

Guild.prototype.promote = function(playerId) {

  /*
   * Guild.promote
   * Promotes the rank of the player
   */

  return this.setRank(playerId, (this.getRank(playerId) - 1).clamp(0, this.ranks.length - 1));

}

Guild.prototype.demote = function(playerId) {

  /*
   * Guild.demote
   * Demotes the rank of the player
   */

  return this.setRank(playerId, (this.getRank(playerId) + 1).clamp(0, this.ranks.length - 1));

}

Guild.prototype.getRank = function(playerId) {

  /*
   * Guild.getRank
   * Returns the rank of a player in the guild
   */

  for(let member of this.members) {
    if(member.getCharacterId() === playerId) {
      return member.rank;
    }
  }

  return null;

}

Guild.prototype.getTitle = function(playerId) {

  /*
   * Guild.getTitle
   * Returns the rank title of a player in the guild 
   */

  let rank = this.getRank(playerId);

  if(rank === null) {
    return null;
  }

  return this.ranks[rank];

}

Guild.prototype.canOwnGuildhall = function() {

  /*
   * Guild.canOwnGuildhall
   * Returns true if there are at least five members
   */

  return this.getMembers().length >= CONFIG.WORLD.GUILDS.REQUIRED_MEMBERS_GUILDHALL;

}

Guild.prototype.getGuildhall = function() {

  /*
   * Guild.getGuildhall
   * Returns the guildhall the guild leases, or null when it leases none. The lease is recorded in
   * the house system keyed by guild name, so the guild holds no pointer of its own
   */

  return gameServer.world.houseSystem.getGuildhall(this.getName());

}

Guild.prototype.disband = function() {

  /*
   * Guild.disband
   * Evicts the owned guildhall when the guild is disbanded
   */

  let guildhall = this.getGuildhall();

  if(guildhall === null) {
    return;
  }

  return gameServer.world.houseSystem.removeHouseOwner(guildhall.getId());

}

Guild.prototype.removeMember = function(playerId) {

  /*
   * Guild.removeMember
   * Removes a member from the guild
   */

  // Filter
  this.members = this.members.filter(member => member.getCharacterId() !== playerId);

  let guildhall = this.getGuildhall();

  // Kick from hall and drop any personal access the member was granted beyond guild membership
  if(guildhall !== null) {
    guildhall.evictPlayer(playerId);
    guildhall.revokeAccess(playerId);
  }

}

Guild.prototype.addMember = function(playerId, rank) {

  /*
   * Guild.addMember
   * Adds a member with { rank } to the guild
   */

  let joined = Date.now();

  // Reference to the character identifier
  this.members.push(new GuildMember({ playerId, rank, joined }));

  // If invited remove
  this.invited.delete(playerId);

}

Guild.prototype.isInvited = function(playerId) {

  /*
   * Guild.isInvited
   * Returns true if the player is invited
   */

  return this.invited.has(playerId);

}

Guild.prototype.inviteMember = function(playerId) {

  /*
   * Guild.inviteMember
   * Invites a member to the guild
   */

  this.invited.add(playerId);

}

Guild.prototype.toJSON = function() {

  /*
   * Guild.toJSON
   * Serializes the class to JSON
   */

  return new Object({
    "name": this.name,
    "members": this.members,
    "ranks": this.ranks,
    "invited": Array.from(this.invited),
    "created": this.created
  });

}

export { Guild };
