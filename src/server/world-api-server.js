import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import http from "node:http";
import path from "node:path";

import houses from "#data/houses/definitions.json" with { "type": "json" };

import { WorldApiDatabase } from "../database/world-api-database.js";
import { CharacterView } from "./character-view.js";
import { HighscoreView } from "./highscore-view.js";
import { HouseView } from "./house-view.js";
import { GuildView } from "./guild-view.js";
import { JSONResponse } from "./json-response.js";
import { Skills } from "../player/skills.js";
import { ROLES } from "../player/player.js";

const HIGHSCORE_LIMIT = 200;

const WorldApiServer = function() {

  /*
   * Class WorldApiServer
   * Serves a read-only HTTP view of a single world: the game server owns and writes the database,
   * this process only ever reads the snapshots it flushes to disk
   */

  this.host = CONFIG.API.HOST;
  this.port = CONFIG.API.PORT;

  // The world this API speaks for: the same world the game server configuration describes
  this.worldId = CONFIG.WORLD_ID;

  // Read-only view of the world database file the game server writes
  this.sqliteDatabase = new WorldApiDatabase(path.join(CONFIG.DATABASE.DIRECTORY, CONFIG.DATABASE.ACCOUNT_DATABASE));

  // House names live in the static catalog; the database only records who owns which house identifier
  this.houseNames = new Map(houses.map(house => [ house.id, house.name ]));

  // The full catalog backs the house listing, and an identifier lookup backs a single house page
  this.houseCatalog = houses;
  this.houseDefinitions = new Map(houses.map(house => [ house.id, house ]));

  this.server = http.createServer(this.handleRequest.bind(this));
  this.server.on("listening", this.handleListening.bind(this));
  this.server.on("close", this.handleClose.bind(this));

  this.server.headersTimeout = CONFIG.API.HEADERS_TIMEOUT_MS;
  this.server.requestTimeout = CONFIG.API.REQUEST_TIMEOUT_MS;

}

WorldApiServer.prototype.initialize = function() {

  /*
   * WorldApiServer.initialize
   * Starts the HTTP server and listens for incoming connections
   */

  this.server.listen(this.port, this.host);

}

WorldApiServer.prototype.handleListening = function() {

  /*
   * WorldApiServer.handleListening
   * Callback fired when the HTTP server is listening
   */

  console.log(`The world API is listening for connections on ${this.host}:${this.port}`);

}

WorldApiServer.prototype.handleClose = function() {

  /*
   * WorldApiServer.handleClose
   * Callback fired when the HTTP server is closed
   */

  this.sqliteDatabase.close();

}

WorldApiServer.prototype.handleRequest = function(request, serverResponse) {

  /*
   * WorldApiServer.handleRequest
   * Answers an incoming HTTP request, and answers for it when its handler could not
   */

  // Every endpoint answers in JSON: the handlers are never handed the socket itself
  let response = new JSONResponse(serverResponse);

  // Nothing a request carries may take the API down with it: an escaping error is answered here
  try {
    this.routeRequest(request, response);
  } catch(error) {

    console.error(error);

    if(response.hasAnswered()) {
      return;
    }

    response.json(CONST.HTTP.INTERNAL_SERVER_ERROR, { "message": "The world API experienced an internal error." });

  }

}

WorldApiServer.prototype.getPathname = function(request) {

  /*
   * LoginServer.getRoute
   * Returns the requested route
   */

  try {
    return new URL(request.url, "https://0.0.0.0").pathname;
  } catch {
    return null;
  }

}

WorldApiServer.prototype.routeRequest = function(request, response) {

  /*
   * WorldApiServer.routeRequest
   * Routes an incoming request to its handler after enforcing the method and path
   */

  if(request.method === "OPTIONS") {
    return response.acceptPreflight();
  }

  // The API is read-only: nothing but a plain fetch is served
  if(request.method !== "GET") {
    return response.json(CONST.HTTP.METHOD_NOT_ALLOWED, { "message": "The world API only answers GET requests." });
  }

  let pathname = this.getPathname(request);

  if(pathname === null) {
    return response.json(CONST.HTTP.NOT_FOUND, { "message": "The world API does not serve this endpoint." });
  }

  if(pathname === "/") {
    return this.getIndex(response);
  } else if(pathname === "/guilds") {
    return this.getGuilds(response);
  } else if(pathname === "/houses") {
    return this.getHouses(response);
  } else if(pathname === "/deaths") {
    return this.getDeaths(response);
  } else if(pathname === "/highscores") {
    return this.getHighscores(response);
  }

  // A single character is addressed by name in the path
  if(pathname.startsWith("/characters/")) {
    return this.getCharacter(pathname.slice("/characters/".length), response);
  }

  if(pathname.startsWith("/guilds/")) {
    return this.getGuild(pathname.slice("/guilds/".length), response);
  }

  if(pathname.startsWith("/houses/")) {
    return this.getHouse(pathname.slice("/houses/".length), response);
  }

  return response.json(CONST.HTTP.NOT_FOUND, { "message": "The world API does not serve this endpoint." });

}

WorldApiServer.prototype.getIndex = function(response) {

  /*
   * WorldApiServer.getIndex
   * Serves what the API is and how much it currently holds
   */

  let characters = this.sqliteDatabase.getCharacterCount();

  // The world has not written a snapshot yet: the count is not known
  if(characters === null) {
    return response.json(CONST.HTTP.NO_CONTENT, null);
  }

  return response.json(CONST.HTTP.OK, new Object({
    "world": this.worldId,
    "characters": characters,
    "endpoints": [ "/characters/:name", "/guilds", "/guilds/:name", "/houses", "/houses/:id", "/deaths", "/highscores" ]
  }));

}

WorldApiServer.prototype.getGuilds = function(response) {

  /*
   * WorldApiServer.getGuilds
   * Serves the compact listing of every guild in the world
   */

  let guilds = this.sqliteDatabase.getGuilds();

  // The world has not written a snapshot yet: the guilds are not known
  if(guilds === null) {
    return response.json(CONST.HTTP.SERVICE_UNAVAILABLE, { "message": "The world has not written its database yet." });
  }

  return response.json(CONST.HTTP.OK, new Object({
    "guilds": guilds.map(this.summarizeGuild.bind(this))
  }));

}

WorldApiServer.prototype.summarizeGuild = function(guild) {

  /*
   * WorldApiServer.summarizeGuild
   * Returns the compact view a guild listing shows: identity, size, and the guildmaster name
   */

  return new Object({
    "name": guild.name,
    "created": guild.created,
    "memberCount": guild.members.length,
    "guildmaster": this.resolveGuildmaster(guild)
  });

}

WorldApiServer.prototype.getGuildmasterMember = function(guild) {

  /*
   * WorldApiServer.getGuildmasterMember
   * Returns the member that holds the highest rank, or null when the guild has none
   */

  for(let member of guild.members) {
    if(member.rank === 0) {
      return member;
    }
  }

  return null;

}

WorldApiServer.prototype.resolveGuildmaster = function(guild) {

  /*
   * WorldApiServer.resolveGuildmaster
   * Returns the name of the member that holds the highest rank, or null when the guild has none
   */

  let guildmaster = this.getGuildmasterMember(guild);

  if(guildmaster === null) {
    return null;
  }

  return this.sqliteDatabase.getCharacterNameById(guildmaster.playerId);

}

WorldApiServer.prototype.getGuild = function(segment, response) {

  /*
   * WorldApiServer.getGuild
   * Serves the full public view of a single guild addressed by name
   */

  let name = this.decodeName(segment);

  // The name in the path was not valid percent-encoding
  if(name === null) {
    return response.json(CONST.HTTP.BAD_REQUEST, { "message": "The guild name is not valid." });
  }

  // The world has not written a snapshot yet: this is not the same as an unknown guild
  if(!this.sqliteDatabase.isAvailable()) {
    return response.json(CONST.HTTP.SERVICE_UNAVAILABLE, { "message": "The world has not written its database yet." });
  }

  let guild = this.sqliteDatabase.getGuildByName(name);

  if(guild === null) {
    return response.json(CONST.HTTP.NOT_FOUND, { "message": "No guild with this name exists." });
  }

  return response.json(CONST.HTTP.OK, new GuildView(guild, this.resolveMemberNames(guild), this.resolveGuildhall(guild)));

}

WorldApiServer.prototype.resolveGuildhall = function(guild) {

  /*
   * WorldApiServer.resolveGuildhall
   * Returns the name of the guildhall the guild leases, or null when it leases none. The lease
   * records its guild, so the hall is found by that rather than a pointer stored on the guild
   */

  let houseId = this.sqliteDatabase.getGuildhallId(guild.name);

  if(houseId === null) {
    return null;
  }

  return this.houseDefinitions.get(houseId).name;

}

WorldApiServer.prototype.resolveMemberNames = function(guild) {

  /*
   * WorldApiServer.resolveMemberNames
   * Returns a map of every member identifier in a guild to the name it belongs to
   */

  let names = new Map();

  for(let member of guild.members) {
    names.set(member.playerId, this.sqliteDatabase.getCharacterNameById(member.playerId));
  }

  return names;

}

WorldApiServer.prototype.getHouses = function(response) {

  /*
   * WorldApiServer.getHouses
   * Serves the listing of every house in the world: the static catalog joined to who owns each
   */

  let leases = this.sqliteDatabase.getHouses();

  // The world has not written a snapshot yet: ownership is not known
  if(leases === null) {
    return response.json(CONST.HTTP.SERVICE_UNAVAILABLE, { "message": "The world has not written its database yet." });
  }

  // Key the owned leases by their house identifier so each catalog entry finds its own
  let byId = new Map(leases.map(lease => [ lease.id, lease ]));

  return response.json(CONST.HTTP.OK, new Object({
    "houses": this.houseCatalog.map(definition => this.viewHouse(definition, byId))
  }));

}

WorldApiServer.prototype.viewHouse = function(definition, leasesById) {

  /*
   * WorldApiServer.viewHouse
   * Builds the view of one house from its catalog entry and the owned leases keyed by identifier
   */

  // Only owned houses are persisted: a house missing from the leases is available
  if(!leasesById.has(definition.id)) {
    return new HouseView(definition, null, null);
  }

  let lease = leasesById.get(definition.id);

  return new HouseView(definition, lease, this.ownerNameFor(definition, lease));

}

WorldApiServer.prototype.ownerNameFor = function(definition, lease) {

  /*
   * WorldApiServer.ownerNameFor
   * The owner name a lease publishes: a guildhall lease names its leasing guild in the owner field,
   * while a personal lease names a character resolved from its identifier
   */

  if(definition.guildhall) {
    return lease.owner;
  }

  return this.sqliteDatabase.getCharacterNameById(lease.owner);

}

WorldApiServer.prototype.getHouse = function(segment, response) {

  /*
   * WorldApiServer.getHouse
   * Serves the public view of a single house addressed by its catalog identifier
   */

  let id = this.decodeHouseId(segment);

  // The path segment was not a house identifier
  if(id === null) {
    return response.json(CONST.HTTP.BAD_REQUEST, { "message": "The house identifier is not valid." });
  }

  // A house exists only when the static catalog names it; its lease is optional
  if(!this.houseDefinitions.has(id)) {
    return response.json(CONST.HTTP.NOT_FOUND, { "message": "No house with this identifier exists." });
  }

  // The world has not written a snapshot yet: ownership is not known
  if(!this.sqliteDatabase.isAvailable()) {
    return response.json(CONST.HTTP.SERVICE_UNAVAILABLE, { "message": "The world has not written its database yet." });
  }

  let definition = this.houseDefinitions.get(id);
  let lease = this.sqliteDatabase.getHouse(id);

  // A house with no persisted lease is available; only an owned house resolves an owner name
  if(lease === null) {
    return response.json(CONST.HTTP.OK, new HouseView(definition, null, null));
  }

  return response.json(CONST.HTTP.OK, new HouseView(definition, lease, this.ownerNameFor(definition, lease)));

}

WorldApiServer.prototype.getDeaths = function(response) {

  /*
   * WorldApiServer.getDeaths
   * Serves the most recent deaths across the world, each attributed to its character by name
   */

  let deaths = this.sqliteDatabase.getRecentDeaths(CONFIG.API.RECENT_DEATHS);

  // The world has not written a snapshot yet: the deaths are not known
  if(deaths === null) {
    return response.json(CONST.HTTP.SERVICE_UNAVAILABLE, { "message": "The world has not written its database yet." });
  }

  return response.json(CONST.HTTP.OK, new Object({
    "deaths": deaths.map(this.viewDeath.bind(this))
  }));

}

WorldApiServer.prototype.viewDeath = function(row) {

  /*
   * WorldApiServer.viewDeath
   * Returns the public view of one death: the character that died resolved to a name, and its killer
   */

  return new Object({
    "character": this.sqliteDatabase.getCharacterNameById(row.characterId),
    "level": row.level,
    "killer": row.killer,
    "timestamp": row.createdAt
  });

}

WorldApiServer.prototype.getHighscores = function(response) {

  /*
   * WorldApiServer.getHighscores
   * Serves one board per category, each the top leaders by that category
   */

  let characters = this.sqliteDatabase.getCharacters();

  // The world has not written a snapshot yet: the characters are not known
  if(characters === null) {
    return response.json(CONST.HTTP.SERVICE_UNAVAILABLE, { "message": "The world has not written its database yet." });
  }

  let views = this.rankableViews(characters);

  return response.json(CONST.HTTP.OK, new Object({
    "characters": views.length,
    "limit": HIGHSCORE_LIMIT,
    "boards": this.buildBoards(views)
  }));

}

WorldApiServer.prototype.rankableViews = function(rows) {

  /*
   * WorldApiServer.rankableViews
   * Builds a view for every character that carries skills to rank
   */

  let views = new Array();

  for(let row of rows) {

    let data = JSON.parse(row.data);

    // Do not show gamemasters and gods in highscores
    if(data.role >= ROLES.GAMEMASTER) {
      continue;
    }

    views.push(new HighscoreView(data));

  }

  return views;

}

WorldApiServer.prototype.buildBoards = function(views) {

  /*
   * WorldApiServer.buildBoards
   * Builds the top leaders of every category from the one scan of rankable characters
   */

  let boards = new Object();

  for(let category of Object.values(CONST.SKILLS)) {
    boards[category] = this.buildBoard(views, category);
  }

  return boards;

}

WorldApiServer.prototype.buildBoard = function(views, category) {

  /*
   * WorldApiServer.buildBoard
   * Ranks the characters by one category, highest first with ties broken by name
   */

  let ranked = views.slice().sort(function(a, b) {

    let difference = b.getRankValue(category) - a.getRankValue(category);

    if(difference !== 0) {
      return difference;
    }

    return a.getName().localeCompare(b.getName());

  });

  return ranked.slice(0, HIGHSCORE_LIMIT).map(view => view.toBoardRow(category));

}

WorldApiServer.prototype.getCharacter = function(segment, response) {

  /*
   * WorldApiServer.getCharacter
   * Serves the full public view of a single character addressed by name
   */

  let name = this.decodeName(segment);

  // The name in the path was not valid percent-encoding
  if(name === null) {
    return response.json(CONST.HTTP.BAD_REQUEST, { "message": "The character name is not valid." });
  }

  // The world has not written a snapshot yet: this is not the same as an unknown character
  if(!this.sqliteDatabase.isAvailable()) {
    return response.json(CONST.HTTP.SERVICE_UNAVAILABLE, { "message": "The world has not written its database yet." });
  }

  let row = this.sqliteDatabase.getCharacterByName(name);

  if(row === null) {
    return response.json(CONST.HTTP.NOT_FOUND, { "message": "No character with this name exists." });
  }

  // The house, guild, and deaths are held in their own tables, keyed to the character identifier
  let associations = new Object({
    "house": this.resolveHouse(row.id),
    "guild": this.resolveGuild(row.id),
    "deaths": this.resolveDeaths(row.id)
  });

  return response.json(CONST.HTTP.OK, new CharacterView(row, associations));

}

WorldApiServer.prototype.resolveDeaths = function(characterId) {

  /*
   * WorldApiServer.resolveDeaths
   * Returns the most recent deaths of a single character for its own character page
   */

  let deaths = this.sqliteDatabase.getCharacterDeaths(characterId, CONFIG.API.RECENT_DEATHS);

  // A character with no deaths, or a snapshot that vanished mid-request, shows an empty list
  if(deaths === null) {
    return new Array();
  }

  return deaths.map(this.viewCharacterDeath.bind(this));

}

WorldApiServer.prototype.viewCharacterDeath = function(row) {

  /*
   * WorldApiServer.viewCharacterDeath
   * Returns the public view of one of a character's own deaths: its level and killer at the time
   */

  return new Object({
    "level": row.level,
    "killer": row.killer,
    "timestamp": row.createdAt
  });

}

WorldApiServer.prototype.resolveHouse = function(characterId) {

  /*
   * WorldApiServer.resolveHouse
   * Returns the name of the personal house a character owns, or null when it owns none. A guildhall
   * stores its guild name in the owner field, so this character-keyed lookup never returns one
   */

  for(let houseId of this.sqliteDatabase.getOwnedHouseIds(characterId)) {
    return this.houseDefinitions.get(houseId).name;
  }

  return null;

}

WorldApiServer.prototype.resolveGuild = function(characterId) {

  /*
   * WorldApiServer.resolveGuild
   * Returns the name and rank title of the guild a character is in, or null when it is in none
   */

  let guild = this.sqliteDatabase.getMemberGuild(characterId);

  if(guild === null) {
    return null;
  }

  return new Object({
    "name": guild.name,
    "rank": this.resolveRank(guild, characterId)
  });

}

WorldApiServer.prototype.resolveRank = function(guild, characterId) {

  /*
   * WorldApiServer.resolveRank
   * Returns the title of the rank a member holds in a guild, or null when it has no name
   */

  for(let member of guild.members) {

    if(member.playerId !== characterId) {
      continue;
    }

    // The rank is an index into the guild's own list of rank titles
    if(!Array.isArray(guild.ranks) || member.rank < 0 || member.rank >= guild.ranks.length) {
      return null;
    }

    return guild.ranks[member.rank];

  }

  return null;

}

WorldApiServer.prototype.decodeName = function(segment) {

  /*
   * WorldApiServer.decodeName
   * Returns the character name a path segment carries, or null when it cannot be decoded
   */

  // A malformed percent-encoding throws rather than naming a character
  try {
    return decodeURIComponent(segment);
  } catch(error) {
    return null;
  }

}

WorldApiServer.prototype.decodeHouseId = function(segment) {

  /*
   * WorldApiServer.decodeHouseId
   * Returns the house identifier a path segment carries, or null when it is not a positive integer
   */

  // Only whole positive numbers name a house: reject anything a catalog identifier could never be
  if(!/^[0-9]+$/.test(segment)) {
    return null;
  }

  return Number(segment);

}

export { WorldApiServer };
