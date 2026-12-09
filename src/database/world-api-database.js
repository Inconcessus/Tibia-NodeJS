import fs from "node:fs";

import { DatabaseSync } from "node:sqlite";
import { WorldApiQueryManager } from "./world-api-query-manager.js";

const WorldApiDatabase = function(filepath) {

  /*
   * Class WorldApiDatabase
   * Read-only view of a world database file that the game server owns and writes
   */

  this.filepath = filepath;

  // Assigned when a snapshot is opened
  this.db = null;
  this.queryManager = null;

  // The identity of the snapshot that is currently open, or null when none is
  this.identity = null;

}

WorldApiDatabase.prototype.getIdentity = function() {

  /*
   * WorldApiDatabase.getIdentity
   * Returns a token that changes whenever the database file becomes a different snapshot
   */

  // The game server persists by writing a temporary file and renaming it over this path
  let stats = null;

  try {
    stats = fs.statSync(this.filepath);
  } catch(error) {
    return null;
  }

  return `${stats.ino}:${stats.mtimeMs}`;

}

WorldApiDatabase.prototype.refresh = function() {

  /*
   * WorldApiDatabase.refresh
   * Opens the latest snapshot when the file has been replaced since it was last opened
   */

  let identity = this.getIdentity();

  // The world has not written its database yet: nothing can be served
  if(identity === null) {
    this.close();
    return false;
  }

  // The open handle already points at the current snapshot
  if(identity === this.identity) {
    return true;
  }

  this.open(identity);

  return true;

}

WorldApiDatabase.prototype.open = function(identity) {

  /*
   * WorldApiDatabase.open
   * Opens the snapshot behind the file read-only and prepares the statements against it
   */

  // Never hold two handles at once: the previous snapshot is released first
  this.close();

  this.db = new DatabaseSync(this.filepath, { "readOnly": true });
  this.queryManager = new WorldApiQueryManager(this.db);
  this.identity = identity;

}

WorldApiDatabase.prototype.isAvailable = function() {

  /*
   * WorldApiDatabase.isAvailable
   * Returns whether the world has written a snapshot the API can read
   */

  return this.getIdentity() !== null;

}

WorldApiDatabase.prototype.getGuilds = function() {

  /*
   * WorldApiDatabase.getGuilds
   * Returns the stored document of every guild, or null when no snapshot is available
   */

  if(!this.refresh()) {
    return null;
  }

  return this.queryManager.guildsQuery.all().map(row => JSON.parse(row.data));

}

WorldApiDatabase.prototype.getGuildByName = function(name) {

  /*
   * WorldApiDatabase.getGuildByName
   * Returns the stored document of a single guild, or null when no such guild exists
   */

  if(!this.refresh()) {
    return null;
  }

  let row = this.queryManager.guildQuery.get(name);

  // A query that matched no row answers undefined
  if(row === undefined) {
    return null;
  }

  return JSON.parse(row.data);

}

WorldApiDatabase.prototype.getHouses = function() {

  /*
   * WorldApiDatabase.getHouses
   * Returns the stored lease of every owned house, or null when no snapshot is available
   */

  if(!this.refresh()) {
    return null;
  }

  // Only owned houses are persisted; the available ones live only in the static catalog
  return this.queryManager.housesQuery.all().map(row => JSON.parse(row.data));

}

WorldApiDatabase.prototype.getHouse = function(id) {

  /*
   * WorldApiDatabase.getHouse
   * Returns the stored lease of a single house, or null when the house is not owned
   */

  if(!this.refresh()) {
    return null;
  }

  let row = this.queryManager.houseQuery.get(id);

  // A missing row is not an error: it means the house currently has no tenant
  if(row === undefined) {
    return null;
  }

  return JSON.parse(row.data);

}

WorldApiDatabase.prototype.getRecentDeaths = function(limit) {

  /*
   * WorldApiDatabase.getRecentDeaths
   * Returns the most recent deaths across the world, or null when no snapshot is available
   */

  if(!this.refresh()) {
    return null;
  }

  return this.queryManager.recentDeathsQuery.all(limit);

}

WorldApiDatabase.prototype.getCharacterDeaths = function(characterId, limit) {

  /*
   * WorldApiDatabase.getCharacterDeaths
   * Returns the most recent deaths of a single character, or null when no snapshot is available
   */

  if(!this.refresh()) {
    return null;
  }

  return this.queryManager.characterDeathsQuery.all(characterId, limit);

}

WorldApiDatabase.prototype.getCharacterNameById = function(characterId) {

  /*
   * WorldApiDatabase.getCharacterNameById
   * Returns the name a character identifier belongs to, or null when it names no character
   */

  if(!this.refresh()) {
    return null;
  }

  let row = this.queryManager.characterNameQuery.get(characterId);

  if(row === undefined) {
    return null;
  }

  return row.name;

}

WorldApiDatabase.prototype.getCharacterByName = function(name) {

  /*
   * WorldApiDatabase.getCharacterByName
   * Returns the stored document of a single character, or null when no such character exists
   */

  if(!this.refresh()) {
    return null;
  }

  let character = this.queryManager.characterByNameQuery.get(name);

  // A query that matched no row answers undefined
  if(character === undefined) {
    return null;
  }

  return character;

}

WorldApiDatabase.prototype.getCharacters = function() {

  /*
   * WorldApiDatabase.getCharacters
   * Returns the stored document of every listed character, or null when no snapshot is available
   */

  if(!this.refresh()) {
    return null;
  }

  return this.queryManager.charactersQuery.all();

}

WorldApiDatabase.prototype.getOwnedHouseIds = function(characterId) {

  /*
   * WorldApiDatabase.getOwnedHouseIds
   * Returns the identifiers of every house a character owns, personal house and guildhall alike
   */

  if(!this.refresh()) {
    return new Array();
  }

  let rows = this.queryManager.ownedHousesQuery.all(characterId);

  return rows.map(row => row.id);

}

WorldApiDatabase.prototype.getGuildhallId = function(guildName) {

  /*
   * WorldApiDatabase.getGuildhallId
   * Returns the catalog identifier of the guildhall a guild leases, or null when it leases none
   */

  if(!this.refresh()) {
    return null;
  }

  let row = this.queryManager.guildhallByGuildQuery.get(guildName);

  if(row === undefined) {
    return null;
  }

  return row.id;

}

WorldApiDatabase.prototype.getMemberGuild = function(characterId) {

  /*
   * WorldApiDatabase.getMemberGuild
   * Returns the stored guild a character is a member of, or null when it is in none
   */

  if(!this.refresh()) {
    return null;
  }

  let row = this.queryManager.memberGuildQuery.get(characterId);

  if(row === undefined) {
    return null;
  }

  return JSON.parse(row.data);

}

WorldApiDatabase.prototype.getCharacterCount = function() {

  /*
   * WorldApiDatabase.getCharacterCount
   * Returns the number of characters that appear in the public listing
   */

  if(!this.refresh()) {
    return null;
  }

  return this.queryManager.characterCountQuery.get().total;

}

WorldApiDatabase.prototype.close = function() {

  /*
   * WorldApiDatabase.close
   * Releases the open snapshot handle
   */

  if(this.db === null) {
    return;
  }

  this.db.close();

  this.db = null;
  this.queryManager = null;
  this.identity = null;

}

export { WorldApiDatabase };
