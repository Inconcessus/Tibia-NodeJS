import CONFIG from "#config-login" with { "type": "json" };

import bcrypt from "bcryptjs";
import fs from "node:fs";
import path from "node:path";

import { randomBytes } from "node:crypto";
import { DatabaseSync, backup } from "node:sqlite";
import { LoginQueryManager } from "./query-manager-login.js";
import { ROLES } from "../player/roles.js";

const LoginDatabase = function() {

  /*
   * Class LoginDatabase
   * Wrapper for the account database
   */

  this.filename = CONFIG.DATABASE.FILENAME;
  this.filepath = path.join(CONFIG.DATABASE.DIRECTORY, this.filename);

  // Reference to the single backup that may be in flight
  this.backupPromise = null;

  if(CONFIG.SERVER.SALT_ROUNDS < 10) {
    console.warn("Bcrypt salt rounds are less than 10. This is a security vulnerability in production environments.");
  }

  // What a password is compared against when the account does not exist
  this.dummyPasswordHash = bcrypt.hashSync(randomBytes(32).toString("hex"), CONFIG.SERVER.SALT_ROUNDS);

  // Create the database folder
  fs.mkdirSync(CONFIG.DATABASE.DIRECTORY, { "recursive": true });

  this.loadDatabase(this.filepath);

  // All prepared statements: must come after the schema is available
  this.queryManager = new LoginQueryManager(this.db);

}

LoginDatabase.prototype.loadDatabase = function(filepath) {

  /*
   * LoginDatabase.loadDatabase
   * Loads or initializes a new sqlite database
   */

  if(!fs.existsSync(filepath)) {
    console.log(`Creating new database at ${filepath}`);
    this.db = new DatabaseSync(filepath);
    this.insertDatabaseSchema();
  } else {
    console.log(`Loading existing database from file ${filepath}`);
    this.db = new DatabaseSync(filepath);
  }

}

LoginDatabase.prototype.insertDatabaseSchema = function() {

  /*
   * LoginDatabase.insertDatabaseSchema
   * Creates the database and tables as defined in the .sql
   */

  let filepath = path.join("sql", "login.sql");

  // Read the schema definitions
  let schema = fs.readFileSync(filepath, "utf8");

  this.db.exec(schema);

  console.log(`Database schema ${filepath} has been initialized.`);

}

LoginDatabase.prototype.createCharacter = function(accountId, queryObject, role = ROLES.NONE) {

  /*
   * LoginDatabase.createCharacter
   * Creates a new character for an account
   */

  // Recased in place: the caller reports back the name that was actually stored
  queryObject.name = queryObject.name.capitalizeWords();

  // Insert in to the database (may conflict)
  try {
    this.queryManager.createCharacterQuery.run(
      accountId,
      queryObject.world,
      queryObject.name,
      queryObject.sex,
      role
    );
  } catch(error) {
    return error.errcode;
  }

  return null;

}

LoginDatabase.prototype.countCharacters = function(accountId) {

  /*
   * LoginDatabase.countCharacters
   * Returns the number of characters an account currently holds
   */

  return this.queryManager.countCharactersByAccountQuery.get(accountId).total;

}

LoginDatabase.prototype.createAccount = async function(queryObject) {

  /*
   * LoginDatabase.createAccount
   * Creates an account in the database
   */

  // Slow hashing algorithm
  let hash = await bcrypt.hash(queryObject.password, CONFIG.SERVER.SALT_ROUNDS);

  // Lowercased in place: the caller reports back the name that was actually stored
  queryObject.account = queryObject.account.toLowerCase();

  // Insert in to the database (may conflict)
  try {
    this.queryManager.createAccountQuery.run(queryObject.account, hash);
  } catch(error) {
    return error.errcode;
  }

  return null;

}

LoginDatabase.prototype.backup = function() {

  /*
   * LoginDatabase.backup
   * Writes a consistent, timestamped snapshot of the live account database to disk
   */

  // A backup is still in flight: never start a second snapshot concurrently
  if(this.backupPromise !== null) {
    return this.backupPromise;
  }

  console.log(`Backing up the login database at ${this.filepath}`);

  // Keep a reference to the in-flight backup and release it when it settles
  this.backupPromise = this.writeSnapshot().finally(() => this.backupPromise = null);

  return this.backupPromise;

}

LoginDatabase.prototype.writeSnapshot = async function() {

  /*
   * LoginDatabase.writeSnapshot
   * Copies the live database into a timestamped snapshot and prunes the stale ones
   */

  // The sqlite online backup stays consistent even while the database is being written:
  // a plain byte copy of a live file could capture a half-written page
  await backup(this.db, this.backupFilepath());

  await this.pruneBackups();

}

LoginDatabase.prototype.backupFilepath = function() {

  /*
   * LoginDatabase.backupFilepath
   * Returns a filesystem-safe, lexicographically sortable timestamped backup path
   */

  let stamp = new Date().toISOString().replaceAll(":", "-").replaceAll(".", "-");

  return `${this.filepath}.${stamp}.bak`;

}

LoginDatabase.prototype.pruneBackups = async function() {

  /*
   * LoginDatabase.pruneBackups
   * Deletes the oldest timestamped backups beyond the configured retention count
   */

  let prefix = `${this.filename}.`;

  // A lexicographic sort of the sortable timestamps leaves the newest backups last
  let names = await fs.promises.readdir(CONFIG.DATABASE.DIRECTORY);
  let backups = names.filter((name) => name.startsWith(prefix) && name.endsWith(".bak")).sort();

  let stale = backups.slice(0, Math.max(0, backups.length - CONFIG.DATABASE.BACKUP_COUNT));

  await Promise.all(stale.map((name) => fs.promises.rm(path.join(CONFIG.DATABASE.DIRECTORY, name), { "force": true })));

}

LoginDatabase.prototype.close = async function() {

  /*
   * LoginDatabase.close
   * Closes the connection to the account database
   */

  // Wait for a backup that is still in flight before closing the connection out from under it
  if(this.backupPromise !== null) {
    await this.backupPromise.catch(console.error);
  }

  return this.db.close();

}

LoginDatabase.prototype.getCharactersByAccountId = function(accountId) {

  /*
   * LoginDatabase.getCharactersByAccountId
   * Returns the characters of an account: the identifier, name, and world_id
   */

  return this.queryManager.charactersByAccountQuery.all(accountId);

}

LoginDatabase.prototype.getCharacterByAccountId = function(accountId, characterId) {

  /*
   * LoginDatabase.getCharacterByAccountId
   * Returns a single character by account and character identifier with its world connection details resolved
   */

  let character = this.queryManager.characterByAccountQuery.get(accountId, characterId);

  // A query that matched no row answers undefined
  if(character === undefined) {
    return null;
  }

  return character;

}

LoginDatabase.prototype.getAccountByName = function(account) {

  /*
   * LoginDatabase.getAccountByName
   * Returns the account with the details needed to authenticate and gate a login
   */

  // Account names are stored lowercase (see createAccount): normalize the lookup too
  let result = this.queryManager.accountByNameQuery.get(account.toLowerCase());

  // A query that matched no row answers undefined
  if(result === undefined) {
    return null;
  }

  return result;

}

LoginDatabase.prototype.authenticateAccount = async function(account, password) {

  /*
   * LoginDatabase.authenticateAccount
   * Returns the account when the name and password match and null otherwise
   */

  let credentials = this.getAccountByName(account);

  // When there is no account do a dummy hash to equalize the response time
  if(credentials === null) {
    await bcrypt.compare(password, this.dummyPasswordHash);
    return null;
  }

  if(!await bcrypt.compare(password, credentials.password_hash)) {
    return null;
  }

  return credentials;

}

export { LoginDatabase };
