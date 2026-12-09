// The player list refreshes on this interval so it stays live without a reload
const REFRESH_INTERVAL_MS = 30000;

// The public status reports vocation and sex as their numeric codes
const VOCATIONS = {
  0: "Citizen",
  1: "Knight",
  2: "Paladin",
  3: "Sorcerer",
  4: "Druid",
  5: "Elite Knight",
  6: "Royal Paladin",
  7: "Master Sorcerer",
  8: "Elder Druid"
};

const SEXES = {
  0: "Male",
  1: "Female"
};

const RealmPage = function() {

  /*
   * Class RealmPage
   * Shows who is online in one realm, selected by the id query parameter
   */

  this.realmId = this.readRealmId();

  this.titleElement = document.getElementById("realm-title");
  this.metaElement = document.getElementById("realm-meta");
  this.summaryElement = document.getElementById("players-summary");
  this.playersElement = document.getElementById("players");
  this.searchLink = document.getElementById("find-character");
  this.highscoresLink = document.getElementById("browse-highscores");
  this.guildsLink = document.getElementById("browse-guilds");
  this.housesLink = document.getElementById("browse-houses");
  this.deathsPanel = document.getElementById("deaths-panel");
  this.deathsElement = document.getElementById("deaths");

  // The reported realm, kept so the player rows can link to its characters
  this.realmData = null;

  // A refresh that fails after the first render keeps the last view
  this.loaded = false;

  this.refresh();

  window.setInterval(this.refresh.bind(this), REFRESH_INTERVAL_MS);

}

RealmPage.prototype.readRealmId = function() {

  /*
   * RealmPage.readRealmId
   * The realm is chosen by the id query parameter, or null when it is absent
   */

  let id = new URLSearchParams(location.search).get("id");

  if(id === null) {
    return null;
  }

  return Number(id);

}

RealmPage.prototype.getApiUrl = function() {

  /*
   * RealmPage.getApiUrl
   * The public status endpoint on the same host as the site: mirrors the game client
   */

  return `${location.protocol}//login.${location.host}/api`;

}

RealmPage.prototype.refresh = async function() {

  /*
   * RealmPage.refresh
   * Fetches the status, finds this realm, and renders it or reports the failure
   */

  let json = await this.fetchStatus();

  if(json === null) {
    return this.renderError();
  }

  let realm = this.findRealm(json.realms);

  if(realm === null) {
    return this.renderMissing();
  }

  this.render(realm);

}

RealmPage.prototype.fetchStatus = async function() {

  /*
   * RealmPage.fetchStatus
   * Returns the parsed status payload, or null on any transport or shape error
   */

  let response;

  try {
    response = await fetch(this.getApiUrl(), { "method": "GET" });
  } catch(error) {
    console.error(error);
    return null;
  }

  if(!response.ok) {
    return null;
  }

  let json;

  try {
    json = await response.json();
  } catch(error) {
    console.error(error);
    return null;
  }

  if(!Array.isArray(json.realms)) {
    return null;
  }

  return json;

}

RealmPage.prototype.findRealm = function(realms) {

  /*
   * RealmPage.findRealm
   * Returns the reported realm matching the requested id, or null when unknown
   */

  for(let realm of realms) {
    if(realm.id === this.realmId) {
      return realm;
    }
  }

  return null;

}

RealmPage.prototype.render = function(realm) {

  /*
   * RealmPage.render
   * Rebuilds the realm identity and player list from the reported realm
   */

  document.title = `${realm.name} - Forby`;

  this.realmData = realm;

  this.titleElement.textContent = realm.name;
  this.updateActions(realm);
  this.renderMeta(realm);
  this.renderPlayers(realm);
  this.renderDeaths(realm);

  this.loaded = true;

}

RealmPage.prototype.updateActions = function(realm) {

  /*
   * RealmPage.updateActions
   * Shows the links to the realm's characters, guilds, and houses when it publishes a world API
   */

  if(realm.api !== true) {
    this.searchLink.hidden = true;
    this.highscoresLink.hidden = true;
    this.guildsLink.hidden = true;
    this.housesLink.hidden = true;
    return;
  }

  this.searchLink.href = `/character/?realm=${realm.id}`;
  this.searchLink.hidden = false;

  this.highscoresLink.href = `/highscores/?realm=${realm.id}`;
  this.highscoresLink.hidden = false;

  this.guildsLink.href = `/guilds/?realm=${realm.id}`;
  this.guildsLink.hidden = false;

  this.housesLink.href = `/houses/?realm=${realm.id}`;
  this.housesLink.hidden = false;

}

RealmPage.prototype.renderDeaths = async function(realm) {

  /*
   * RealmPage.renderDeaths
   * Loads and renders the latest deaths from the realm's world API, hiding the panel when it has none
   */

  if(realm.api !== true) {
    this.deathsPanel.hidden = true;
    return;
  }

  let deaths = await this.fetchDeaths(`${location.protocol}//${realm.subdomain}.${location.host}/api`);

  // A world API that is unreachable or reports no deaths leaves the panel hidden
  if(deaths === null || deaths.length === 0) {
    this.deathsPanel.hidden = true;
    return;
  }

  this.deathsElement.replaceChildren(this.createDeathsTable(deaths));
  this.deathsPanel.hidden = false;

}

RealmPage.prototype.fetchDeaths = async function(apiBase) {

  /*
   * RealmPage.fetchDeaths
   * Returns the latest deaths reported by the world API, or null on any transport or shape error
   */

  let response;

  try {
    response = await fetch(`${apiBase}/deaths`, { "method": "GET", "headers": { "Accept": "application/json" } });
  } catch(error) {
    console.error(error);
    return null;
  }

  if(!response.ok) {
    return null;
  }

  let json;

  try {
    json = await response.json();
  } catch(error) {
    console.error(error);
    return null;
  }

  if(!Array.isArray(json.deaths)) {
    return null;
  }

  return json.deaths;

}

RealmPage.prototype.createDeathsTable = function(deaths) {

  /*
   * RealmPage.createDeathsTable
   * Builds the table of the latest deaths and their public attributes
   */

  let table = document.createElement("table");
  table.className = "player-table";

  let head = document.createElement("thead");
  head.appendChild(this.createHeadRow([ "Character", "Level", "Killed by", "When" ]));
  table.appendChild(head);

  let body = document.createElement("tbody");

  for(let death of deaths) {
    body.appendChild(this.createDeathRow(death));
  }

  table.appendChild(body);

  return table;

}

RealmPage.prototype.createDeathRow = function(death) {

  /*
   * RealmPage.createDeathRow
   * Builds one death row, linking the character to its page
   */

  let row = document.createElement("tr");

  // A death whose character no longer resolves to a name has no page to link to
  if(death.character === null || death.character === undefined) {
    row.appendChild(this.createCell("—"));
  } else {
    row.appendChild(this.createNameCell(death.character));
  }

  row.appendChild(this.createCell(String(death.level)));
  row.appendChild(this.createCell(this.formatKiller(death.killer)));
  row.appendChild(this.createCell(this.formatDeathTime(death.timestamp)));

  return row;

}

RealmPage.prototype.formatKiller = function(killer) {

  /*
   * RealmPage.formatKiller
   * Returns the name of the killer, or a word when the death was not attributed to a creature
   */

  if(typeof killer !== "string" || killer.length === 0) {
    return "Environmental Damage";
  }

  return killer;

}

RealmPage.prototype.formatDeathTime = function(timestamp) {

  /*
   * RealmPage.formatDeathTime
   * Renders the stored death timestamp as a local date and time
   */

  if(typeof timestamp !== "string") {
    return "Unknown";
  }

  // The log stores UTC as "YYYY-MM-DD HH:MM:SS": normalise it to an ISO instant before formatting
  let date = new Date(`${timestamp.replace(" ", "T")}Z`);

  if(Number.isNaN(date.getTime())) {
    return timestamp;
  }

  return date.toLocaleString();

}

RealmPage.prototype.hasCharacterApi = function() {

  /*
   * RealmPage.hasCharacterApi
   * Returns whether this realm publishes a world API to read its characters from
   */

  if(this.realmData === null) {
    return false;
  }

  return this.realmData.api === true;

}

RealmPage.prototype.renderMeta = function(realm) {

  /*
   * RealmPage.renderMeta
   * Writes the realm location, type, and whether it is currently online
   */

  let parts = [ realm.location, realm.status ];

  if(realm.online) {
    parts.push("Online");
    if(typeof realm.uptime === "number") {
      parts.push(`Uptime ${this.formatUptime(realm.uptime)}`);
    }
    if(typeof realm.worldTime === "string") {
      parts.push(this.formatWorldTime(realm.worldTime));
    }
  } else {
    parts.push("Offline");
  }

  this.metaElement.textContent = parts.join(" · ");

}

RealmPage.prototype.formatUptime = function(seconds) {

  /*
   * RealmPage.formatUptime
   * Renders a duration in seconds as its two largest units, coarsest first
   */

  let days = Math.floor(seconds / 86400);
  let hours = Math.floor(seconds / 3600) % 24;
  let minutes = Math.floor(seconds / 60) % 60;

  if(days > 0) {
    return `${days}d ${hours}h`;
  }

  if(hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  return `${minutes}m`;

}

RealmPage.prototype.formatWorldTime = function(worldTime) {

  /*
   * RealmPage.formatWorldTime
   * Prefixes the world clock with a sun by day and a moon by night, split at the
   * 06:00 and 18:00 boundaries the world clock uses for its own day segments
   */

  let hour = Number(worldTime.slice(0, 2));
  let icon = "🌙";

  if(hour >= 6 && hour < 18) {
    icon = "☀️";
  }

  return `${icon} ${worldTime}`;

}

RealmPage.prototype.renderPlayers = function(realm) {

  /*
   * RealmPage.renderPlayers
   * Renders the online player table, or a notice when there is nothing to show
   */

  if(!realm.online) {
    this.summaryElement.textContent = "Offline";
    return this.renderNotice("This realm is offline right now.");
  }

  let players = this.sortPlayers(realm.players);

  this.summaryElement.textContent = `${players.length} ${this.pluralize(players.length, "player", "players")}`;

  if(players.length === 0) {
    return this.renderNotice("No players are online right now.");
  }

  this.playersElement.replaceChildren(this.createTable(players));

}

RealmPage.prototype.sortPlayers = function(players) {

  /*
   * RealmPage.sortPlayers
   * Returns the players ordered by level, highest first, then by name
   */

  return players.slice().sort(function(a, b) {

    if(b.level !== a.level) {
      return b.level - a.level;
    }

    return a.name.localeCompare(b.name);

  });

}

RealmPage.prototype.createTable = function(players) {

  /*
   * RealmPage.createTable
   * Builds the table of online players and their public attributes
   */

  let table = document.createElement("table");
  table.className = "player-table";

  let head = document.createElement("thead");
  head.appendChild(this.createHeadRow([ "Name", "Level", "Vocation", "Sex" ]));
  table.appendChild(head);

  let body = document.createElement("tbody");

  for(let player of players) {
    body.appendChild(this.createRow(player));
  }

  table.appendChild(body);

  return table;

}

RealmPage.prototype.createHeadRow = function(labels) {

  /*
   * RealmPage.createHeadRow
   * Builds the header row from the column labels
   */

  let row = document.createElement("tr");

  for(let label of labels) {
    let cell = document.createElement("th");
    cell.textContent = label;
    row.appendChild(cell);
  }

  return row;

}

RealmPage.prototype.createRow = function(player) {

  /*
   * RealmPage.createRow
   * Builds one player row, resolving the vocation and sex codes to names
   */

  let row = document.createElement("tr");

  row.appendChild(this.createNameCell(player.name));
  row.appendChild(this.createCell(String(player.level)));
  row.appendChild(this.createCell(this.getVocationName(player.vocation)));
  row.appendChild(this.createCell(this.getSexName(player.sex)));

  return row;

}

RealmPage.prototype.createNameCell = function(name) {

  /*
   * RealmPage.createNameCell
   * Builds the name cell, linking to the character page when this realm publishes one
   */

  let cell = document.createElement("td");

  // A realm without a published world API cannot resolve its characters: show plain names
  if(!this.hasCharacterApi()) {
    cell.textContent = name;
    return cell;
  }

  let link = document.createElement("a");
  link.className = "character-link";
  link.href = `/character/?realm=${this.realmId}&name=${encodeURIComponent(name)}`;
  link.textContent = name;

  cell.appendChild(link);

  return cell;

}

RealmPage.prototype.createCell = function(text) {

  /*
   * RealmPage.createCell
   * Builds one table cell holding the passed text
   */

  let cell = document.createElement("td");
  cell.textContent = text;
  return cell;

}

RealmPage.prototype.getVocationName = function(code) {

  /*
   * RealmPage.getVocationName
   * Returns the display name for a vocation code, or a placeholder when unknown
   */

  if(Object.hasOwn(VOCATIONS, code)) {
    return VOCATIONS[code];
  }

  return "Unknown";

}

RealmPage.prototype.getSexName = function(code) {

  /*
   * RealmPage.getSexName
   * Returns the display name for a sex code, or a placeholder when unknown
   */

  if(Object.hasOwn(SEXES, code)) {
    return SEXES[code];
  }

  return "Unknown";

}

RealmPage.prototype.renderNotice = function(message) {

  /*
   * RealmPage.renderNotice
   * Replaces the player area with a single line of explanatory text
   */

  let notice = document.createElement("div");
  notice.className = "realms-notice";
  notice.textContent = message;

  this.playersElement.replaceChildren(notice);

}

RealmPage.prototype.renderMissing = function() {

  /*
   * RealmPage.renderMissing
   * Shown when the id does not match any configured realm
   */

  document.title = "Realm - Forby";

  this.titleElement.textContent = "Realm not found";
  this.metaElement.textContent = "";
  this.summaryElement.textContent = "";

  this.renderNotice("This realm does not exist. Return to the home page to pick a realm.");

  this.loaded = true;

}

RealmPage.prototype.renderError = function() {

  /*
   * RealmPage.renderError
   * Shows the unavailable notice, but keeps the last good view on a later refresh
   */

  if(this.loaded) {
    return;
  }

  this.summaryElement.textContent = "Unavailable";

  this.renderNotice("The player list is unavailable right now. Please try again shortly.");

}

RealmPage.prototype.pluralize = function(count, singular, plural) {

  /*
   * RealmPage.pluralize
   * Returns the singular word for a count of one, and the plural otherwise
   */

  if(count === 1) {
    return singular;
  }

  return plural;

}

new RealmPage();
