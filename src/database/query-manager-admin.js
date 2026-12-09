const AdminQueryManager = function(db) {

  /*
   * Class AdminQueryManager
   * Wraps the SQL queries of the manage.js administration tool with prepared statements
   */

  this.db = db;

  this.extendPremiumQuery = this.prepareExtendPremium();
  this.extendPremiumAllQuery = this.prepareExtendPremiumAll();
  this.clearPremiumQuery = this.prepareClearPremium();
  this.extendBanQuery = this.prepareExtendBan();
  this.clearBanQuery = this.prepareClearBan();
  this.setAccountPasswordQuery = this.prepareSetAccountPassword();
  this.deleteAccountQuery = this.prepareDeleteAccount();
  this.setCharacterNameQuery = this.prepareSetCharacterName();
  this.setCharacterSexQuery = this.prepareSetCharacterSex();
  this.setCharacterRoleQuery = this.prepareSetCharacterRole();
  this.deleteCharacterQuery = this.prepareDeleteCharacter();
  this.accountStateQuery = this.prepareGetAccountState();
  this.characterStateQuery = this.prepareGetCharacterState();
  this.characterByNameQuery = this.prepareGetCharacterByName();
  this.accountCharactersQuery = this.prepareGetAccountCharacters();
  this.createAccountQuery = this.prepareCreateAccount();
  this.createCharacterQuery = this.prepareCreateCharacter();

}

AdminQueryManager.prototype.prepareCreateAccount = function() {

  /*
   * AdminQueryManager.prepareCreateAccount
   * Prepares an account insertion for the administrator bootstrap
   */

  return this.db.prepare(`
    INSERT INTO accounts (account_name, password_hash)
    VALUES (?, ?)
  `);

}

AdminQueryManager.prototype.prepareCreateCharacter = function() {

  /*
   * AdminQueryManager.prepareCreateCharacter
   * Prepares an administrator character insertion for the bootstrap
   */

  return this.db.prepare(`
    INSERT INTO characters (account_id, world_id, name, sex, role)
    VALUES (?, ?, ?, ?, ?)
  `);

}

AdminQueryManager.prototype.prepareExtendPremium = function() {

  /*
   * AdminQueryManager.prepareExtendPremium
   * Prepares a SQL statement that extends the premium time of an account by a number of days from the later of the current expiry and now
   */

  return this.db.prepare(`
    UPDATE accounts
    SET premium_until = datetime(
      MAX(COALESCE(premium_until, CURRENT_TIMESTAMP), CURRENT_TIMESTAMP),
      '+' || ? || ' days'
    )
    WHERE account_name = ?
  `);

}

AdminQueryManager.prototype.prepareExtendPremiumAll = function() {

  /*
   * AdminQueryManager.prepareExtendPremiumAll
   * Prepares a SQL statement that extends the premium time of every account
   */

  return this.db.prepare(`
    UPDATE accounts
    SET premium_until = datetime(
      MAX(COALESCE(premium_until, CURRENT_TIMESTAMP), CURRENT_TIMESTAMP),
      '+' || ? || ' days'
    )
  `);

}

AdminQueryManager.prototype.prepareClearPremium = function() {

  /*
   * AdminQueryManager.prepareClearPremium
   * Prepares a SQL statement that removes premium from an account
   */

  return this.db.prepare(`
    UPDATE
      accounts
    SET
      premium_until = NULL
    WHERE
      account_name = ?
  `);

}

AdminQueryManager.prototype.prepareExtendBan = function() {

  /*
   * AdminQueryManager.prepareExtendBan
   * Prepares a SQL statement that extends the ban of an account by a number of days from the later of the current expiry and now
   */

  return this.db.prepare(`
    UPDATE accounts
    SET banned_until = datetime(
      MAX(COALESCE(banned_until, CURRENT_TIMESTAMP), CURRENT_TIMESTAMP),
      '+' || ? || ' days'
    )
    WHERE account_name = ?
  `);

}

AdminQueryManager.prototype.prepareClearBan = function() {

  /*
   * AdminQueryManager.prepareClearBan
   * Prepares a SQL statement that removes the ban from an account
   */

  return this.db.prepare(`
    UPDATE
      accounts
    SET
      banned_until = NULL
    WHERE
      account_name = ?
  `);

}

AdminQueryManager.prototype.prepareSetAccountPassword = function() {

  /*
   * AdminQueryManager.prepareSetAccountPassword
   * Prepares a SQL statement that sets the password hash of an account
   */

  return this.db.prepare(`
    UPDATE
      accounts
    SET
      password_hash = ?
    WHERE
      account_name = ?
  `);

}

AdminQueryManager.prototype.prepareDeleteAccount = function() {

  /*
   * AdminQueryManager.prepareDeleteAccount
   * Prepares a SQL statement that soft deletes an account by setting the deleted_at timestamp
   */

  return this.db.prepare(`
    UPDATE accounts
    SET deleted_at = CURRENT_TIMESTAMP
    WHERE account_name = ?
  `);

}

AdminQueryManager.prototype.prepareSetCharacterName = function() {

  /*
   * AdminQueryManager.prepareSetCharacterName
   * Prepares a SQL statement that sets the name of a character
   */

  return this.db.prepare(`
    UPDATE characters
    SET name = ?
    WHERE id = ?
  `);

}

AdminQueryManager.prototype.prepareSetCharacterSex = function() {

  /*
   * AdminQueryManager.prepareSetCharacterSex
   * Prepares a SQL statement that sets the sex of a character
   */

  return this.db.prepare(`
    UPDATE characters
    SET sex = ?
    WHERE id = ?
  `);

}

AdminQueryManager.prototype.prepareSetCharacterRole = function() {

  /*
   * AdminQueryManager.prepareSetCharacterRole
   * Prepares a SQL statement that sets the role of a character in the authoritative login database
   */

  return this.db.prepare(`
    UPDATE characters
    SET role = ?
    WHERE id = ?
  `);

}

AdminQueryManager.prototype.prepareDeleteCharacter = function() {

  /*
   * AdminQueryManager.prepareDeleteCharacter
   * Prepares a SQL statement that soft deletes a character by setting the deleted_at timestamp
   */

  return this.db.prepare(`
    UPDATE characters
    SET deleted_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `);

}

AdminQueryManager.prototype.prepareGetAccountState = function() {

  /*
   * AdminQueryManager.prepareGetAccountState
   * Prepares a SQL statement that fetches the premium, ban, and deleted state of an account
   */

  return this.db.prepare(`
    SELECT
      id,
      account_name,
      premium_until,
      banned_until,
      deleted_at
    FROM
      accounts
    WHERE
      account_name = ?
  `);

}

AdminQueryManager.prototype.prepareGetCharacterState = function() {

  /*
   * AdminQueryManager.prepareGetCharacterState
   * Prepares a SQL statement that fetches the name, sex, role, and deleted state of a character
   */

  return this.db.prepare(`
    SELECT
      id,
      name,
      sex,
      role,
      deleted_at
    FROM
      characters
    WHERE
      id = ?
  `);

}

AdminQueryManager.prototype.prepareGetCharacterByName = function() {

  /*
   * AdminQueryManager.prepareGetCharacterByName
   * Prepares a SQL statement that resolves a character name to its identifier: the name column is UNIQUE and NOCASE so the match is case insensitive
   */

  return this.db.prepare(`
    SELECT
      id,
      name,
      deleted_at
    FROM
      characters
    WHERE
      name = ?
  `);

}

AdminQueryManager.prototype.prepareGetAccountCharacters = function() {

  /*
   * AdminQueryManager.prepareGetAccountCharacters
   * Prepares a SQL statement that fetches every character of an account with the state needed by the character commands
   */

  return this.db.prepare(`
    SELECT
      id,
      name,
      sex,
      role,
      deleted_at
    FROM
      characters
    WHERE
      account_id = ?
    ORDER BY
      id
  `);

}

export { AdminQueryManager };
