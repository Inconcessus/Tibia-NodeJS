-- Table for the character data for a particular world
-- The data column holds a JSON document (stored as TEXT under STRICT)
CREATE TABLE
IF NOT EXISTS
characters(
  id INTEGER NOT NULL PRIMARY KEY,
  data TEXT NOT NULL,
  deleted_at TEXT DEFAULT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;

CREATE TABLE
IF NOT EXISTS
houses(
  id INTEGER NOT NULL PRIMARY KEY,
  data TEXT NOT NULL
) STRICT;

CREATE TABLE
IF NOT EXISTS
guilds(
  name TEXT NOT NULL COLLATE NOCASE PRIMARY KEY,
  data TEXT NOT NULL
) STRICT;

-- Table for permanent global world storage (single row)
CREATE TABLE
IF NOT EXISTS
world_storage(
  id INTEGER PRIMARY KEY CHECK (id = 1),
  data TEXT NOT NULL
) STRICT;

-- Append-only log of the deaths of every character
CREATE TABLE
IF NOT EXISTS
deaths(
  id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  character_id INTEGER NOT NULL,
  level INTEGER NOT NULL,
  killer TEXT DEFAULT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;

-- The log only grows: any lookup is for the deaths of a single character
CREATE INDEX
IF NOT EXISTS idx_deaths_character_id
ON deaths(character_id);

-- Query for all characters based on character
CREATE INDEX
IF NOT EXISTS idx_characters_id
ON characters(id);
