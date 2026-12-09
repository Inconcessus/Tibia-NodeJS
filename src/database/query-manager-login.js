const LoginQueryManager = function(db) {

  /*
   * Class LoginQueryManager
   * Wraps SQL queries to the login database with prepared statements
   */

  this.db = db;

  this.accountByNameQuery = this.prepareGetAccountByName();
  this.charactersByAccountQuery = this.prepareGetCharactersByAccountId();
  this.characterByAccountQuery = this.prepareGetCharacterByAccountId();
  this.countCharactersByAccountQuery = this.prepareCountCharactersByAccountId();
  this.createAccountQuery = this.prepareCreateAccount();
  this.createCharacterQuery = this.prepareCreateCharacter();
  this.setCharacterRoleQuery = this.prepareSetCharacterRole();

}

LoginQueryManager.prototype.prepareGetAccountByName = function() {

  /*
   * LoginQueryManager.prepareGetAccountByName
   * Prepares a SQL statement to fetch an account by name with the details needed to authenticate and gate a login
   */

  // Premium and bans are both time gated: the comparisons are done in sqlite (UTC throughout)
  // to avoid parsing the stored datetime strings in JS. The IS NOT NULL guards keep the computed
  // flags a clean 0/1 for accounts that never had premium or were never banned
  return this.db.prepare(`
    SELECT
      id,
      password_hash,
      premium_until,
      banned_until,
      premium_until IS NOT NULL AND premium_until > CURRENT_TIMESTAMP AS premium,
      banned_until IS NOT NULL AND banned_until > CURRENT_TIMESTAMP AS banned
    FROM
      accounts
    WHERE
      account_name = ?
      AND deleted_at IS NULL
  `);

}

LoginQueryManager.prototype.prepareGetCharactersByAccountId = function() {

  /*
   * LoginQueryManager.prepareGetCharactersByAccountId
   * Prepares a SQL statement to fetch all characters of an account, with the world name resolved from configuration
   */

  return this.db.prepare(`
    SELECT
      id,
      name,
      world_id
    FROM characters
    WHERE account_id = ?
      AND deleted_at IS NULL
  `);

}

LoginQueryManager.prototype.prepareCountCharactersByAccountId = function() {

  /*
   * LoginQueryManager.prepareCountCharactersByAccountId
   * Prepares a SQL statement to count the characters an account currently holds, not counting deleted characters
   */

  return this.db.prepare(`
    SELECT COUNT(*) AS total
    FROM characters
    WHERE account_id = ?
      AND deleted_at IS NULL
  `);

}

LoginQueryManager.prototype.prepareGetCharacterByAccountId = function() {

  /*
   * LoginQueryManager.prepareGetCharacterByAccountId
   * Prepares a SQL statement to fetch a single character of an account
   */

  return this.db.prepare(`
    SELECT
      id,
      sex,
      role,
      name,
      world_id
    FROM characters
    WHERE account_id = ?
      AND id = ?
      AND deleted_at IS NULL
  `);

}

LoginQueryManager.prototype.prepareCreateAccount = function() {

  /*
   * LoginQueryManager.prepareCreateAccount
   * Prepares a SQL statement to create a new account
   */

  return this.db.prepare(`
    INSERT INTO accounts (account_name, password_hash)
    VALUES (?, ?)
  `);

}

LoginQueryManager.prototype.prepareCreateCharacter = function() {

  /*
   * LoginQueryManager.prepareCreateCharacter
   * Prepares a SQL statement to create a new character for an account with the role at its column default
   */

  return this.db.prepare(`
    INSERT INTO characters (account_id, world_id, name, sex, role)
    VALUES (?, ?, ?, ?, ?)
  `);

}

LoginQueryManager.prototype.prepareSetCharacterRole = function() {

  /*
   * LoginQueryManager.prepareSetCharacterRole
   * Prepares a SQL statement that sets the role of a character when the database is first created
   */

  return this.db.prepare(`
    UPDATE characters
    SET role = ?
    WHERE id = ?
  `);

}

export { LoginQueryManager };
