import CONFIG from "#config" with { "type": "json" };

import fs from "node:fs";
import path from "node:path";

import { DatabaseSync, backup } from "node:sqlite";
import { WorldQueryManager } from "./query-manager-world.js";

const WorldDatabase = function(filename) {

  /*
   * Class WorldDatabase
   * Wrapper for world databases (sqlite3)
   */

  this.filename = filename;
  this.filepath = path.join(CONFIG.DATABASE.DIRECTORY, this.filename);

  // Reference to the single backup that may be in flight
  this.backupPromise = null;

  // Make sure database directories exists
  fs.mkdirSync(CONFIG.DATABASE.DIRECTORY, { "recursive": true });

  // In-memory database restored from disk
  this.db = new DatabaseSync(":memory:");

  this.loadDatabase(this.filepath);

  // All prepared statements: must come after the schema is available
  this.queryManager = new WorldQueryManager(this.db);

}

WorldDatabase.prototype.loadDatabase = function(filepath) {

  /*
   * WorldDatabase.loadDatabase
   * Loads or initializes a new sqlite database
   */

  // Already exists read it to memory
  if(fs.existsSync(this.filepath)) {
    console.log(`Loading existing database from file ${filepath}`);
    this.db.deserialize(fs.readFileSync(this.filepath));
  } else {
    console.log(`Creating new database at ${filepath}`);
    this.insertDatabaseSchema();
  }

}

WorldDatabase.prototype.insertDatabaseSchema = function() {

  /*
   * WorldDatabase.insertDatabaseSchema
   * Creates the database and tables as defined in the .sql
   */

  let filepath = path.join("sql", "world.sql");
  let schema = fs.readFileSync(filepath, "utf8");

  this.db.exec(schema);

  console.log(`Database schema ${filepath} has been initialized.`);

}

WorldDatabase.prototype.transaction = function(scope) {

  /*
   * WorldDatabase.transaction
   * Runs scope inside a single transaction, rolling back and rethrowing on failure
   */

  this.db.exec("BEGIN TRANSACTION");

  try {
    let result = scope();
    this.db.exec("COMMIT");
    return result;
  } catch(error) {
    this.db.exec("ROLLBACK");
    throw error;
  }

}

WorldDatabase.prototype.addMailMultiple = function(characterId, items) {

  /*
   * WorldDatabase.addMailMultiple
   * Adds mail to the recipients inbox while they are offline
   */

  try {
    this.transaction(() => {
      for(const item of items) {
        this.queryManager.addMailQuery.run(JSON.stringify(item), characterId);
      }
    });
  } catch(error) {
    console.error(error);
  }

}

WorldDatabase.prototype.addMailAll = function(item, excludedIds) {

  /*
   * WorldDatabase.addMailAll
   * Adds serialized mail to the inbox of every character but the excluded ones and returns how many received it
   */

  try {
    return this.queryManager.addMailAllQuery.run(item, JSON.stringify(excludedIds)).changes;
  } catch(error) {
    console.error(error);
    return 0;
  }

}

WorldDatabase.prototype.addDeath = function(player, killer) {

  /*
   * WorldDatabase.addDeath
   * Records the death of a character in the log, killed by { killer } (null when unattributed)
   */

  this.queryManager.addDeathQuery.run(player.getCharacterId(), player.getLevel(), killer);

}

WorldDatabase.prototype.writeCharacters = function(players) {

  /*
   * WorldDatabase.writeCharacters
   * Writes every passed character assuming a surrounding transaction
   */

  for(const player of players) {
    this.queryManager.saveCharacterQuery.run(player.getCharacterId(), JSON.stringify(player));
  }

}

WorldDatabase.prototype.saveCharacter = function(player) {

  /*
   * WorldDatabase.saveCharacter
   * Saves a single character in an all-or-nothing transaction (e.g., on logout)
   */

  try {
    this.transaction(() => this.writeCharacters([ player ]));
  } catch(error) {
    console.error(error);
  }

};

WorldDatabase.prototype.loadHouses = function() {

  /*
   * WorldDatabase.loadHouses
   * Queries for all house information from the sqlite3 database
   */

  return this.queryManager.loadHousesQuery.all();

}

WorldDatabase.prototype.loadGuilds = function() {

  /*
   * WorldDatabase.loadGuilds
   * Queries for all guild information from the sqlite3 database
   */

  return this.queryManager.loadGuildsQuery.all();

}

WorldDatabase.prototype.writeGuilds = function(guilds) {

  /*
   * WorldDatabase.writeGuilds
   * Writes every guild and drops those disbanded
   */

  let persisted = this.queryManager.guildNamesQuery.all();

  let current = new Set();

  for(let guild of guilds) {
    this.queryManager.saveGuildQuery.run(guild.name, JSON.stringify(guild));
    current.add(guild.name);
  }

  // Remove guilds that no longer exist (e.g., disbanded)
  for(let { name } of persisted) {
    if(!current.has(name)) {
      this.queryManager.deleteGuildQuery.run(name);
    }
  }

}

WorldDatabase.prototype.writeHouses = function(houses) {

  /*
   * WorldDatabase.writeHouses
   * Writes every owned house and drops those no longer owned
   */

  let persisted = this.queryManager.houseIdsQuery.all();

  let owned = new Set();

  for(let house of houses) {

    if(!house.isOwned()) {
      continue;
    }

    this.queryManager.saveHouseQuery.run(house.id, JSON.stringify(house));
    owned.add(house.id);

  }

  // Remove houses that are no longer owned (e.g., evicted)
  for(let { id } of persisted) {
    if(!owned.has(id)) {
      this.queryManager.deleteHouseQuery.run(id);
    }
  }

};

WorldDatabase.prototype.getExistingPlayers = function() {

  /*
   * WorldDatabase.getExistingPlayers
   * Returns ALL the existing players in the database to cache lookups
   */

  return this.queryManager.existingPlayersQuery.all();

}

WorldDatabase.prototype.backup = function() {

  /*
   * WorldDatabase.backup
   * Saves the world state and flushes the in-memory database to disk
   */

  // A backup is still in flight: never write the database file concurrently
  if(this.backupPromise !== null) {
    return this.backupPromise;
  }

  console.log(`Flushing memory database to disk at ${this.filepath}`);

  // Atomic capture of the whole world
  try {
    this.transaction(() => {
      this.writeCharacters(gameServer.world.playerHandler.getConnectedPlayers());
      this.writeHouses(gameServer.world.houseSystem.getAllHouses());
      this.writeGuilds(gameServer.world.guildSystem.getAllGuilds());
      this.writeStorage(gameServer.world.storageSystem);
    });
  } catch(error) {
    console.error("Aborting world snapshot: the atomic capture failed; no partial state was written to disk.", error);
    return Promise.resolve();
  }

  // Keep a reference to the in-flight backup and release it when it settles
  this.backupPromise = this.flushToDisk().finally(() => this.backupPromise = null);

  return this.backupPromise;

}

WorldDatabase.prototype.flushToDisk = async function() {

  /*
   * WorldDatabase.flushToDisk
   * Serializes the memory database to a temp file
   */

  let filepath = `${this.filepath}.tmp`;

  // A crash halfway through the write leaves the previous database file untouched
  await backup(this.db, filepath);

  // Preserve the current snapshot under a timestamped name. A hardlink adds a second
  await this.archiveSnapshot();

  // The atomic swap
  await fs.promises.rename(filepath, this.filepath);

  await this.pruneBackups();

}

WorldDatabase.prototype.archiveSnapshot = async function() {

  /*
   * WorldDatabase.archiveSnapshot
   * Hardlinks the live database file to a timestamped backup name
   */

  // The first flush of a fresh world has no live file to preserve yet
  try {
    await fs.promises.link(this.filepath, this.backupFilepath());
  } catch(error) {
    if(error.code !== "ENOENT") {
      throw error;
    }
  }

}

WorldDatabase.prototype.backupFilepath = function() {

  /*
   * WorldDatabase.backupFilepath
   * Returns a filesystem-safe, lexicographically sortable timestamped backup path
   */

  let stamp = new Date().toISOString().replaceAll(":", "-").replaceAll(".", "-");

  return `${this.filepath}.${stamp}.bak`;

}

WorldDatabase.prototype.pruneBackups = async function() {

  /*
   * WorldDatabase.pruneBackups
   * Deletes the oldest timestamped backups beyond the configured retention count
   */

  let prefix = `${this.filename}.`;

  // A lexicographic sort of the sortable timestamps leaves the newest backups last
  let names = await fs.promises.readdir(CONFIG.DATABASE.DIRECTORY);
  let backups = names.filter((name) => name.startsWith(prefix) && name.endsWith(".bak")).sort();

  let stale = backups.slice(0, Math.max(0, backups.length - CONFIG.DATABASE.BACKUP_COUNT));

  await Promise.all(stale.map((name) => fs.promises.rm(path.join(CONFIG.DATABASE.DIRECTORY, name), { "force": true })));

}

WorldDatabase.prototype.close = async function() {

  /*
   * WorldDatabase.close
   * Closes the connection to the database
   */

  console.log(`Closing the sqlite database at ${this.filepath}`);

  // Wait for an interval backup that is still in flight before starting the final one
  if(this.backupPromise !== null) {
    await this.backupPromise.catch(console.error);
  }

  // The final backup contains the latest world state
  await this.backup();

  this.db.close();

}

WorldDatabase.prototype.writeStorage = function(permanent) {

  /*
   * WorldDatabase.writeStorage
   * Writes global world storage, assuming a surrounding transaction so a failure rolls back with the capture
   */

  this.queryManager.saveStorageQuery.run(JSON.stringify(permanent));

}

WorldDatabase.prototype.loadStorage = function() {

  /*
   * WorldDatabase.loadStorage
   * Loads world global storage from the database
   */

  let data = this.queryManager.loadStorageQuery.get();

  if(data === undefined) {
    return new Array();
  }

  return JSON.parse(data.data);

}

WorldDatabase.prototype.getCharacter = function(characterId) {

  /*
   * WorldDatabase.getCharacter
   * Returns the character for a specific account
   */

  let character = this.queryManager.characterQuery.get(characterId);

  // A query that matched no row answers undefined
  if(character === undefined) {
    return null;
  }

  return character;

}

export { WorldDatabase };
