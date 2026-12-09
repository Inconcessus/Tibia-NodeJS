import CONST from "#const/constants.json" with { "type": "json" };
import { Player } from "./player.js";
import { Position } from "../core/position.js";
import { Bed } from "../items/bed.js";
  
import { PlayerStatusPacket } from "../network/protocol.js";

const PlayerHandler = function(world) {

  /*
   * Class PlayerHandler
   * Wrapper for the player handler maintaining a cache
   */

  // Reference the gameworld
  this.world = world;

  // Map of characters that are online (name --> player)
  this.onlineMap = new Map();

  // Reference of player name --> identifiers and the other way around
  this.playerIdMap = new Map();
  this.playerNameMap = new Map();

  // Read existing characters from the database
  this.loadExistingPlayers();

}

PlayerHandler.prototype.createNewPlayer = function(gameSocket, data) {

  /*
   * PlayerHandler.createNewPlayer
   * Creates a new player and adds it to the game world
   */

  // Create the class that wraps the serialized data
  let player = new Player(data);

  // Suspend premium-only features before the player enters the world
  if(!player.isPremium()) {
    player.disablePremiumFeatures();
  }

  // Add this to the existing player map
  this.addExistingPlayer(player.getCharacterId(), player.getName());

  // Reset to temple with full health
  if(player.isDead()) {
    player.health = player.getHealthMax();
    data.position = player.templePosition;
  }

  data.position = this.resolveLoginPosition(player, data.position);

  // Find an available tile for the player
  let tile = this.world.findAvailableTile(player, data.position);

  // Get the temple position instead if null
  if(tile === null) {
    tile = this.world.getTileFromWorldPosition(player.templePosition);
  }

  // Still null after updating temple position
  if(tile === null) {
    return gameSocket.closeError("Invalid temple position; contact support.");
  }

  // Attempt to add the player to the position
  if(!this.world.creatureHandler.addCreatureToWorld(player, tile.getPosition())) {
    return gameSocket.closeError("An unexpected error occurred.");
  }

  // Attach a controller to the player socket handler
  player.socketHandler.attachController(gameSocket)

  // Add to the handler
  this.world.playerHandler.setPlayerOnline(player);

  // Sleeping
  this.wakeUp(data.sleep);

  player.sendLastVisitMessage(data.lastVisit);

}

PlayerHandler.prototype.resolveLoginPosition = function(player, position) {

  /*
   * PlayerHandler.resolveLoginPosition
   * Sends players saved on a no-logout tile back to their temple
   */

  let tile = this.world.getTileFromWorldPosition(position);

  if(tile !== null && tile.isNoLogoutZone()) {
    return player.getTemplePosition();
  }

  return position;

}

PlayerHandler.prototype.wakeUp = function(sleep) {

  /*
   * PlayerHandler.wakeUp
   * Wakes the player up from a bed if they were sleeping
   */

  if(sleep === null) {
    return;
  }

  // Change both sections of the bed
  for(let section of sleep.sections) {
    let tile = this.world.getTileFromWorldPosition(section.position);
    for(let item of tile.getItems()) {
      if(item instanceof Bed) {
        item.replace(gameServer.database.createThing(section.id));
      }
    }
  }

}

PlayerHandler.prototype.sendFriendlistPacket = function(player, online) {

  /*
   * PlayerHandler.sendFriendlistPacket
   * Goes over all online players and if the character is in the friendlist, inform of login
   */

  let packet = new PlayerStatusPacket(player.getName(), online);

  // Inform all connected players
  for(let other of this.getConnectedPlayers()) {
    if(other.friendlist.has(player.getCharacterId())) {
      other.write(packet);
    }
  }

}

PlayerHandler.prototype.removePlayerFromWorld = function(player) {
  
  /*
   * PlayerHandler.removePlayerFromWorld
   * Removes a player character from the world
   */

  // Remove reference to the player
  this.setPlayerOffline(player);
  
  // Eliminate from the game world
  this.world.creatureHandler.removeCreatureFromWorld(player);
  
}

PlayerHandler.prototype.getPlayerByName = function(name) {

  /*
   * PlayerHandler.getPlayerByName
   * Return the player (if online) by name
   */

  let normalizedName = name.toLowerCase();

  if(!this.isOnline(normalizedName)) {
    return null;
  }

  return this.onlineMap.get(normalizedName);

}

PlayerHandler.prototype.isOnline = function(name) {

  /*
   * PlayerHandler.isOnline
   * Returns true if a player with the name is online
   */

  return this.onlineMap.has(name.toLowerCase());

}

PlayerHandler.prototype.getConnectedPlayers = function() {

  /*
   * PlayerHandler.getConnectedPlayers
   * Returns an iterator of connected players
   */

  return this.onlineMap.values();

}

PlayerHandler.prototype.getNumberOfOnlinePlayers = function() {

  /*
   * PlayerHandler.getNumberOfOnlinePlayers
   * Returns the number of players that are currently online
   */

  return this.onlineMap.size;

}

PlayerHandler.prototype.setPlayerOffline = function(player) {

  /*
   * PlayerHandler.setPlayerOffline
   * Removes a player from the online list
   */

  this.onlineMap.delete(player.getName().toLowerCase());

  // Write logout packet
  this.sendFriendlistPacket(player, false);

  // Poff
  this.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.POFF);

}

PlayerHandler.prototype.doesPlayerExistByName = function(name) {

  /*
   * PlayerHandler.doesPlayerExistByName
   * Returns true if the player exists in the database (by name)
   */

  return this.playerNameMap.has(name.toLowerCase());

}

PlayerHandler.prototype.doesPlayerExistById = function(id) {

  /*
   * PlayerHandler.doesPlayerExistById
   * Returns true if the player exists in the database (by id)
   */

  return this.playerIdMap.has(id);
  
}

PlayerHandler.prototype.getPlayerNameById = function(id) {

  /*
   * PlayerHandler.getPlayerNameById
   * Returns the name of the player by character id
   */

  if(!this.doesPlayerExistById(id)) {
    return null;
  }

  return this.playerIdMap.get(id);

}

PlayerHandler.prototype.getPlayerIdByName = function(name) {

  /*
   * PlayerHandler.getPlayerIdByName
   * Returns the character id of the player by name
   */

  let normalizedName = name.toLowerCase();

  if(!this.doesPlayerExistByName(normalizedName)) {
    return null;
  }

  return this.playerNameMap.get(normalizedName);

}

PlayerHandler.prototype.setPlayerOnline = function(player) {

  /*
   * PlayerHandler.setPlayerOnline
   * Adds a player to the online list
   */

  this.onlineMap.set(player.getName().toLowerCase(), player);

  // Broadcast the new player login
  this.sendFriendlistPacket(player, true);

  // Teleport effect
  this.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

}

PlayerHandler.prototype.addExistingPlayer = function(id, name) {

  /*
   * PlayerHandler.addExistingPlayer
   * When a player logs in we haven't seen before add it
   */

  // A renamed character logging in leaves its old name in the reverse map: drop it first
  let previous = this.playerIdMap.get(id);

  if(previous !== undefined) {
    this.playerNameMap.delete(previous.toLowerCase());
  }

  // Both ways
  this.playerNameMap.set(name.toLowerCase(), id);
  this.playerIdMap.set(id, name);

}

PlayerHandler.prototype.loadExistingPlayers = function() {

  /*
   * PlayerHandler.loadExistingPlayers
   * Reads all existing players from the database and caches them in memory
   */

  // Memory cache of all the existing players name --> id and id --> name for quick lookup
  let existingPlayers = gameServer.sqliteDatabase.getExistingPlayers();

  for(let { id, name } of existingPlayers) {
    this.addExistingPlayer(id, name);
  }

}

export { PlayerHandler };
