-- Table for accounts
CREATE TABLE
IF NOT EXISTS
accounts(
  id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  account_name TEXT NOT NULL COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  premium_until TEXT DEFAULT NULL,
  banned_until TEXT DEFAULT NULL,
  deleted_at TEXT DEFAULT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(account_name)
) STRICT;

-- Table for all the character data
CREATE TABLE
IF NOT EXISTS
characters(
  id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  account_id INTEGER NOT NULL,
  world_id INTEGER NOT NULL,
  name TEXT NOT NULL COLLATE NOCASE,
  sex INTEGER NOT NULL,
  role INTEGER NOT NULL DEFAULT 0,
  deleted_at TEXT DEFAULT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(name),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
) STRICT;

-- Query for all characters based on account_id
CREATE INDEX
IF NOT EXISTS idx_characters_account_id
ON characters(account_id);
