import "./src/core/__proto__.js";

import CONFIG from "#config-login" with { "type": "json" };
import GAME_CONFIG from "#config" with { "type": "json" };

import bcrypt from "bcryptjs";
import fs from "node:fs";
import path from "node:path";

import { DatabaseSync } from "node:sqlite";
import { AdminQueryManager } from "./src/database/query-manager-admin.js";
import { WorldQueryManager } from "./src/database/query-manager-world.js";
import { SQLITE_CONSTRAINT_UNIQUE } from "./src/database/sqlite-constants.js";
import { ROLES } from "./src/player/roles.js";
import { SEX } from "./src/player/sex.js";

// The login server rejects a login outside these bounds: a reset must stay within them to remain usable
const MINIMUM_PASSWORD_LENGTH = 6;
const MAXIMUM_PASSWORD_LENGTH = 64;

const AccountTool = function() {

  /*
   * Class AccountTool
   * Command line tool for account administration on the login database.
   * Accounts and characters are addressed by their name, not their numeric
   * identifier. Premium and bans extend from the later of the current expiry
   * and now; removal clears the column so the account behaves as if it was
   * never premium or banned. Deleting an account or character is soft: the
   * deleted_at timestamp is set and the row is kept
   */

  this.filepath = path.join(CONFIG.DATABASE.DIRECTORY, CONFIG.DATABASE.FILENAME);

  // The world database holds the character game state the game server owns and writes
  this.worldFilepath = path.join(GAME_CONFIG.DATABASE.DIRECTORY, GAME_CONFIG.DATABASE.ACCOUNT_DATABASE);

  // Assigned when the login database is opened
  this.db = null;
  this.queryManager = null;

  // Assigned when the world database is opened
  this.worldDb = null;
  this.worldQueryManager = null;

}

AccountTool.prototype.run = function(argv) {

  /*
   * AccountTool.run
   * Dispatches the passed command line arguments to the requested command
   */

  let [ command, ...args ] = argv;

  switch(command) {
    case "premium": return this.premium(...args);
    case "unpremium": return this.unpremium(...args);
    case "ban": return this.ban(...args);
    case "unban": return this.unban(...args);
    case "reset-password": return this.resetPassword(...args);
    case "delete-account": return this.deleteAccount(...args);
    case "all-premium": return this.allPremium(...args);
    case "characters": return this.characters(...args);
    case "name": return this.name(...args);
    case "sex": return this.sex(...args);
    case "role": return this.role(...args);
    case "delete-character": return this.deleteCharacter(...args);
    case "dump": return this.dump(...args);
    case "restore": return this.restore(...args);
    case "bootstrap-admin": return this.bootstrapAdmin(...args);
    default: return this.usage(command);
  }

}

AccountTool.prototype.premium = function(account, days) {

  /*
   * AccountTool.premium
   * Grants an account a number of premium days
   */

  if(!this.isValidAccountName(account) || !this.isPositiveInteger(days)) {
    return this.usage();
  }

  this.openDatabase();

  let result = this.queryManager.extendPremiumQuery.run(Number(days), account);

  this.reportAccount(result, account);

}

AccountTool.prototype.unpremium = function(account) {

  /*
   * AccountTool.unpremium
   * Removes premium from an account
   */

  if(!this.isValidAccountName(account)) {
    return this.usage();
  }

  this.openDatabase();

  let result = this.queryManager.clearPremiumQuery.run(account);

  this.reportAccount(result, account);

}

AccountTool.prototype.ban = function(account, days) {

  /*
   * AccountTool.ban
   * Bans an account for a number of days
   */

  if(!this.isValidAccountName(account) || !this.isPositiveInteger(days)) {
    return this.usage();
  }

  this.openDatabase();

  let result = this.queryManager.extendBanQuery.run(Number(days), account);

  this.reportAccount(result, account);

}

AccountTool.prototype.unban = function(account) {

  /*
   * AccountTool.unban
   * Removes the ban from an account
   */

  if(!this.isValidAccountName(account)) {
    return this.usage();
  }

  this.openDatabase();

  let result = this.queryManager.clearBanQuery.run(account);

  this.reportAccount(result, account);

}

AccountTool.prototype.resetPassword = async function(account, password) {

  /*
   * AccountTool.resetPassword
   * Sets a new password for an account
   */

  if(!this.isValidAccountName(account) || !this.isValidPassword(password)) {
    return this.usage();
  }

  this.openDatabase();

  let hash = await bcrypt.hash(password, CONFIG.SERVER.SALT_ROUNDS);

  let result = this.queryManager.setAccountPasswordQuery.run(hash, account);

  this.reportAccount(result, account);

}

AccountTool.prototype.deleteAccount = function(account) {

  /*
   * AccountTool.deleteAccount
   * Soft deletes an account by setting the deleted_at timestamp
   */

  if(!this.isValidAccountName(account)) {
    return this.usage();
  }

  this.openDatabase();

  let result = this.queryManager.deleteAccountQuery.run(account);

  this.reportAccount(result, account);

}

AccountTool.prototype.allPremium = function(days) {

  /*
   * AccountTool.allPremium
   * Grants every account a number of premium days
   */

  if(!this.isPositiveInteger(days)) {
    return this.usage();
  }

  this.openDatabase();

  let result = this.queryManager.extendPremiumAllQuery.run(Number(days));

  console.log(`Granted ${days} days of premium to ${result.changes} accounts.`);

  this.db.close();

}

AccountTool.prototype.characters = function(account) {

  /*
   * AccountTool.characters
   * Lists every character of an account, addressed by name, with its state
   */

  if(!this.isValidAccountName(account)) {
    return this.usage();
  }

  this.openDatabase();

  let row = this.queryManager.accountStateQuery.get(account);

  if(row === undefined) {
    console.log(`The account ${account} does not exist.`);
    this.db.close();
    process.exit(1);
  }

  let characters = this.queryManager.accountCharactersQuery.all(row.id);

  console.log(`Account: ${row.account_name} (${row.id})`);

  if(characters.length === 0) {
    console.log("  No characters.");
  }

  for(let character of characters) {
    console.log(`  Character: ${character.name} (${character.id})`);
    console.log(`    Sex: ${this.lookupName(SEX, character.sex)}`);
    console.log(`    Role: ${this.lookupName(ROLES, character.role)}`);
    console.log(`    Deleted at: ${character.deleted_at ?? "never"}`);
  }

  this.db.close();

}

AccountTool.prototype.name = function(name, newName) {

  /*
   * AccountTool.name
   * Renames a character: the new name is stored verbatim, unlike the login
   * server which only accepts single lowercase words and capitalizes them
   */

  if(!this.isValidName(name) || !this.isValidName(newName)) {
    return this.usage();
  }

  let character = this.resolveCharacter(name);

  let result;

  try {
    result = this.queryManager.setCharacterNameQuery.run(newName, character.id);
  } catch(error) {
    if(error.errcode !== SQLITE_CONSTRAINT_UNIQUE) {
      throw error;
    }
    console.log(`The character name ${newName} is already taken.`);
    this.db.close();
    process.exit(1);
  }

  this.reportCharacter(result, character.id);

}

AccountTool.prototype.sex = function(name, sex) {

  /*
   * AccountTool.sex
   * Sets the sex of a character: accepts the name or value from SEX
   */

  let value = this.lookupValue(SEX, sex);

  if(!this.isValidName(name) || value === null) {
    return this.usage();
  }

  let character = this.resolveCharacter(name);

  let result = this.queryManager.setCharacterSexQuery.run(value, character.id);

  this.reportCharacter(result, character.id);

}

AccountTool.prototype.role = function(name, role) {

  /*
   * AccountTool.role
   * Sets the role of a character: accepts the name or value from ROLES. The
   * login database is authoritative and the game server applies it at login
   */

  let value = this.lookupValue(ROLES, role);

  if(!this.isValidName(name) || value === null) {
    return this.usage();
  }

  let character = this.resolveCharacter(name);

  let result = this.queryManager.setCharacterRoleQuery.run(value, character.id);

  this.reportCharacter(result, character.id);

}

AccountTool.prototype.deleteCharacter = function(name) {

  /*
   * AccountTool.deleteCharacter
   * Soft deletes a character by setting the deleted_at timestamp
   */

  if(!this.isValidName(name)) {
    return this.usage();
  }

  let character = this.resolveCharacter(name);

  let result = this.queryManager.deleteCharacterQuery.run(character.id);

  this.reportCharacter(result, character.id);

}

AccountTool.prototype.dump = function(name, file) {

  /*
   * AccountTool.dump
   * Writes the world state of a character, addressed by name, to a JSON file. Only the game state is captured: the login row is untouched
   */

  if(!this.isValidName(name)) {
    return this.usage();
  }

  let character = this.resolveCharacter(name);

  if(file === undefined) {
    file = `${character.name}.json`;
  }

  // A dump is a full overwrite and the output path is easy to confuse with a source: never clobber an existing file
  if(fs.existsSync(file)) {
    console.log(`Refusing to overwrite the existing file ${file}: remove it or choose another path.`);
    this.closeDatabases();
    process.exit(1);
  }

  let row = this.openWorldDatabase(true).characterQuery.get(character.id);

  if(row === undefined) {
    console.log(`The character ${character.name} (${character.id}) has no stored world state.`);
    this.closeDatabases();
    process.exit(1);
  }

  // Pretty print the stored document so the dump reads and edits cleanly
  fs.writeFileSync(file, JSON.stringify(JSON.parse(row.data), null, 2));

  console.log(`Dumped the world state of ${character.name} (${character.id}) to ${file}.`);

  this.closeDatabases();

}

AccountTool.prototype.restore = function(name, file) {

  /*
   * AccountTool.restore
   * Replaces the world state of a character, addressed by name, from a dump file. The character must still exist and the world server must be offline
   */

  if(!this.isValidName(name) || file === undefined) {
    return this.usage();
  }

  if(!fs.existsSync(file)) {
    console.log(`No dump file exists at ${file}.`);
    process.exit(1);
  }

  let character = this.resolveCharacter(name);

  // Validate the file parses before it replaces live game state
  let document;

  try {
    document = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch(error) {
    console.log(`The dump file at ${file} is not valid JSON.`);
    this.closeDatabases();
    process.exit(1);
  }

  // The name in the document is only a copy: warn when the dump is for another character
  if(document.name !== character.name) {
    console.log(`Warning: the dump names ${document.name}, restoring onto ${character.name}.`);
  }

  this.openWorldDatabase(false).saveCharacterQuery.run(character.id, JSON.stringify(document));

  console.log(`Restored the world state of ${character.name} (${character.id}) from ${file}.`);

  this.closeDatabases();

}

AccountTool.prototype.resolveCharacter = function(name) {

  /*
   * AccountTool.resolveCharacter
   * Resolves a character name to its login row: the login database is the authority on the name to identifier mapping and matches case insensitively
   */

  this.openDatabase();

  let character = this.queryManager.characterByNameQuery.get(name);

  if(character === undefined) {
    console.log(`No character named ${name} exists.`);
    this.closeDatabases();
    process.exit(1);
  }

  return character;

}

AccountTool.prototype.bootstrapAdmin = async function(account, password, name, sex, world) {

  /*
   * AccountTool.bootstrapAdmin
   * Creates the first administrator account and character as one transaction
   */

  account = String(account ?? "");
  password = String(password ?? "");
  name = String(name ?? "");
  sex = this.lookupValue(SEX, sex);
  world = Number(world);

  name = name.capitalizeWords();

  this.openDatabase();

  let hash = await bcrypt.hash(password, CONFIG.SERVER.SALT_ROUNDS);

  this.db.exec("BEGIN IMMEDIATE");

  try {

    let accountResult = this.queryManager.createAccountQuery.run(account.toLowerCase(), hash);
    let accountId = Number(accountResult.lastInsertRowid);
    let characterResult = this.queryManager.createCharacterQuery.run(accountId, world, name, sex, ROLES.GOD);
    let characterId = Number(characterResult.lastInsertRowid);

    this.db.exec("COMMIT");

    console.log(`Administrator ${name} (${characterId}) was created for account ${account.toLowerCase()} (${accountId}).`);

  } catch(error) {

    this.db.exec("ROLLBACK");
    this.db.close();

    if(error.errcode === SQLITE_CONSTRAINT_UNIQUE) {
      console.log("The account name or character name is already in use.");
      process.exit(1);
    }

    throw error;

  }

  this.db.close();

}

AccountTool.prototype.openDatabase = function() {

  /*
   * AccountTool.openDatabase
   * Opens the login database and prepares the administration queries
   */

  // Never create an empty database: the tool must run where the server keeps it
  if(!fs.existsSync(this.filepath)) {
    console.log(`No login database exists at ${this.filepath}.`);
    process.exit(1);
  }

  this.db = new DatabaseSync(this.filepath);
  this.queryManager = new AdminQueryManager(this.db);

}

AccountTool.prototype.openWorldDatabase = function(readOnly) {

  /*
   * AccountTool.openWorldDatabase
   * Opens the world database that stores character game state and prepares its queries. A restore must run while the world server is offline: the game server owns this file and its next backup overwrites any concurrent write
   */

  // Never create an empty database: the world state must already exist to be dumped or restored
  if(!fs.existsSync(this.worldFilepath)) {
    console.log(`No world database exists at ${this.worldFilepath}.`);
    this.closeDatabases();
    process.exit(1);
  }

  this.worldDb = new DatabaseSync(this.worldFilepath, { "readOnly": readOnly });
  this.worldQueryManager = new WorldQueryManager(this.worldDb);

  return this.worldQueryManager;

}

AccountTool.prototype.closeDatabases = function() {

  /*
   * AccountTool.closeDatabases
   * Closes whichever of the login and world databases are open
   */

  if(this.db !== null) {
    this.db.close();
    this.db = null;
  }

  if(this.worldDb !== null) {
    this.worldDb.close();
    this.worldDb = null;
  }

}

AccountTool.prototype.isPositiveInteger = function(value) {

  /*
   * AccountTool.isPositiveInteger
   * Returns true when the passed value is a positive whole number: used for
   * day counts
   */

  return Number.isInteger(Number(value)) && Number(value) > 0;

}

AccountTool.prototype.isValidAccountName = function(account) {

  /*
   * AccountTool.isValidAccountName
   * Returns true when the account name is a single word of the characters the
   * login server accepts: the account_name column is NOCASE so the case of the
   * lookup need not match the stored name
   */

  return account !== undefined && /^[a-zA-Z0-9][a-zA-Z0-9._@+-]*$/.test(account);

}

AccountTool.prototype.isValidName = function(name) {

  /*
   * AccountTool.isValidName
   * Returns true when the passed character name consists of letters and spaces
   */

  return name !== undefined && /^[a-zA-Z ]+$/.test(name);

}

AccountTool.prototype.isValidPassword = function(password) {

  /*
   * AccountTool.isValidPassword
   * Returns true when the password is within the length bounds the login
   * server enforces so the reset stays usable at login
   */

  return password !== undefined
    && password.length >= MINIMUM_PASSWORD_LENGTH
    && password.length <= MAXIMUM_PASSWORD_LENGTH;

}

AccountTool.prototype.lookupValue = function(map, input) {

  /*
   * AccountTool.lookupValue
   * Returns the value of the passed name or value in a constant map like
   * ROLES or SEX, or null when it matches neither
   */

  if(input === undefined) {
    return null;
  }

  if(Object.hasOwn(map, input.toUpperCase())) {
    return map[input.toUpperCase()];
  }

  if(Object.values(map).includes(Number(input))) {
    return Number(input);
  }

  return null;

}

AccountTool.prototype.lookupName = function(map, value) {

  /*
   * AccountTool.lookupName
   * Returns the name of the passed value in a constant map like ROLES or SEX
   */

  return Object.keys(map).find(key => map[key] === value) ?? String(value);

}

AccountTool.prototype.reportAccount = function(result, account) {

  /*
   * AccountTool.reportAccount
   * Prints the resulting account state or an error when the account is unknown
   */

  if(result.changes === 0) {
    console.log(`The account ${account} does not exist.`);
    this.db.close();
    process.exit(1);
  }

  let row = this.queryManager.accountStateQuery.get(account);

  console.log(`Account: ${row.account_name} (${row.id})`);
  console.log(`  Premium until: ${row.premium_until ?? "never"}`);
  console.log(`  Banned until: ${row.banned_until ?? "never"}`);
  console.log(`  Deleted at: ${row.deleted_at ?? "never"}`);

  this.db.close();

}

AccountTool.prototype.reportCharacter = function(result, id) {

  /*
   * AccountTool.reportCharacter
   * Prints the resulting character state in the login database or an error
   * when the character is unknown
   */

  if(result.changes === 0) {
    console.log(`The character with identifier ${id} does not exist.`);
    this.db.close();
    process.exit(1);
  }

  let row = this.queryManager.characterStateQuery.get(Number(id));

  console.log(`Character: ${row.name} (${row.id})`);
  console.log(`  Sex: ${this.lookupName(SEX, row.sex)}`);
  console.log(`  Role: ${this.lookupName(ROLES, row.role)}`);
  console.log(`  Deleted at: ${row.deleted_at ?? "never"}`);

  this.db.close();

}

AccountTool.prototype.usage = function(command) {

  /*
   * AccountTool.usage
   * Writes the usage of the tool to stdout and exits
   */

  if(command !== undefined) {
    console.log(`Unknown command: ${command}.`);
  }

  console.log("Usage: node manage.js <command> [arguments]");
  console.log("Bootstrap command:");
  console.log("  bootstrap-admin <account> <password> <name> <sex> <world>  Creates the first administrator");
  console.log("Account commands take the account name:");
  console.log("  premium <account> <days>        Grants the account premium days");
  console.log("  unpremium <account>             Removes premium from the account");
  console.log("  ban <account> <days>            Bans the account for a number of days");
  console.log("  unban <account>                 Removes the ban from the account");
  console.log("  reset-password <account> <password>  Sets a new password for the account");
  console.log("  delete-account <account>        Deletes the account");
  console.log("  all-premium <days>              Grants every account premium days");
  console.log("  characters <account>            Lists the characters of the account");
  console.log("Character commands take the character name:");
  console.log("  name <character> <new-name>     Renames the character");
  console.log("  sex <character> <sex>           Sets the sex of the character (male, female, other)");
  console.log("  role <character> <role>         Sets the role of the character (none, tutor, senior_tutor, gamemaster, god)");
  console.log("  delete-character <character>    Deletes the character");
  console.log("Character world state commands take the character name:");
  console.log("  dump <name> [file]              Writes the character world state to a JSON file (default <name>.json)");
  console.log("  restore <name> <file>           Restores the character world state from a JSON file (world server must be offline)");

  process.exit(1);

}

await new AccountTool().run(process.argv.slice(2));
