const GuildsPage = function() {

  /*
   * Class GuildsPage
   * Shows the guilds of a realm as a list, or one guild and its roster when a name is given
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

GuildsPage.prototype.readRealmId = function() {

  /*
   * GuildsPage.readRealmId
   * The realm is chosen by the realm query parameter, or null when it is absent
   */

  let realm = new URLSearchParams(location.search).get("realm");

  if(realm === null) {
    return null;
  }

  return Number(realm);

}

GuildsPage.prototype.readName = function() {

  /*
   * GuildsPage.readName
   * The guild is chosen by the name query parameter, or null when it is absent
   */

  return new URLSearchParams(location.search).get("name");

}

GuildsPage.prototype.load = async function() {

  /*
   * GuildsPage.load
   * Resolves the world API for the realm, then shows one guild or the list of guilds
   */

  let resolved = await this.resolveApi();

  // The realm could not be mapped to a world API: the failure notice is already shown
  if(resolved === null) {
    return;
  }

  this.apiBase = resolved.base;
  this.realmName = resolved.name;

  // A single guild trails back through the listing to the realm; the listing trails to the realm
  if(this.name !== null) {
    this.renderBreadcrumb([ this.realmCrumb(), this.guildsCrumb() ]);
    return this.loadGuild(this.name);
  }

  this.renderBreadcrumb([ this.realmCrumb(), this.currentCrumb("Guilds") ]);

  return this.loadGuilds();

}

GuildsPage.prototype.resolveApi = async function() {

  /*
   * GuildsPage.resolveApi
   * Maps the realm to the world API that serves its guilds, as the login server advertises it
   */

  // The guilds always belong to a realm: the realm names which world API holds them
  if(this.realmId === null) {
    this.renderError("Open the guilds from a realm.");
    return null;
  }

  let realm = await this.fetchRealm(this.realmId);

  // The login server could not be reached, or does not know this realm
  if(realm === null) {
    this.renderError("This realm is unavailable right now. Please try again shortly.");
    return null;
  }

  // The realm is known but publishes no world API to read its guilds from
  if(realm.api !== true) {
    this.renderError("This realm does not publish guild data.");
    return null;
  }

  return { "base": `${location.protocol}//${realm.subdomain}.${location.host}/api`, "name": realm.name };

}

GuildsPage.prototype.fetchRealm = async function(id) {

  /*
   * GuildsPage.fetchRealm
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

GuildsPage.prototype.fetchJson = async function(path) {

  /*
   * GuildsPage.fetchJson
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

GuildsPage.prototype.loadGuilds = async function() {

  /*
   * GuildsPage.loadGuilds
   * Loads and renders the list of every guild on the realm
   */

  document.title = `Guilds - Forby`;

  let { status, json } = await this.fetchJson("/guilds");

  if(status !== 200 || json === null || !Array.isArray(json.guilds)) {
    return this.renderError("The guilds are unavailable right now. Please try again shortly.");
  }

  this.renderGuilds(json.guilds);

}

GuildsPage.prototype.renderGuilds = function(guilds) {

  /*
   * GuildsPage.renderGuilds
   * Builds the panel listing every guild, or a notice when the realm has none
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h1", "directory-title", this.listHeading()));
  header.appendChild(this.element("p", "realms-summary", `${guilds.length} ${this.pluralize(guilds.length, "guild", "guilds")}`));
  panel.appendChild(header);

  panel.appendChild(this.buildFoundNote());

  if(guilds.length === 0) {
    panel.appendChild(this.buildNotice("No guilds have been founded on this realm yet."));
    return this.viewElement.replaceChildren(panel);
  }

  let sorted = guilds.slice().sort((a, b) => a.name.localeCompare(b.name));

  let wrap = this.element("div", "table-wrap");
  wrap.appendChild(this.buildGuildTable(sorted));
  panel.appendChild(wrap);

  this.viewElement.replaceChildren(panel);

}

GuildsPage.prototype.buildFoundNote = function() {

  /*
   * GuildsPage.buildFoundNote
   * The line above the listing naming where a visitor founds a guild
   */

  let note = this.element("p", "page-note");

  note.appendChild(document.createTextNode("Visit the "));
  note.appendChild(this.element("span", "page-note-name", "Baron"));
  note.appendChild(document.createTextNode(" in Edron Castle to found a guild."));

  return note;

}

GuildsPage.prototype.buildGuildTable = function(guilds) {

  /*
   * GuildsPage.buildGuildTable
   * Builds the table of guilds and their public attributes
   */

  let table = this.element("table", "player-table");

  let head = this.element("thead");
  head.appendChild(this.buildHeadRow([ "Guild", "Members", "Guildmaster", "Founded" ]));
  table.appendChild(head);

  let body = this.element("tbody");

  for(let guild of guilds) {
    body.appendChild(this.buildGuildRow(guild));
  }

  table.appendChild(body);

  return table;

}

GuildsPage.prototype.buildGuildRow = function(guild) {

  /*
   * GuildsPage.buildGuildRow
   * Builds one guild row, linking the name through to the guild and the guildmaster to its character
   */

  let row = this.element("tr");

  let nameCell = this.element("td");
  nameCell.appendChild(this.guildLink(guild.name));
  row.appendChild(nameCell);

  row.appendChild(this.element("td", null, this.formatNumber(guild.memberCount)));
  row.appendChild(this.characterCell(guild.guildmaster));
  row.appendChild(this.element("td", null, this.formatTimestamp(guild.created)));

  return row;

}

GuildsPage.prototype.loadGuild = async function(name) {

  /*
   * GuildsPage.loadGuild
   * Loads and renders a single guild and its roster by name
   */

  document.title = `${name} - Forby`;

  let { status, json } = await this.fetchJson(`/guilds/${encodeURIComponent(name)}`);

  if(status === 404) {
    return this.renderMissing(name);
  }

  if(status !== 200 || json === null) {
    return this.renderError("This guild is unavailable right now. Please try again shortly.");
  }

  this.renderGuild(json);

}

GuildsPage.prototype.renderGuild = function(guild) {

  /*
   * GuildsPage.renderGuild
   * Builds the identity and roster panels for a single guild
   */

  document.title = `${guild.name} - Forby`;

  // Now the guild is known, its proper name closes the trail begun while it loaded
  this.renderBreadcrumb([ this.realmCrumb(), this.guildsCrumb(), this.currentCrumb(guild.name) ]);

  let panels = [ this.buildIdentityPanel(guild) ];

  // The guildhall is only shown when the guild leases one
  if(guild.guildhall) {
    panels.push(this.buildGuildhallPanel(guild.guildhall));
  }

  panels.push(this.buildMembersPanel(guild.members));

  this.viewElement.replaceChildren(...panels);

}

GuildsPage.prototype.buildGuildhallPanel = function(guildhall) {

  /*
   * GuildsPage.buildGuildhallPanel
   * Builds the panel naming the guildhall the guild leases
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h2", null, "Guildhall"));
  panel.appendChild(header);

  let body = this.element("div", "panel-body");
  body.appendChild(this.element("p", "info-value", guildhall));
  panel.appendChild(body);

  return panel;

}

GuildsPage.prototype.buildIdentityPanel = function(guild) {

  /*
   * GuildsPage.buildIdentityPanel
   * Builds the panel that names the guild and summarizes it in a muted line of facts
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h1", "directory-title", guild.name));
  header.appendChild(this.element("p", "realms-summary", this.describeGuild(guild)));
  panel.appendChild(header);

  return panel;

}

GuildsPage.prototype.describeGuild = function(guild) {

  /*
   * GuildsPage.describeGuild
   * Returns the muted line of size, guildmaster, and founding date shown under the guild name
   */

  let parts = [ `${this.formatNumber(guild.memberCount)} ${this.pluralize(guild.memberCount, "member", "members")}` ];

  if(guild.guildmaster !== null && guild.guildmaster !== undefined) {
    parts.push(`Led by ${guild.guildmaster}`);
  }

  // The guildhall is only mentioned when the guild leases one
  if(guild.guildhall) {
    parts.push(`Based at ${guild.guildhall}`);
  }

  parts.push(`Founded ${this.formatTimestamp(guild.created)}`);

  return parts.join(" · ");

}

GuildsPage.prototype.buildMembersPanel = function(members) {

  /*
   * GuildsPage.buildMembersPanel
   * Builds the panel of the guild roster, ordered by rank as the API returns it
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h2", null, "Members"));
  panel.appendChild(header);

  let wrap = this.element("div", "table-wrap");

  let table = this.element("table", "player-table");

  let head = this.element("thead");
  head.appendChild(this.buildHeadRow([ "Name", "Rank", "Nickname", "Joined" ]));
  table.appendChild(head);

  let body = this.element("tbody");

  for(let member of members) {
    body.appendChild(this.buildMemberRow(member));
  }

  table.appendChild(body);
  wrap.appendChild(table);
  panel.appendChild(wrap);

  return panel;

}

GuildsPage.prototype.buildMemberRow = function(member) {

  /*
   * GuildsPage.buildMemberRow
   * Builds one roster row, linking the member name through to its character page
   */

  let row = this.element("tr");

  row.appendChild(this.characterCell(member.name));
  row.appendChild(this.element("td", null, this.textOrDash(member.rank)));
  row.appendChild(this.element("td", null, this.textOrDash(member.nickname)));
  row.appendChild(this.element("td", null, this.formatTimestamp(member.joined)));

  return row;

}

GuildsPage.prototype.guildLink = function(name) {

  /*
   * GuildsPage.guildLink
   * Builds a link that opens one guild on this realm
   */

  let link = this.element("a", "table-link", name);
  link.href = `/guilds/?realm=${this.realmId}&name=${encodeURIComponent(name)}`;

  return link;

}

GuildsPage.prototype.characterCell = function(name) {

  /*
   * GuildsPage.characterCell
   * Builds a table cell linking a character name to its page, or a dash when it is unknown
   */

  let cell = this.element("td");

  // A member whose identifier no longer names a character (e.g. deleted) has no page to link
  if(name === null || name === undefined) {
    cell.textContent = "—";
    return cell;
  }

  let link = this.element("a", "table-link", name);
  link.href = `/character/?realm=${this.realmId}&name=${encodeURIComponent(name)}`;
  cell.appendChild(link);

  return cell;

}

GuildsPage.prototype.buildHeadRow = function(labels) {

  /*
   * GuildsPage.buildHeadRow
   * Builds a table header row from the column labels
   */

  let row = this.element("tr");

  for(let label of labels) {
    let cell = this.element("th", null, label);
    row.appendChild(cell);
  }

  return row;

}

GuildsPage.prototype.listHeading = function() {

  /*
   * GuildsPage.listHeading
   * The heading of the guild list, naming the realm when it is known
   */

  if(this.realmName !== null) {
    return `Guilds of ${this.realmName}`;
  }

  return "Guilds";

}

GuildsPage.prototype.textOrDash = function(value) {

  /*
   * GuildsPage.textOrDash
   * Returns the text, or a dash when it is absent
   */

  if(value === null || value === undefined || value === "") {
    return "—";
  }

  return value;

}

GuildsPage.prototype.formatNumber = function(value) {

  /*
   * GuildsPage.formatNumber
   * Returns a number with the thousands separators of the visitor's locale
   */

  return value.toLocaleString();

}

GuildsPage.prototype.pluralize = function(count, singular, plural) {

  /*
   * GuildsPage.pluralize
   * Returns the singular word for a count of one, and the plural otherwise
   */

  if(count === 1) {
    return singular;
  }

  return plural;

}

GuildsPage.prototype.formatTimestamp = function(milliseconds) {

  /*
   * GuildsPage.formatTimestamp
   * Renders an epoch timestamp as a local date, or a word when it is unknown
   */

  if(typeof milliseconds !== "number" || milliseconds <= 0) {
    return "Unknown";
  }

  return new Date(milliseconds).toLocaleDateString();

}

GuildsPage.prototype.buildNotice = function(message) {

  /*
   * GuildsPage.buildNotice
   * Builds the body that holds a single line of explanatory text
   */

  let body = this.element("div", "notice-body");
  body.appendChild(this.element("p", null, message));

  return body;

}

GuildsPage.prototype.renderMissing = function(name) {

  /*
   * GuildsPage.renderMissing
   * Shown when no guild with the requested name exists
   */

  document.title = "Guild - Forby";

  // The requested name still closes the trail, so the notice reads as the page it was sought on
  this.renderBreadcrumb([ this.realmCrumb(), this.guildsCrumb(), this.currentCrumb(name) ]);

  this.renderNotice(`No guild named ${name} exists on this realm.`);

}

GuildsPage.prototype.renderError = function(message) {

  /*
   * GuildsPage.renderError
   * Shows a single line notice that the data could not be loaded
   */

  this.renderNotice(message);

}

GuildsPage.prototype.renderNotice = function(message) {

  /*
   * GuildsPage.renderNotice
   * Replaces the view with a single panel holding an explanatory line
   */

  let panel = this.element("section", "panel");
  panel.appendChild(this.buildNotice(message));

  this.viewElement.replaceChildren(panel);

}

GuildsPage.prototype.renderBreadcrumb = function(crumbs) {

  /*
   * GuildsPage.renderBreadcrumb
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

GuildsPage.prototype.currentCrumb = function(text) {

  /*
   * GuildsPage.currentCrumb
   * The final breadcrumb entry, naming the page currently shown; it links nowhere, being where we are
   */

  return { "text": text, "href": null };

}

GuildsPage.prototype.realmCrumb = function() {

  /*
   * GuildsPage.realmCrumb
   * The breadcrumb entry for the realm the guilds belong to
   */

  return { "text": this.realmLabel(), "href": this.realmLink() };

}

GuildsPage.prototype.guildsCrumb = function() {

  /*
   * GuildsPage.guildsCrumb
   * The breadcrumb entry for the realm's guild listing, which a single guild trails back to
   */

  return { "text": "Guilds", "href": this.guildsLink() };

}

GuildsPage.prototype.realmLink = function() {

  /*
   * GuildsPage.realmLink
   * The URL of the realm this page belongs to, or the home page when no realm is set
   */

  if(this.realmId === null) {
    return "/";
  }

  return `/realm/?id=${this.realmId}`;

}

GuildsPage.prototype.realmLabel = function() {

  /*
   * GuildsPage.realmLabel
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

GuildsPage.prototype.guildsLink = function() {

  /*
   * GuildsPage.guildsLink
   * The URL of the realm's guild listing, which a single guild returns to
   */

  return `/guilds/?realm=${this.realmId}`;

}

GuildsPage.prototype.element = function(tag, className, text) {

  /*
   * GuildsPage.element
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

new GuildsPage();
