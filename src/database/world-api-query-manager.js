const WorldApiQueryManager = function(db) {

  /*
   * Class WorldApiQueryManager
   * Wraps the read-only SQL queries the world API answers from with prepared statements
   */

  this.db = db;

  this.characterByNameQuery = this.prepareGetCharacterByName();
  this.charactersQuery = this.prepareGetCharacters();
  this.characterCountQuery = this.prepareGetCharacterCount();
  this.ownedHousesQuery = this.prepareGetOwnedHouses();
  this.guildhallByGuildQuery = this.prepareGetGuildhallByGuild();
  this.memberGuildQuery = this.prepareGetMemberGuild();

  // Guilds are addressed by name; the listing reads every guild
  this.guildQuery = this.prepareGetGuild();
  this.guildsQuery = this.prepareGetGuilds();

  // Houses are addressed by their catalog identifier; the listing reads every owned lease
  this.houseQuery = this.prepareGetHouse();
  this.housesQuery = this.prepareGetHouses();

  // Deaths are read globally for the latest listing and per character for a character page
  this.recentDeathsQuery = this.prepareGetRecentDeaths();
  this.characterDeathsQuery = this.prepareGetCharacterDeaths();

  // Resolves a character identifier to its name for the views that store only the identifier
  this.characterNameQuery = this.prepareGetCharacterName();

}

WorldApiQueryManager.prototype.prepareGetGuild = function() {

  /*
   * WorldApiQueryManager.prepareGetGuild
   * Prepares a statement that fetches the stored document of a single guild by name
   */

  // Guild names are stored COLLATE NOCASE, so a URL may carry any casing
  return this.db.prepare(`
    SELECT
      data
    FROM
      guilds
    WHERE
      name = ?
  `);

}

WorldApiQueryManager.prototype.prepareGetGuilds = function() {

  /*
   * WorldApiQueryManager.prepareGetGuilds
   * Prepares a statement that fetches the stored document of every guild
   */

  return this.db.prepare(`
    SELECT
      data
    FROM
      guilds
  `);

}

WorldApiQueryManager.prototype.prepareGetHouse = function() {

  /*
   * WorldApiQueryManager.prepareGetHouse
   * Prepares a statement that fetches the stored lease of a single house by identifier
   */

  // Only owned houses are persisted: a missing row means the house is available
  return this.db.prepare(`
    SELECT
      data
    FROM
      houses
    WHERE
      id = ?
  `);

}

WorldApiQueryManager.prototype.prepareGetHouses = function() {

  /*
   * WorldApiQueryManager.prepareGetHouses
   * Prepares a statement that fetches the stored lease of every owned house
   */

  return this.db.prepare(`
    SELECT
      id,
      data
    FROM
      houses
  `);

}

WorldApiQueryManager.prototype.prepareGetRecentDeaths = function() {

  /*
   * WorldApiQueryManager.prepareGetRecentDeaths
   * Prepares a statement that fetches the most recent deaths across the whole world
   */

  // The log only ever grows: the newest deaths are its tail, capped by the bound limit
  return this.db.prepare(`
    SELECT
      character_id AS characterId,
      level,
      killer,
      created_at AS createdAt
    FROM
      deaths
    ORDER BY
      created_at DESC
    LIMIT ?
  `);

}

WorldApiQueryManager.prototype.prepareGetCharacterDeaths = function() {

  /*
   * WorldApiQueryManager.prepareGetCharacterDeaths
   * Prepares a statement that fetches the most recent deaths of a single character
   */

  // The index on character_id keeps this cheap even as the log grows without bound
  return this.db.prepare(`
    SELECT
      level,
      killer,
      created_at AS createdAt
    FROM
      deaths
    WHERE
      character_id = ?
    ORDER BY
      created_at DESC
    LIMIT ?
  `);

}

WorldApiQueryManager.prototype.prepareGetCharacterName = function() {

  /*
   * WorldApiQueryManager.prepareGetCharacterName
   * Prepares a statement that resolves a character identifier to the name it holds
   */

  // Soft-deleted characters are not filtered out: a death or membership still names them
  return this.db.prepare(`
    SELECT
      json_extract(data, '$.name') AS name
    FROM
      characters
    WHERE
      id = ?
  `);

}

WorldApiQueryManager.prototype.prepareGetOwnedHouses = function() {

  /*
   * WorldApiQueryManager.prepareGetOwnedHouses
   * Prepares a statement that finds every house a character owns, personal house and guildhall alike
   */

  // The lease row records the owning character; whether it is a guildhall lives in the static catalog
  return this.db.prepare(`
    SELECT
      id
    FROM
      houses
    WHERE
      json_extract(data, '$.owner') = ?
  `);

}

WorldApiQueryManager.prototype.prepareGetGuildhallByGuild = function() {

  /*
   * WorldApiQueryManager.prepareGetGuildhallByGuild
   * Prepares a statement that finds the guildhall a guild leases by its name
   */

  // A guildhall lease stores its leasing guild's name in the same owner field a house stores its
  // character in; names never collide with identifiers, and are matched case-insensitively
  return this.db.prepare(`
    SELECT
      id
    FROM
      houses
    WHERE
      json_extract(data, '$.owner') = ? COLLATE NOCASE
    LIMIT 1
  `);

}

WorldApiQueryManager.prototype.prepareGetMemberGuild = function() {

  /*
   * WorldApiQueryManager.prepareGetMemberGuild
   * Prepares a statement that finds the guild a character is a member of
   */

  // A guild carries its members as a JSON array: walk it to match the character identifier
  return this.db.prepare(`
    SELECT
      data
    FROM
      guilds
    WHERE
      EXISTS (
        SELECT 1
        FROM json_each(json_extract(guilds.data, '$.members'))
        WHERE json_extract(value, '$.playerId') = ?
      )
    LIMIT 1
  `);

}

WorldApiQueryManager.prototype.prepareGetCharacterByName = function() {

  /*
   * WorldApiQueryManager.prepareGetCharacterByName
   * Prepares a statement that fetches a single character document by name
   */

  // Names are unique per world: the match is case-insensitive so a URL may carry any casing
  return this.db.prepare(`
    SELECT
      id,
      data,
      created_at AS createdAt
    FROM
      characters
    WHERE
      deleted_at IS NULL
      AND json_extract(data, '$.name') = ? COLLATE NOCASE
  `);

}

WorldApiQueryManager.prototype.prepareGetCharacters = function() {

  /*
   * WorldApiQueryManager.prepareGetCharacters
   * Prepares a statement that fetches every listed character's document for the highscores
   */

  // Soft-deleted characters never appear in the public listing
  return this.db.prepare(`
    SELECT
      id,
      data
    FROM
      characters
    WHERE
      deleted_at IS NULL
  `);

}

WorldApiQueryManager.prototype.prepareGetCharacterCount = function() {

  /*
   * WorldApiQueryManager.prepareGetCharacterCount
   * Prepares a statement that counts the characters that appear in the public listing
   */

  return this.db.prepare(`
    SELECT
      COUNT(*) AS total
    FROM
      characters
    WHERE
      deleted_at IS NULL
  `);

}

export { WorldApiQueryManager };
