const GuildMember = function(data) {

  /*
   * Class GuildMember
   * Wrapper for a guild member
   */

  this.playerId = data.playerId;
  this.rank = data.rank;
  this.joined = data.joined;
  this.nickname = data.nickname ?? null;

}

GuildMember.prototype.isGuildmaster = function() {

  /*
   * GuildMember.isGuildmaster
   * Returns true if the member holds the highest rank of the guild
   */

  return this.getRank() === 0;

}

GuildMember.prototype.getRank = function() {

  /*
   * GuildMember.getRank
   * Returns the rank of the guild member
   */

  return this.rank;

}

GuildMember.prototype.setRank = function(rank) {

  /*
   * GuildMember.setRank
   * Sets the rank of a guild member
   */

  // Clamp it between possible values
  return this.rank = rank;

}

GuildMember.prototype.getNickname = function() {

  /*
   * GuildMember.getNickname
   * Returns the optional guild nickname of the member
   */

  return this.nickname;

}

GuildMember.prototype.setNickname = function(nickname) {

  /*
   * GuildMember.setNickname
   * Sets or clears the guild nickname of the member
   */

  if(nickname !== null && typeof nickname !== "string") {
    return;
  }

  this.nickname = nickname;

}

GuildMember.prototype.getCharacterId = function() {

  /*
   * GuildMember.getCharacterId
   * Returns the identifier of the character
   */

  return this.playerId;

}

GuildMember.prototype.toJSON = function() {

  /*
   * GuildMember.toJSON
   * Serializes the member to JSON
   */

  return new Object({
    "playerId": this.playerId,
    "rank": this.rank,
    "joined": this.joined,
    "nickname": this.nickname
  });

}

export { GuildMember }
