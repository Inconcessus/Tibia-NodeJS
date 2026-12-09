import CONST from "/data/740/constants.json" with { "type": "json" };

// Each board's tab label, the header of its ranked value column, and the skill constant the world
// API keys it by. Experience is listed first by choice, though it is the last of the skill constants
const CATEGORIES = [
  { "skill": CONST.SKILLS.EXPERIENCE, "key": "experience", "label": "Experience", "value": "Experience" },
  { "skill": CONST.SKILLS.MAGIC, "key": "magic", "label": "Magic", "value": "Magic Level" },
  { "skill": CONST.SKILLS.FIST, "key": "fist", "label": "Fist", "value": "Fist Fighting" },
  { "skill": CONST.SKILLS.CLUB, "key": "club", "label": "Club", "value": "Club Fighting" },
  { "skill": CONST.SKILLS.SWORD, "key": "sword", "label": "Sword", "value": "Sword Fighting" },
  { "skill": CONST.SKILLS.AXE, "key": "axe", "label": "Axe", "value": "Axe Fighting" },
  { "skill": CONST.SKILLS.DISTANCE, "key": "distance", "label": "Distance", "value": "Distance Fighting" },
  { "skill": CONST.SKILLS.SHIELDING, "key": "shielding", "label": "Shielding", "value": "Shielding" },
  { "skill": CONST.SKILLS.FISHING, "key": "fishing", "label": "Fishing", "value": "Fishing" }
];

const HighscoresPage = function() {

  /*
   * Class HighscoresPage
   * Shows one board of a realm at a time: the top characters by experience, or by a single skill.
   * The server ranks and caps every board, so the page holds only the leaders, never the whole realm
   */

  // The page is scoped to a realm: the world it queries is resolved from the realm identifier
  this.realmId = this.readRealmId();
  this.category = this.readCategory();

  this.viewElement = document.getElementById("view");
  this.breadcrumb = document.getElementById("breadcrumb");

  // Resolved once the realm is mapped to its world API
  this.apiBase = null;
  this.realmName = null;

  // The capped boards keyed by category, the count they were drawn from, and the cap itself
  this.boards = null;
  this.total = 0;
  this.limit = 0;

  this.load();

}

HighscoresPage.prototype.readRealmId = function() {

  /*
   * HighscoresPage.readRealmId
   * The realm is chosen by the realm query parameter, or null when it is absent
   */

  let realm = new URLSearchParams(location.search).get("realm");

  if(realm === null) {
    return null;
  }

  return Number(realm);

}

HighscoresPage.prototype.readCategory = function() {

  /*
   * HighscoresPage.readCategory
   * The board is chosen by the category query parameter, defaulting to experience when absent or unknown
   */

  let category = new URLSearchParams(location.search).get("category");

  if(this.findCategory(category) === null) {
    return "experience";
  }

  return category;

}

HighscoresPage.prototype.findCategory = function(key) {

  /*
   * HighscoresPage.findCategory
   * Returns the descriptor of a board by its key, or null when no board carries it
   */

  for(let category of CATEGORIES) {
    if(category.key === key) {
      return category;
    }
  }

  return null;

}

HighscoresPage.prototype.load = async function() {

  /*
   * HighscoresPage.load
   * Resolves the world API for the realm, then loads its boards
   */

  let resolved = await this.resolveApi();

  // The realm could not be mapped to a world API: the failure notice is already shown
  if(resolved === null) {
    return;
  }

  this.apiBase = resolved.base;
  this.realmName = resolved.name;

  // The boards return to the realm the characters belong to
  this.renderBreadcrumb([ this.realmCrumb(), this.currentCrumb("Highscores") ]);

  return this.loadBoards();

}

HighscoresPage.prototype.resolveApi = async function() {

  /*
   * HighscoresPage.resolveApi
   * Maps the realm to the world API that serves its characters, as the login server advertises it
   */

  // The boards always belong to a realm: the realm names which world API holds them
  if(this.realmId === null) {
    this.renderError("Open the highscores from a realm.");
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

HighscoresPage.prototype.fetchRealm = async function(id) {

  /*
   * HighscoresPage.fetchRealm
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

HighscoresPage.prototype.fetchJson = async function(path) {

  /*
   * HighscoresPage.fetchJson
   * Fetches and parses a world API endpoint, returning the status code and the parsed body
   */

  let response;

  // A world API that cannot be reached at all answers as status zero
  try {
    response = await fetch(`${this.apiBase}${path}`, { "method": "GET", "headers": { "Accept": "application/json" } });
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

HighscoresPage.prototype.loadBoards = async function() {

  /*
   * HighscoresPage.loadBoards
   * Loads every capped board of the realm in one request and renders the chosen one
   */

  document.title = `Highscores - Forby`;

  let { status, json } = await this.fetchJson("/highscores");

  if(status !== 200 || json === null || json.boards === null || typeof json.boards !== "object") {
    return this.renderError("The highscores are unavailable right now. Please try again shortly.");
  }

  this.boards = {};
  this.total = json.characters;
  this.limit = json.limit;

  // The API keys each board by its skill constant; the descriptors name which board fills each tab
  for(let category of CATEGORIES) {

    let rows = json.boards[category.skill];

    if(Array.isArray(rows)) {
      this.boards[category.key] = rows;
    }

  }

  this.render();

}

HighscoresPage.prototype.render = function() {

  /*
   * HighscoresPage.render
   * Builds the panel holding the board tabs and the chosen board, or a notice when the realm is empty
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h1", "directory-title", this.listHeading()));
  header.appendChild(this.element("p", "realms-summary", this.summaryText()));
  panel.appendChild(header);

  panel.appendChild(this.buildTabs());

  let board = this.currentBoard();

  if(board.length === 0) {
    panel.appendChild(this.buildNotice("No characters have been created on this realm yet."));
    return this.viewElement.replaceChildren(panel);
  }

  let wrap = this.element("div", "table-wrap");
  wrap.appendChild(this.buildTable(board));
  panel.appendChild(wrap);

  this.viewElement.replaceChildren(panel);

}

HighscoresPage.prototype.buildTabs = function() {

  /*
   * HighscoresPage.buildTabs
   * Builds the row of board tabs, marking the one currently shown
   */

  let tabs = this.element("div", "board-tabs");

  for(let category of CATEGORIES) {
    tabs.appendChild(this.buildTab(category));
  }

  return tabs;

}

HighscoresPage.prototype.buildTab = function(category) {

  /*
   * HighscoresPage.buildTab
   * Builds one board tab, highlighting it when its board is the one shown
   */

  let tab = this.element("button", "board-tab", category.label);
  tab.type = "button";

  if(category.key === this.category) {
    tab.classList.add("active");
  }

  tab.addEventListener("click", this.selectCategory.bind(this, category.key));

  return tab;

}

HighscoresPage.prototype.selectCategory = function(key) {

  /*
   * HighscoresPage.selectCategory
   * Shows the board of a category. Every board is already loaded, so this only re-renders and keeps
   * the shown board in the address so it can be linked to directly
   */

  if(key === this.category) {
    return;
  }

  this.category = key;

  history.replaceState(null, "", `/highscores/?realm=${this.realmId}&category=${key}`);

  this.render();

}

HighscoresPage.prototype.currentBoard = function() {

  /*
   * HighscoresPage.currentBoard
   * Returns the rows of the board currently shown, or an empty board when the realm holds none
   */

  let board = this.boards[this.category];

  if(!Array.isArray(board)) {
    return new Array();
  }

  return board;

}

HighscoresPage.prototype.buildTable = function(board) {

  /*
   * HighscoresPage.buildTable
   * Builds the ranked table of the chosen board
   */

  let descriptor = this.findCategory(this.category);

  let table = this.element("table", "player-table highscore-table");

  let head = this.element("thead");
  head.appendChild(this.buildHeadRow([ "#", "Name", "Sex", "Vocation", "Level", descriptor.value ]));
  table.appendChild(head);

  let body = this.element("tbody");

  let rank = 1;

  for(let row of board) {
    body.appendChild(this.buildRow(row, rank));
    rank++;
  }

  table.appendChild(body);

  return table;

}

HighscoresPage.prototype.buildHeadRow = function(labels) {

  /*
   * HighscoresPage.buildHeadRow
   * Builds a table header row from the column labels
   */

  let row = this.element("tr");

  for(let label of labels) {
    row.appendChild(this.element("th", null, label));
  }

  return row;

}

HighscoresPage.prototype.buildRow = function(row, rank) {

  /*
   * HighscoresPage.buildRow
   * Builds one ranked row: its rank, the character linked to its page, vocation, level, and value
   */

  let element = this.element("tr");

  element.appendChild(this.element("td", "rank-cell", String(rank)));
  element.appendChild(this.characterCell(row.name));
  element.appendChild(this.element("td", null, this.capitalize(row.sex)));
  element.appendChild(this.element("td", null, this.capitalize(row.vocation)));
  element.appendChild(this.element("td", null, this.formatNumber(row.level)));
  element.appendChild(this.element("td", null, this.formatNumber(row.value)));

  return element;

}

HighscoresPage.prototype.characterCell = function(name) {

  /*
   * HighscoresPage.characterCell
   * Builds a table cell linking a character name to its page
   */

  let cell = this.element("td");

  let link = this.element("a", "table-link", name);
  link.href = `/character/?realm=${this.realmId}&name=${encodeURIComponent(name)}`;
  cell.appendChild(link);

  return cell;

}

HighscoresPage.prototype.listHeading = function() {

  /*
   * HighscoresPage.listHeading
   * The heading of the boards, naming the realm when it is known
   */

  if(this.realmName !== null) {
    return `Heroes of ${this.realmName}`;
  }

  return "Heroes";

}

HighscoresPage.prototype.summaryText = function() {

  /*
   * HighscoresPage.summaryText
   * The muted line under the heading: the realm total, noting the capped leaders when it is larger
   */

  if(this.total <= this.limit) {
    return `${this.total} ${this.pluralize(this.total, "character", "characters")}`;
  }

  return `Top ${this.limit} of ${this.formatNumber(this.total)} characters`;

}

HighscoresPage.prototype.capitalize = function(text) {

  /*
   * HighscoresPage.capitalize
   * Returns the text with its first letter uppercased
   */

  if(typeof text !== "string" || text.length === 0) {
    return "—";
  }

  return text[0].toUpperCase() + text.slice(1);

}

HighscoresPage.prototype.formatNumber = function(value) {

  /*
   * HighscoresPage.formatNumber
   * Returns a number with the thousands separators of the visitor's locale
   */

  return value.toLocaleString();

}

HighscoresPage.prototype.pluralize = function(count, singular, plural) {

  /*
   * HighscoresPage.pluralize
   * Returns the singular word for a count of one, and the plural otherwise
   */

  if(count === 1) {
    return singular;
  }

  return plural;

}

HighscoresPage.prototype.buildNotice = function(message) {

  /*
   * HighscoresPage.buildNotice
   * Builds the body that holds a single line of explanatory text
   */

  let body = this.element("div", "notice-body");
  body.appendChild(this.element("p", null, message));

  return body;

}

HighscoresPage.prototype.renderError = function(message) {

  /*
   * HighscoresPage.renderError
   * Shows a single line notice that the boards could not be loaded
   */

  let panel = this.element("section", "panel");
  panel.appendChild(this.buildNotice(message));

  this.viewElement.replaceChildren(panel);

}

HighscoresPage.prototype.renderBreadcrumb = function(crumbs) {

  /*
   * HighscoresPage.renderBreadcrumb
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

HighscoresPage.prototype.realmCrumb = function() {

  /*
   * HighscoresPage.realmCrumb
   * The breadcrumb entry for the realm the boards belong to
   */

  return { "text": this.realmLabel(), "href": this.realmLink() };

}

HighscoresPage.prototype.currentCrumb = function(text) {

  /*
   * HighscoresPage.currentCrumb
   * The final breadcrumb entry, naming the page currently shown; it links nowhere, being where we are
   */

  return { "text": text, "href": null };

}

HighscoresPage.prototype.realmLink = function() {

  /*
   * HighscoresPage.realmLink
   * The URL of the realm these boards belong to, or the home page when no realm is set
   */

  if(this.realmId === null) {
    return "/";
  }

  return `/realm/?id=${this.realmId}`;

}

HighscoresPage.prototype.realmLabel = function() {

  /*
   * HighscoresPage.realmLabel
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

HighscoresPage.prototype.element = function(tag, className, text) {

  /*
   * HighscoresPage.element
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

new HighscoresPage();
