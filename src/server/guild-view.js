const GuildView = function(data, memberNames, guildhall = null) {

  /*
   * Class GuildView
   * The public view of one guild: its identity and its roster, with every member identifier
   * resolved to a name by the server. Invitations are internal and never leave here
   */

  this.data = data;

  // Map of character identifier to the name it belongs to, filled by the server
  this.memberNames = memberNames;

  // The name of the guildhall the guild leases, or null when it has none
  this.guildhall = guildhall;

}

GuildView.prototype.resolveName = function(playerId) {

  /*
   * GuildView.resolveName
   * Returns the name of a member, or null when the identifier names no character
   */

  if(!this.memberNames.has(playerId)) {
    return null;
  }

  return this.memberNames.get(playerId);

}

GuildView.prototype.getGuildmaster = function() {

  /*
   * GuildView.getGuildmaster
   * Returns the name of the member that holds the highest rank, or null when the guild has none
   */

  for(let member of this.data.members) {
    if(member.rank === 0) {
      return this.resolveName(member.playerId);
    }
  }

  return null;

}

GuildView.prototype.getRankTitle = function(rank) {

  /*
   * GuildView.getRankTitle
   * Returns the title of a rank index, or null when the guild has no such rank
   */

  if(!Array.isArray(this.data.ranks) || rank < 0 || rank >= this.data.ranks.length) {
    return null;
  }

  return this.data.ranks[rank];

}

GuildView.prototype.describeMember = function(member) {

  /*
   * GuildView.describeMember
   * Returns the public view of one member: its resolved name, its rank, and its guild nickname
   */

  return new Object({
    "name": this.resolveName(member.playerId),
    "rank": this.getRankTitle(member.rank),
    "rankIndex": member.rank,
    "nickname": member.nickname,
    "joined": member.joined
  });

}

GuildView.prototype.getMembers = function() {

  /*
   * GuildView.getMembers
   * Returns the roster ordered by rank, highest first, then by name
   */

  let members = this.data.members.map(this.describeMember.bind(this));

  return members.sort(function(a, b) {

    if(a.rankIndex !== b.rankIndex) {
      return a.rankIndex - b.rankIndex;
    }

    return String(a.name).localeCompare(String(b.name));

  });

}

GuildView.prototype.toJSON = function() {

  /*
   * GuildView.toJSON
   * Returns the full public view a guild page shows for one guild
   */

  return new Object({
    "name": this.data.name,
    "created": this.data.created,
    "ranks": this.data.ranks,
    "guildmaster": this.getGuildmaster(),
    "guildhall": this.guildhall,
    "memberCount": this.data.members.length,
    "members": this.getMembers()
  });

}

export { GuildView };
