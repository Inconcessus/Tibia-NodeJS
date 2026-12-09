const WorldQueryManager = function(db) {

  /*
   * Class WorldQueryManager
   * Wraps SQL queries to the world database with prepared statements
   */

  this.db = db;

  // Characters
  this.characterQuery = this.prepareGetCharacter();
  this.existingPlayersQuery = this.prepareGetExistingPlayers();
  this.saveCharacterQuery = this.prepareSaveCharacter();
  this.addMailQuery = this.prepareAddMail();
  this.addMailAllQuery = this.prepareAddMailAll();

  // Deaths
  this.addDeathQuery = this.prepareAddDeath();

  // World storage
  this.loadStorageQuery = this.prepareLoadStorage();
  this.saveStorageQuery = this.prepareSaveStorage();

  // Houses
  this.loadHousesQuery = this.prepareLoadHouses();
  this.houseIdsQuery = this.prepareGetHouseIds();
  this.saveHouseQuery = this.prepareSaveHouse();
  this.deleteHouseQuery = this.prepareDeleteHouse();

  // Guilds
  this.loadGuildsQuery = this.prepareLoadGuilds();
  this.guildNamesQuery = this.prepareGetGuildNames();
  this.saveGuildQuery = this.prepareSaveGuild();
  this.deleteGuildQuery = this.prepareDeleteGuild();

}

WorldQueryManager.prototype.prepareGetCharacter = function() {

  /*
   * WorldQueryManager.prepareGetCharacter
   * Prepares a SQL statement to fetch a character by identifier
   */

  // No deleted_at filter here: a missing row makes the world server create a
  // fresh character, which would silently replace the soft-deleted data
  return this.db.prepare(`
    SELECT
      data
    FROM
      characters
    WHERE
      id = ?
  `);

}

WorldQueryManager.prototype.prepareGetExistingPlayers = function() {

  /*
   * WorldQueryManager.prepareGetExistingPlayers
   * Prepares a SQL statement to fetch the identifier and name of all characters
   */

  // Soft-deleted characters are included: they may still own houses or receive
  // mail and must keep resolving between identifier and name
  return this.db.prepare(`
    SELECT
      id,
      json_extract(data, '$.name') AS name
    FROM
      characters
  `);

}

WorldQueryManager.prototype.prepareSaveCharacter = function() {

  /*
   * WorldQueryManager.prepareSaveCharacter
   * Prepares a SQL statement to insert or update a character by identifier
   */

  return this.db.prepare(`
    INSERT INTO characters (id, data)
    VALUES (?, ?)
    ON CONFLICT(id)
    DO UPDATE SET data = excluded.data
  `);

}

WorldQueryManager.prototype.prepareAddMail = function() {

  /*
   * WorldQueryManager.prepareAddMail
   * Prepares a SQL statement to append an item to the mailbox of an offline character
   */

  // Mail is addressed by character identifier
  return this.db.prepare(`
    UPDATE characters
    SET data = json_set(data, '$.mailbox[#]', json(?))
    WHERE id = ?
  `);

}

WorldQueryManager.prototype.prepareAddMailAll = function() {

  /*
   * WorldQueryManager.prepareAddMailAll
   * Prepares a SQL statement to append an item to the mailbox of every character outside a JSON array of identifiers
   */

  // Online characters are excluded: their in-memory mailbox would overwrite this row on the next save
  return this.db.prepare(`
    UPDATE characters
    SET data = json_set(data, '$.mailbox[#]', json(?))
    WHERE id NOT IN (SELECT value FROM json_each(?))
  `);

}

WorldQueryManager.prototype.prepareAddDeath = function() {

  /*
   * WorldQueryManager.prepareAddDeath
   * Prepares a SQL statement to append a death to the log
   */

  // The moment of death is the moment it is written, so the timestamp default is left to do the work
  return this.db.prepare(`
    INSERT INTO deaths (character_id, level, killer)
    VALUES (?, ?, ?)
  `);

}

WorldQueryManager.prototype.prepareLoadStorage = function() {

  /*
   * WorldQueryManager.prepareLoadStorage
   * Prepares a SQL statement to fetch the global world storage
   */

  return this.db.prepare(`
    SELECT
      data
    FROM
      world_storage
    WHERE
      id = 1
  `);

}

WorldQueryManager.prototype.prepareSaveStorage = function() {

  /*
   * WorldQueryManager.prepareSaveStorage
   * Prepares a SQL statement to insert or update the global world storage
   */

  return this.db.prepare(`
    INSERT INTO world_storage (id, data)
    VALUES (1, ?)
    ON CONFLICT(id) DO UPDATE SET data = excluded.data
  `);

}

WorldQueryManager.prototype.prepareLoadHouses = function() {

  /*
   * WorldQueryManager.prepareLoadHouses
   * Prepares a SQL statement to fetch all houses
   */

  return this.db.prepare(`
    SELECT
      id,
      data
    FROM
      houses
  `);

}

WorldQueryManager.prototype.prepareGetHouseIds = function() {

  /*
   * WorldQueryManager.prepareGetHouseIds
   * Prepares a SQL statement to fetch the identifiers of all persisted houses
   */

  return this.db.prepare(`
    SELECT
      id
    FROM
      houses
  `);

}

WorldQueryManager.prototype.prepareSaveHouse = function() {

  /*
   * WorldQueryManager.prepareSaveHouse
   * Prepares a SQL statement to insert or update a house by identifier
   */

  return this.db.prepare(`
    INSERT INTO houses (id, data)
    VALUES (?, ?)
    ON CONFLICT(id)
    DO UPDATE SET data = excluded.data
  `);

}

WorldQueryManager.prototype.prepareDeleteHouse = function() {

  /*
   * WorldQueryManager.prepareDeleteHouse
   * Prepares a SQL statement to delete a house by identifier
   */

  return this.db.prepare(`
    DELETE FROM houses
    WHERE id = ?
  `);

}

WorldQueryManager.prototype.prepareLoadGuilds = function() {

  /*
   * WorldQueryManager.prepareLoadGuilds
   * Prepares a SQL statement to fetch all guilds
   */

  return this.db.prepare(`
    SELECT
      data
    FROM
      guilds
  `);

}

WorldQueryManager.prototype.prepareGetGuildNames = function() {

  /*
   * WorldQueryManager.prepareGetGuildNames
   * Prepares a SQL statement to fetch the names of all persisted guilds
   */

  return this.db.prepare(`
    SELECT
      name
    FROM
      guilds
  `);

}

WorldQueryManager.prototype.prepareSaveGuild = function() {

  /*
   * WorldQueryManager.prepareSaveGuild
   * Prepares a SQL statement to insert or update a guild by name
   */

  return this.db.prepare(`
    INSERT INTO guilds (name, data)
    VALUES (?, ?)
    ON CONFLICT(name)
    DO UPDATE SET data = excluded.data
  `);

}

WorldQueryManager.prototype.prepareDeleteGuild = function() {

  /*
   * WorldQueryManager.prepareDeleteGuild
   * Prepares a SQL statement to delete a guild by name
   */

  return this.db.prepare(`
    DELETE FROM guilds
    WHERE name = ?
  `);

}

export { WorldQueryManager };
