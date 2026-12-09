import { FriendlistPacket } from "../network/protocol.js";

const Friendlist = function(player, friends) {

  /*
   * Class Friendlist
   * Wrapper for a characters friendlist that stores friends by character identifier so a rename can never break an entry
  */

  this.player = player;
  // A character saved before the friendlist existed has none
  if(friends === undefined) {
    friends = new Array();
  }

  this.friends = new Set(friends);

}

Friendlist.prototype.has = function(characterId) {

  /*
   * Friendlist.has
   * Returns true if the character with the identifier is in the friendlist
   */

  return this.friends.has(characterId);

}

Friendlist.prototype.remove = function(name) {

  /*
   * Friendlist.remove
   * Removes a character from the friendlist by its name
   */

  if(name === null) {
    return;
  }

  let characterId = gameServer.world.playerHandler.getPlayerIdByName(name);

  if(characterId === null || !this.friends.has(characterId)) {
    return;
  }

  this.friends.delete(characterId);
  this.player.write(new FriendlistPacket(this));

}

Friendlist.prototype.add = function(name) {

  /*
   * Friendlist.add
   * Adds a character to the friendlist by resolving the passed name to its character identifier once
   */

  const MAXIMUM_NUMBER_FRIENDS = 100;

  if(name === null) {
    return;
  }

  let characterId = gameServer.world.playerHandler.getPlayerIdByName(name);

  // Does not exist
  if(characterId === null) {
    return this.player.sendCancelMessage("A player with this name does not exist.");
  }

  if(characterId === this.player.getCharacterId()) {
    return this.player.sendCancelMessage("You cannot add yourself.");
  }

  // Already exists
  if(this.friends.has(characterId)) {
    return;
  }

  // Maximum friends
  if(this.friends.size >= MAXIMUM_NUMBER_FRIENDS) {
    return this.player.sendCancelMessage("You have too many friends.");
  }

  // Add
  this.friends.add(characterId);
  this.player.write(new FriendlistPacket(this));

}

Friendlist.prototype.getFriends = function() {

  /*
   * Friendlist.getFriends
   * Returns the character identifiers of the friends
   */

  return this.friends;

}

Friendlist.prototype.getOnlineStatus = function() {

  /*
   * Friendlist.getOnlineStatus
   * Returns the name and online status of each friend that still resolves to a name
   */

  let playerHandler = gameServer.world.playerHandler;

  return Array.from(this.getFriends()).map(function(characterId) {

    let name = playerHandler.getPlayerNameById(characterId);
    let online = name !== null && playerHandler.isOnline(name);

    return { online, name };

  }).filter(friend => friend.name !== null);

}

Friendlist.prototype.toJSON = function() {

  /*
   * Friendlist.toJSON
   * Serializes the friendlist to JSON as the stored character identifiers
   */

  return Array.from(this.getFriends());

}

export { Friendlist };
