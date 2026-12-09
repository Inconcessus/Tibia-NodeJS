import { IgnorelistPacket } from "../network/protocol.js";

const Ignorelist = function(player, ignored) {

  /*
   * Class Ignorelist
   * Wrapper for the characters ignored by a player, stored by character identifier so a rename can never escape an ignore
  */

  this.player = player;
  // A character saved before the ignorelist existed has none
  if(ignored === undefined) {
    ignored = new Array();
  }

  this.ignored = new Set(ignored);

}

Ignorelist.prototype.has = function(characterId) {

  /*
   * Ignorelist.has
   * Returns true if the character with the identifier is ignored
   */

  return this.ignored.has(characterId);

}

Ignorelist.prototype.remove = function(name) {

  /*
   * Ignorelist.remove
   * Removes a character from the ignore list by its name
   */

  if(name === null) {
    return;
  }

  let characterId = gameServer.world.playerHandler.getPlayerIdByName(name);

  if(characterId === null || !this.ignored.has(characterId)) {
    return;
  }

  this.ignored.delete(characterId);
  this.player.write(new IgnorelistPacket(this));

}

Ignorelist.prototype.add = function(name) {

  /*
   * Ignorelist.add
   * Adds a character to the ignore list by resolving the passed name to its character identifier once
   */

  const MAXIMUM_NUMBER_IGNORED = 100;

  if(name === null) {
    return;
  }

  let characterId = gameServer.world.playerHandler.getPlayerIdByName(name);

  // Does not exist
  if(characterId === null) {
    return this.player.sendCancelMessage("A player with this name does not exist.");
  }

  if(characterId === this.player.getCharacterId()) {
    return this.player.sendCancelMessage("You cannot ignore yourself.");
  }

  // Already exists
  if(this.ignored.has(characterId)) {
    return;
  }

  // Maximum ignored characters
  if(this.ignored.size >= MAXIMUM_NUMBER_IGNORED) {
    return this.player.sendCancelMessage("You are ignoring too many players.");
  }

  // Add
  this.ignored.add(characterId);
  this.player.write(new IgnorelistPacket(this));

}

Ignorelist.prototype.getIgnored = function() {

  /*
   * Ignorelist.getIgnored
   * Returns the names of the ignored characters that still resolve to a name
   */

  let playerHandler = gameServer.world.playerHandler;

  return Array.from(this.ignored)
    .map(characterId => playerHandler.getPlayerNameById(characterId))
    .filter(name => name !== null);

}

Ignorelist.prototype.toJSON = function() {

  /*
   * Ignorelist.toJSON
   * Serializes the ignore list to JSON as the stored character identifiers
   */

  return Array.from(this.ignored);

}

export { Ignorelist };
