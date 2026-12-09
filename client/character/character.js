import { outfitRenderer } from "/outfit-renderer.js";

// The public character view reports the sex as a code; the vocation arrives as a name already
const SEXES = {
  "male": "Male",
  "female": "Female"
};

// The skills shown on the detail page, in the order and under the names they are shown
const SKILLS = [
  [ "magic", "Magic Level" ],
  [ "fist", "Fist Fighting" ],
  [ "club", "Club Fighting" ],
  [ "sword", "Sword Fighting" ],
  [ "axe", "Axe Fighting" ],
  [ "distance", "Distance Fighting" ],
  [ "shielding", "Shielding" ],
  [ "fishing", "Fishing" ]
];

const CharacterPage = function() {

  /*
   * Class CharacterPage
   * Shows a single character on a realm, or a search box to find one by name. A world holds far
   * too many characters to ever list them all, so a character is reached by an exact name
   */

  // The page is scoped to a realm: the world it queries is resolved from the realm identifier
  this.realmId = this.readRealmId();
  this.name = this.readName();

  this.viewElement = document.getElementById("view");
  this.breadcrumb = document.getElementById("breadcrumb");

  // Resolved once the realm is mapped to its world API
  this.apiBase = null;
  this.realmName = null;

  this.load();

}

CharacterPage.prototype.readRealmId = function() {

  /*
   * CharacterPage.readRealmId
   * The realm is chosen by the realm query parameter, or null when it is absent
   */

  let realm = new URLSearchParams(location.search).get("realm");

  if(realm === null) {
    return null;
  }

  return Number(realm);

}

CharacterPage.prototype.readName = function() {

  /*
   * CharacterPage.readName
   * The character is chosen by the name query parameter, or null when it is absent
   */

  return new URLSearchParams(location.search).get("name");

}

CharacterPage.prototype.load = async function() {

  /*
   * CharacterPage.load
   * Resolves the world API for the realm, then shows a character or the search box
   */

  let resolved = await this.resolveApi();

  // The realm could not be mapped to a world API: the failure notice is already shown
  if(resolved === null) {
    return;
  }

  this.apiBase = resolved.base;
  this.realmName = resolved.name;

  // A character has no listing of its own, so both views trail straight back to the realm: the search
  // box is where a character is looked up, and one character closes the trail with its own name
  if(this.name === null) {
    this.renderBreadcrumb([ this.realmCrumb(), this.currentCrumb("Characters") ]);
    return this.renderSearch();
  }

  this.renderBreadcrumb([ this.realmCrumb() ]);

  return this.loadCharacter(this.name);

}

CharacterPage.prototype.resolveApi = async function() {

  /*
   * CharacterPage.resolveApi
   * Maps the realm to the world API that serves its characters, as the login server advertises it
   */

  // A character always belongs to a realm: the realm names which world API holds it
  if(this.realmId === null) {
    this.renderError("Open a character from its realm.");
    return null;
  }

  let realm = await this.fetchRealm(this.realmId);

  // The login server could not be reached, or does not know this realm
  if(realm === null) {
    this.renderError("This realm is unavailable right now. Please try again shortly.");
    return null;
  }

  // The realm is known but publishes no world API to read its characters from
  if(realm.api !== true) {
    this.renderError("This realm does not publish character data.");
    return null;
  }

  return { "base": `${location.protocol}//${realm.subdomain}.${location.host}/api`, "name": realm.name };

}

CharacterPage.prototype.fetchRealm = async function(id) {

  /*
   * CharacterPage.fetchRealm
   * Returns the public status of one realm from the login server, or null on any failure
   */

  let url = `${location.protocol}//login.${location.host}/api`;

  let response;

  try {
    response = await fetch(url, { "method": "GET" });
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
    return null;
  }

  if(!Array.isArray(json.realms)) {
    return null;
  }

  for(let realm of json.realms) {
    if(realm.id === id) {
      return realm;
    }
  }

  return null;

}

CharacterPage.prototype.getApiUrl = function(path) {

  /*
   * CharacterPage.getApiUrl
   * The resolved world API endpoint for a path
   */

  return `${this.apiBase}${path}`;

}

CharacterPage.prototype.fetchJson = async function(path) {

  /*
   * CharacterPage.fetchJson
   * Fetches and parses a world API endpoint, returning the status code and the parsed body
   */

  let response;

  // A world API that cannot be reached at all answers as status zero
  try {
    response = await fetch(this.getApiUrl(path), { "method": "GET", "headers": { "Accept": "application/json" } });
  } catch(error) {
    console.error(error);
    return { "status": 0, "json": null };
  }

  let json = null;

  try {
    json = await response.json();
  } catch(error) {
    json = null;
  }

  return { "status": response.status, "json": json };

}

CharacterPage.prototype.renderSearch = function() {

  /*
   * CharacterPage.renderSearch
   * Shows the box that finds a character by its exact name, filling the page when none is named yet
   */

  document.title = `${this.searchHeading()} - Forby`;

  let panel = this.buildSearchPanel(this.searchHeading(), "h1", "character-title");

  this.viewElement.replaceChildren(panel);

  panel.querySelector("input").focus();

}

CharacterPage.prototype.buildSearchPanel = function(heading, headingTag, headingClass) {

  /*
   * CharacterPage.buildSearchPanel
   * Builds the panel that finds a character by exact name: a heading and the search form. It sits
   * atop the character it found so another can always be searched for without leaving the page
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element(headingTag, headingClass, heading));
  panel.appendChild(header);

  let form = this.element("form", "search-form");

  let input = this.element("input", "character-search");
  input.type = "search";
  input.placeholder = "Character name";

  let button = this.element("button", "search-button", "Search");
  button.type = "submit";

  form.appendChild(input);
  form.appendChild(button);
  form.addEventListener("submit", this.handleSearch.bind(this));

  panel.appendChild(form);

  return panel;

}

CharacterPage.prototype.handleSearch = function(event) {

  /*
   * CharacterPage.handleSearch
   * Opens the named character on this realm: names are unique, so an exact name is enough
   */

  event.preventDefault();

  let value = event.currentTarget.querySelector("input").value.trim();

  if(value.length === 0) {
    return;
  }

  location.assign(`/character/?realm=${this.realmId}&name=${encodeURIComponent(value)}`);

}

CharacterPage.prototype.searchHeading = function() {

  /*
   * CharacterPage.searchHeading
   * The heading of the search box, naming the realm when it is known
   */

  if(this.realmName !== null) {
    return `Find a character on ${this.realmName}`;
  }

  return "Find a character";

}

CharacterPage.prototype.loadCharacter = async function(name) {

  /*
   * CharacterPage.loadCharacter
   * Loads and renders a single character by name
   */

  document.title = `${name} - Forby`;

  let { status, json } = await this.fetchJson(`/characters/${encodeURIComponent(name)}`);

  if(status === 404) {
    return this.renderMissing(name);
  }

  if(status !== 200 || json === null) {
    return this.renderError("This character is unavailable right now. Please try again shortly.");
  }

  this.renderCharacter(json);

}

CharacterPage.prototype.renderCharacter = function(character) {

  /*
   * CharacterPage.renderCharacter
   * Builds the identity and skills panels for a single character
   */

  document.title = `${character.name} - Forby`;

  // Now the character is known, its proper name closes the trail begun while it loaded
  this.renderBreadcrumb([ this.realmCrumb(), this.currentCrumb(character.name) ]);

  // The search box stays atop the character so another can be looked up without going back first
  let panels = [
    this.buildSearchPanel("Find another character", "h2", null),
    this.buildIdentityPanel(character)
  ];

  // The guild and house each get their own section, and only when the character has one
  if(character.guild) {
    panels.push(this.buildGuildPanel(character.guild));
  }

  if(character.house) {
    panels.push(this.buildHousePanel(character.house));
  }

  // The recent deaths are only shown once a character has died at least once
  if(Array.isArray(character.deaths) && character.deaths.length > 0) {
    panels.push(this.buildDeathsPanel(character.deaths));
  }

  this.viewElement.replaceChildren(...panels);

}

CharacterPage.prototype.buildDeathsPanel = function(deaths) {

  /*
   * CharacterPage.buildDeathsPanel
   * Builds the panel of the character's most recent deaths
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h2", null, "Recent deaths"));
  panel.appendChild(header);

  let table = this.element("table", "player-table");

  let head = this.element("thead");
  head.appendChild(this.buildDeathHeadRow());
  table.appendChild(head);

  let body = this.element("tbody");

  for(let death of deaths) {
    body.appendChild(this.buildDeathRow(death));
  }

  table.appendChild(body);

  let wrap = this.element("div", "table-wrap");
  wrap.appendChild(table);
  panel.appendChild(wrap);

  return panel;

}

CharacterPage.prototype.buildDeathHeadRow = function() {

  /*
   * CharacterPage.buildDeathHeadRow
   * Builds the header row of the recent deaths table
   */

  let row = this.element("tr");

  for(let label of [ "When", "Level", "Killed by" ]) {
    row.appendChild(this.element("th", null, label));
  }

  return row;

}

CharacterPage.prototype.buildDeathRow = function(death) {

  /*
   * CharacterPage.buildDeathRow
   * Builds one row of the recent deaths table: when it happened, the level lost, and the killer
   */

  let row = this.element("tr");

  row.appendChild(this.element("td", null, this.formatDeathTime(death.timestamp)));
  row.appendChild(this.element("td", null, this.formatNumber(death.level)));
  row.appendChild(this.element("td", null, this.formatKiller(death.killer)));

  return row;

}

CharacterPage.prototype.formatKiller = function(killer) {

  /*
   * CharacterPage.formatKiller
   * Returns the name of the killer, or a word when the death was not attributed to a creature
   */

  if(typeof killer !== "string" || killer.length === 0) {
    return "Environmental Damage";
  }

  return killer;

}

CharacterPage.prototype.formatDeathTime = function(timestamp) {

  /*
   * CharacterPage.formatDeathTime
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

CharacterPage.prototype.buildIdentityPanel = function(character) {

  /*
   * CharacterPage.buildIdentityPanel
   * Builds the panel that names the character and lays out its statistics
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h1", "character-title", character.name));
  header.appendChild(this.element("p", "character-meta", this.describeCharacter(character)));

  let identity = this.element("div", "character-identity");
  identity.appendChild(this.buildOutfit(character.outfit));
  identity.appendChild(this.buildColumn("Details", this.buildStats(character)));
  identity.appendChild(this.buildColumn("Skills", this.buildSkills(character)));

  panel.appendChild(header);
  panel.appendChild(identity);

  return panel;

}

CharacterPage.prototype.buildColumn = function(title, body) {

  /*
   * CharacterPage.buildColumn
   * Wraps a titled column of the identity row (the details or the skills)
   */

  let column = this.element("div", "identity-column");
  column.appendChild(this.element("h2", "column-title", title));
  column.appendChild(body);

  return column;

}

CharacterPage.prototype.describeCharacter = function(character) {

  /*
   * CharacterPage.describeCharacter
   * Returns the muted line of vocation, sex, and premium standing under the name
   */

  let parts = [ this.capitalize(character.vocation.name), this.getSexName(character.sex) ];

  if(character.premium) {
    parts.push("Premium");
  }

  return parts.join(" · ");

}

CharacterPage.prototype.buildOutfit = function(outfit) {

  /*
   * CharacterPage.buildOutfit
   * Builds the outfit square and fills it from the player's cached client files when available
   */

  let frame = this.element("div", "outfit-frame");

  this.fillOutfit(frame, outfit);

  return frame;

}

CharacterPage.prototype.fillOutfit = async function(frame, outfit) {

  /*
   * CharacterPage.fillOutfit
   * Renders the outfit into its frame, removing the frame when it cannot be drawn
   */

  let canvas = await outfitRenderer.render(outfit);

  // Nothing to show without the player's cached sprite files: leave no empty box behind
  if(canvas === null) {
    frame.remove();
    return;
  }

  canvas.className = "outfit-sprite";
  frame.appendChild(canvas);

}

CharacterPage.prototype.buildStats = function(character) {

  /*
   * CharacterPage.buildStats
   * Builds the compact list of labelled statistics for the character
   */

  let list = this.element("div", "stat-list");

  let stats = new Array();

  stats.push([ "Level", this.formatNumber(character.level) ]);
  stats.push([ "Experience", this.formatNumber(character.experience) ]);
  stats.push([ "Hitpoints", `${this.formatNumber(character.health)} / ${this.formatNumber(character.healthMax)}` ]);
  stats.push([ "Mana", `${this.formatNumber(character.mana)} / ${this.formatNumber(character.manaMax)}` ]);
  stats.push([ "Capacity", this.formatNumber(character.capacityMax) ]);
  stats.push([ "Realm", this.realmName ]);
  stats.push([ "Residence", character.residence ]);
  stats.push([ "Last login", this.formatTimestamp(character.lastVisit) ]);
  stats.push([ "Created", this.formatCreated(character.createdAt) ]);

  for(let [ label, value ] of stats) {
    list.appendChild(this.buildStatLine(label, value));
  }

  return list;

}

CharacterPage.prototype.buildStatLine = function(label, value) {

  /*
   * CharacterPage.buildStatLine
   * Builds one statistic as a label and value on a single line
   */

  let line = this.element("div", "stat-line");
  line.appendChild(this.element("span", "stat-label", label));
  line.appendChild(this.element("span", "stat-value", value));

  return line;

}

CharacterPage.prototype.buildGuildPanel = function(guild) {

  /*
   * CharacterPage.buildGuildPanel
   * Builds the panel naming the character's guild, linked to it, with the member's rank
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h2", null, "Guild"));
  panel.appendChild(header);

  let body = this.element("div", "panel-body");

  let name = this.element("p", "info-value");
  let link = this.element("a", "table-link", guild.name);
  link.href = `/guilds/?realm=${this.realmId}&name=${encodeURIComponent(guild.name)}`;
  name.appendChild(link);
  body.appendChild(name);

  // The rank is only present once the member holds one
  if(guild.rank !== null && guild.rank !== undefined) {
    body.appendChild(this.element("p", "info-note", guild.rank));
  }

  panel.appendChild(body);

  return panel;

}

CharacterPage.prototype.buildHousePanel = function(house) {

  /*
   * CharacterPage.buildHousePanel
   * Builds the panel naming the house the character owns
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h2", null, "House"));
  panel.appendChild(header);

  let body = this.element("div", "panel-body");
  body.appendChild(this.element("p", "info-value", house));
  panel.appendChild(body);

  return panel;

}

CharacterPage.prototype.buildSkills = function(character) {

  /*
   * CharacterPage.buildSkills
   * Builds the compact list of skill progress bars for the identity row, headed by the level and its
   * experience bar the same way the client skill window heads its skills with the level row
   */

  let list = this.element("div", "skill-list");

  list.appendChild(this.buildSkillRow("Experience", { "level": this.formatNumber(character.experience), "percent": character.experiencePercent }));

  for(let [ key, label ] of SKILLS) {
    list.appendChild(this.buildSkillRow(label, character.skills[key]));
  }

  return list;

}

CharacterPage.prototype.buildSkillRow = function(label, skill) {

  /*
   * CharacterPage.buildSkillRow
   * Builds one skill row: the name, the level, and the progress bar through it
   */

  let row = this.element("div", "skill-row");

  let head = this.element("div", "skill-head");
  head.appendChild(this.element("span", "skill-name", label));
  head.appendChild(this.element("span", "skill-level", String(skill.level)));

  let track = this.element("div", "skill-track");
  let fill = this.element("div", "skill-fill");
  fill.style.width = `${skill.percent}%`;
  track.appendChild(fill);

  row.appendChild(head);
  row.appendChild(track);

  return row;

}

CharacterPage.prototype.getSexName = function(sex) {

  /*
   * CharacterPage.getSexName
   * Returns the display name for a sex, or a placeholder when it is unknown
   */

  if(Object.hasOwn(SEXES, sex)) {
    return SEXES[sex];
  }

  return "Unknown";

}

CharacterPage.prototype.capitalize = function(text) {

  /*
   * CharacterPage.capitalize
   * Returns the text with its first letter uppercased
   */

  if(text.length === 0) {
    return text;
  }

  return text[0].toUpperCase() + text.slice(1);

}

CharacterPage.prototype.formatNumber = function(value) {

  /*
   * CharacterPage.formatNumber
   * Returns a number with the thousands separators of the visitor's locale
   */

  return value.toLocaleString();

}

CharacterPage.prototype.formatTimestamp = function(milliseconds) {

  /*
   * CharacterPage.formatTimestamp
   * Renders an epoch timestamp as a local date, or a word when the character never logged in
   */

  if(typeof milliseconds !== "number" || milliseconds <= 0) {
    return "Never";
  }

  return new Date(milliseconds).toLocaleString();

}

CharacterPage.prototype.formatCreated = function(created) {

  /*
   * CharacterPage.formatCreated
   * Renders the stored creation timestamp as its calendar date
   */

  if(typeof created !== "string") {
    return "Unknown";
  }

  return created.slice(0, 10);

}

CharacterPage.prototype.renderMissing = function(name) {

  /*
   * CharacterPage.renderMissing
   * Shown when no character with the requested name exists: the search box stays so the visitor,
   * who most likely mistyped the name, can try another without going back first
   */

  document.title = "Character - Forby";

  // The requested name still closes the trail, so the notice reads as the page it was sought on
  this.renderBreadcrumb([ this.realmCrumb(), this.currentCrumb(name) ]);

  let search = this.buildSearchPanel("Find another character", "h2", null);
  let notice = this.buildNoticePanel(`No character named ${name} exists on this realm.`);

  this.viewElement.replaceChildren(search, notice);

}

CharacterPage.prototype.renderError = function(message) {

  /*
   * CharacterPage.renderError
   * Shows a single line notice that the data could not be loaded
   */

  this.renderNotice(message);

}

CharacterPage.prototype.renderNotice = function(message) {

  /*
   * CharacterPage.renderNotice
   * Replaces the view with a single panel holding an explanatory line
   */

  this.viewElement.replaceChildren(this.buildNoticePanel(message));

}

CharacterPage.prototype.buildNoticePanel = function(message) {

  /*
   * CharacterPage.buildNoticePanel
   * Builds a panel holding a single line of explanatory text
   */

  let panel = this.element("section", "panel");
  let body = this.element("div", "notice-body");
  body.appendChild(this.element("p", null, message));
  panel.appendChild(body);

  return panel;

}

CharacterPage.prototype.renderBreadcrumb = function(crumbs) {

  /*
   * CharacterPage.renderBreadcrumb
   * Fills the breadcrumb with a back arrow and each crumb, rooted at the realm listing: every ancestor
   * links back, and the final crumb names the page currently shown as plain text
   */

  // Every realm-scoped page hangs beneath the realm listing, so the trail always roots there
  let trail = [ { "text": "All realms", "href": "/" }, ...crumbs ];

  let nodes = [ document.createTextNode("❮❮ ") ];

  for(let i = 0; i < trail.length; i++) {

    if(i > 0) {
      nodes.push(this.element("span", "crumb-separator", "›"));
    }

    // A crumb with no destination is where we already are, so it is shown but does not link
    if(trail[i].href === null) {
      nodes.push(this.element("span", "crumb crumb-current", trail[i].text));
    } else {
      let link = this.element("a", "crumb", trail[i].text);
      link.href = trail[i].href;
      nodes.push(link);
    }

  }

  this.breadcrumb.replaceChildren(...nodes);

}

CharacterPage.prototype.currentCrumb = function(text) {

  /*
   * CharacterPage.currentCrumb
   * The final breadcrumb entry, naming the page currently shown; it links nowhere, being where we are
   */

  return { "text": text, "href": null };

}

CharacterPage.prototype.realmCrumb = function() {

  /*
   * CharacterPage.realmCrumb
   * The breadcrumb entry for the realm the character belongs to
   */

  return { "text": this.realmLabel(), "href": this.realmLink() };

}

CharacterPage.prototype.realmLink = function() {

  /*
   * CharacterPage.realmLink
   * The URL of the realm this page belongs to, or the home page when no realm is set
   */

  if(this.realmId === null) {
    return "/";
  }

  return `/realm/?id=${this.realmId}`;

}

CharacterPage.prototype.realmLabel = function() {

  /*
   * CharacterPage.realmLabel
   * The name the realm crumb shows: the realm's own name, or a fallback when it is not known
   */

  if(this.realmName !== null) {
    return this.realmName;
  }

  if(this.realmId !== null) {
    return "Realm";
  }

  return "Home";

}

CharacterPage.prototype.element = function(tag, className, text) {

  /*
   * CharacterPage.element
   * Builds an element with an optional class name and text content
   */

  let node = document.createElement(tag);

  if(className) {
    node.className = className;
  }

  if(text !== undefined) {
    node.textContent = text;
  }

  return node;

}

new CharacterPage();
