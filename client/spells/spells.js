import { outfitRenderer } from "/outfit-renderer.js";

// The spell library is static game data served as one file: the whole catalog is read once, and the
// same page shows either the full listing or a single spell chosen by its catalog identifier
const CATALOG = "/data/740/spells.json";

// The listing groups spells by kind, in this order under these headings. A spell's kind is the type
// the catalog gives it; any kind not named here is appended after these, under its own type as a name
const TYPE_ORDER = [
  [ "Instant", "Instant Spells" ],
  [ "Rune", "Rune Spells" ],
  [ "Conjure", "Conjure Spells" ],
  [ "House", "House Spells" ]
];

// A spell that makes no item of its own is pictured by the spellbook, so every detail page shows a
// sprite beside the statistics rather than an empty column
const SPELLBOOK_ITEM = 2175;

const SpellsPage = function() {

  /*
   * Class SpellsPage
   * Shows every player spell in the game library, or one spell in detail. Spells never change between
   * realms, so the library belongs to no realm: it reads the static catalog and nothing else
   */

  // A spell identifier opens that one spell; without one the whole library is listed
  this.spellId = this.readSpellId();

  this.viewElement = document.getElementById("view");
  this.breadcrumb = document.getElementById("breadcrumb");

  // The full catalog, kept so the name filter can rebuild the table without a refetch
  this.spells = new Array();

  // The table and its header, rebuilt as the filter narrows the listing
  this.table = null;
  this.tableHead = null;
  this.summaryElement = null;

  // The type groups the visitor has collapsed: every group starts expanded until one is closed
  this.collapsed = new Set();

  this.load();

}

SpellsPage.prototype.readSpellId = function() {

  /*
   * SpellsPage.readSpellId
   * The spell is chosen by the id query parameter, or null when it is absent
   */

  let id = new URLSearchParams(location.search).get("id");

  if(id === null) {
    return null;
  }

  return Number(id);

}

SpellsPage.prototype.load = async function() {

  /*
   * SpellsPage.load
   * Reads the catalog once, then shows one spell or the whole library
   */

  let { status, json } = await this.fetchCatalog();

  if(status !== 200 || json === null || !Array.isArray(json.spells)) {
    return this.renderError("The spell library is unavailable right now. Please try again shortly.");
  }

  // Ordered by name so that each kind's spells read alphabetically once grouped by type
  this.spells = json.spells.slice().sort((a, b) => a.name.localeCompare(b.name));

  // A single spell trails back through the listing to the home page; the listing trails home
  if(this.spellId !== null) {
    this.renderBreadcrumb([ this.homeCrumb(), this.spellsCrumb() ]);
    return this.loadSpell(this.spellId);
  }

  this.renderBreadcrumb([ this.homeCrumb(), this.currentCrumb("Spells") ]);

  return this.renderList();

}

SpellsPage.prototype.fetchCatalog = async function() {

  /*
   * SpellsPage.fetchCatalog
   * Fetches and parses the spell catalog, returning the status code and the parsed body
   */

  let response;

  // A catalog that cannot be reached at all answers as status zero
  try {
    response = await fetch(CATALOG, { "method": "GET", "headers": { "Accept": "application/json" } });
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

SpellsPage.prototype.findSpell = function(id) {

  /*
   * SpellsPage.findSpell
   * Returns the spell carrying the identifier, or null when none does
   */

  for(let spell of this.spells) {
    if(spell.id === id) {
      return spell;
    }
  }

  return null;

}

SpellsPage.prototype.loadSpell = function(id) {

  /*
   * SpellsPage.loadSpell
   * Shows the spell carrying the identifier, or the missing notice when none does
   */

  let spell = this.findSpell(id);

  if(spell === null) {
    return this.renderMissing();
  }

  this.renderSpell(spell);

}

SpellsPage.prototype.renderList = function() {

  /*
   * SpellsPage.renderList
   * Builds the panel with the name filter and the table of spells
   */

  document.title = "Spells - Forby";

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h1", "directory-title", "Spells"));

  this.summaryElement = this.element("p", "realms-summary");
  header.appendChild(this.summaryElement);
  panel.appendChild(header);

  panel.appendChild(this.buildFilterBar());

  let wrap = this.element("div", "table-wrap");
  wrap.appendChild(this.buildTable());
  panel.appendChild(wrap);

  this.viewElement.replaceChildren(panel);

  // Show the whole library until the visitor narrows it
  this.applyFilter("");

}

SpellsPage.prototype.buildFilterBar = function() {

  /*
   * SpellsPage.buildFilterBar
   * Builds the search box that filters the listing by spell name or the words that cast it
   */

  let bar = this.element("div", "filter-bar");

  let input = this.element("input", "filter-input");
  input.type = "search";
  input.placeholder = "Filter by name or magic words";
  input.addEventListener("input", this.handleFilter.bind(this));

  bar.appendChild(input);

  return bar;

}

SpellsPage.prototype.buildTable = function() {

  /*
   * SpellsPage.buildTable
   * Builds the table shell whose body the filter fills
   */

  this.table = this.element("table", "player-table spell-table");

  this.tableHead = this.element("thead");
  this.tableHead.appendChild(this.buildHeadRow([ "Spell", "Words", "Magic Level", "Mana" ]));
  this.table.appendChild(this.tableHead);

  return this.table;

}

SpellsPage.prototype.handleFilter = function(event) {

  /*
   * SpellsPage.handleFilter
   * Narrows the listing to the spells whose name or magic words contain the typed text
   */

  this.applyFilter(event.currentTarget.value.trim().toLowerCase());

}

SpellsPage.prototype.applyFilter = function(term) {

  /*
   * SpellsPage.applyFilter
   * Rebuilds the table from the spells whose name or magic words match the filter term, grouped by
   * their kind. Each kind is its own collapsible block, so the visitor browses one type at a time
   */

  let matches = new Array();

  for(let spell of this.spells) {
    if(this.matches(spell, term)) {
      matches.push(spell);
    }
  }

  this.summaryElement.textContent = `${matches.length} ${this.pluralize(matches.length, "spell", "spells")}`;

  let groups = new Array();

  // A filter forces every matching group open so its results are always visible
  let forceOpen = term.length > 0;

  for(let [ type, spells ] of this.groupByType(matches)) {

    // Without a filter each group keeps the state the visitor left it in, starting expanded
    let expanded = forceOpen || !this.collapsed.has(type);

    groups.push(this.buildTypeGroup(type, spells, expanded));

  }

  this.table.replaceChildren(this.tableHead, ...groups);

}

SpellsPage.prototype.groupByType = function(spells) {

  /*
   * SpellsPage.groupByType
   * Buckets the spells by their kind, ordered by TYPE_ORDER then by first appearance for any kind the
   * order does not name. Within a kind the spells keep the name order they arrived in
   */

  let types = new Map();

  // The spells arrive sorted by name, so each bucket stays in name order as its spells are appended
  for(let spell of spells) {
    if(!types.has(spell.type)) {
      types.set(spell.type, new Array());
    }
    types.get(spell.type).push(spell);
  }

  // Present the known kinds in their canonical order, keeping any unlisted kind after them
  let ordered = new Map();

  for(let [ type ] of TYPE_ORDER) {
    if(types.has(type)) {
      ordered.set(type, types.get(type));
    }
  }

  for(let [ type, bucket ] of types) {
    if(!ordered.has(type)) {
      ordered.set(type, bucket);
    }
  }

  return ordered;

}

SpellsPage.prototype.buildTypeGroup = function(type, spells, expanded) {

  /*
   * SpellsPage.buildTypeGroup
   * Builds one kind of spell as its own collapsible table body: a header row over its spells
   */

  let group = this.element("tbody", "region-group");
  group.dataset.type = type;

  if(!expanded) {
    group.classList.add("collapsed");
  }

  group.appendChild(this.buildTypeRow(type, spells.length, expanded));

  for(let spell of spells) {
    group.appendChild(this.buildRow(spell));
  }

  return group;

}

SpellsPage.prototype.buildTypeRow = function(type, count, expanded) {

  /*
   * SpellsPage.buildTypeRow
   * Builds the clickable header row that collapses or expands a kind's block of spells
   */

  let row = this.element("tr", "region-row");

  let cell = this.element("th");
  cell.colSpan = 4;

  // The caret shows the state and flips as the group is toggled
  let caret = this.element("span", "region-caret", this.caretGlyph(!expanded));
  cell.appendChild(caret);
  cell.appendChild(document.createTextNode(`${this.typeHeading(type)} (${count})`));

  row.appendChild(cell);
  row.addEventListener("click", this.handleToggleType.bind(this));

  return row;

}

SpellsPage.prototype.handleToggleType = function(event) {

  /*
   * SpellsPage.handleToggleType
   * Collapses or expands the clicked kind, remembering the choice across filter rebuilds
   */

  let group = event.currentTarget.closest("tbody");
  let collapsed = group.classList.toggle("collapsed");

  group.querySelector(".region-caret").textContent = this.caretGlyph(collapsed);

  if(collapsed) {
    this.collapsed.add(group.dataset.type);
  } else {
    this.collapsed.delete(group.dataset.type);
  }

}

SpellsPage.prototype.typeHeading = function(type) {

  /*
   * SpellsPage.typeHeading
   * The heading a kind is shown under: its named heading, or the type itself when it has none
   */

  for(let [ known, heading ] of TYPE_ORDER) {
    if(known === type) {
      return heading;
    }
  }

  return type;

}

SpellsPage.prototype.caretGlyph = function(collapsed) {

  /*
   * SpellsPage.caretGlyph
   * The caret marking a collapsible group: pointing right when collapsed, down when open
   */

  if(collapsed) {
    return "▸";
  }

  return "▾";

}

SpellsPage.prototype.matches = function(spell, term) {

  /*
   * SpellsPage.matches
   * Returns whether a spell matches the filter, by its name or by the words that cast it
   */

  if(spell.name.toLowerCase().includes(term)) {
    return true;
  }

  return spell.words.toLowerCase().includes(term);

}

SpellsPage.prototype.buildRow = function(spell) {

  /*
   * SpellsPage.buildRow
   * Builds one spell row: the name linked to its page, its words, and its learning cost
   */

  let row = this.element("tr");

  row.appendChild(this.nameCell(spell));
  row.appendChild(this.element("td", "spell-words", spell.words));
  row.appendChild(this.element("td", null, this.magicLevelText(spell)));
  row.appendChild(this.element("td", null, this.manaText(spell)));

  return row;

}

SpellsPage.prototype.nameCell = function(spell) {

  /*
   * SpellsPage.nameCell
   * Builds the name cell, linked to the spell's own detail page
   */

  let cell = this.element("td");

  let link = this.element("a", "table-link", spell.name);
  link.href = `/spells/?id=${spell.id}`;
  cell.appendChild(link);

  return cell;

}

SpellsPage.prototype.renderSpell = function(spell) {

  /*
   * SpellsPage.renderSpell
   * Builds the identity panel for a single spell
   */

  document.title = `${spell.name} - Forby`;

  // The spell was opened by its identifier, so only now is its name known to close the trail
  this.renderBreadcrumb([ this.homeCrumb(), this.spellsCrumb(), this.currentCrumb(spell.name) ]);

  this.viewElement.replaceChildren(this.buildIdentityPanel(spell));

}

SpellsPage.prototype.buildIdentityPanel = function(spell) {

  /*
   * SpellsPage.buildIdentityPanel
   * Builds the panel that names the spell, shows the words that cast it, and lays out its statistics
   * beside a picture of the spell. A spell whose library page carried a description leads the panel
   * with that flavour text above the statistics
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h1", "directory-title", spell.name));
  header.appendChild(this.element("p", "detail-meta", this.describeSpell(spell)));
  header.appendChild(this.buildFormula(spell));

  let identity = this.element("div", "spell-identity");

  // Every spell is pictured beside its statistics: a rune or conjuration by the item it makes, and
  // every other spell by the spellbook
  identity.appendChild(this.buildIcon(this.iconItemId(spell)));

  identity.appendChild(this.buildColumn("Statistics", this.buildStats(spell)));

  panel.appendChild(header);

  // The library blurb leads the page above the statistics, when the spell has one. The house spells
  // and a few older spells have no library page, so those open straight into the statistics
  if(spell.description) {
    panel.appendChild(this.buildDescription(spell.description));
  }

  panel.appendChild(identity);

  return panel;

}

SpellsPage.prototype.buildDescription = function(description) {

  /*
   * SpellsPage.buildDescription
   * Builds the flavour text drawn from the spell's library page, one paragraph per blank-line block
   */

  let section = this.element("div", "spell-description");

  for(let paragraph of description.split("\n\n")) {
    section.appendChild(this.element("p", null, paragraph));
  }

  return section;

}

SpellsPage.prototype.describeSpell = function(spell) {

  /*
   * SpellsPage.describeSpell
   * Returns the muted headline under the name: the kind of spell and who may learn it
   */

  return `${spell.type} · ${this.vocationsText(spell)}`;

}

SpellsPage.prototype.buildFormula = function(spell) {

  /*
   * SpellsPage.buildFormula
   * Builds the pill that shows the magic words spoken to cast the spell
   */

  return this.element("p", "spell-formula", spell.words);

}

SpellsPage.prototype.buildColumn = function(title, body) {

  /*
   * SpellsPage.buildColumn
   * Wraps a titled column of the identity row
   */

  let column = this.element("div", "identity-column");
  column.appendChild(this.element("h2", "column-title", title));
  column.appendChild(body);

  return column;

}

SpellsPage.prototype.iconItemId = function(spell) {

  /*
   * SpellsPage.iconItemId
   * The item whose sprite pictures the spell: the very item a rune or conjuration makes, and the
   * spellbook for every other spell, so an instant or house spell still shows a picture of its own
   */

  if(spell.produces) {
    return spell.produces.id;
  }

  return SPELLBOOK_ITEM;

}

SpellsPage.prototype.buildIcon = function(itemId) {

  /*
   * SpellsPage.buildIcon
   * Builds the look square and fills it with the item that pictures the spell, drawn from the
   * visitor's cached client files when available
   */

  let frame = this.element("div", "outfit-frame");

  this.fillIcon(frame, itemId);

  return frame;

}

SpellsPage.prototype.fillIcon = async function(frame, itemId) {

  /*
   * SpellsPage.fillIcon
   * Renders the spell's item into its frame, removing the frame when it cannot be drawn. As on the
   * character and creature pages, the item draws only from the sprite files the client cached once a
   * game was launched, so a visitor who never played simply sees no picture rather than a broken one
   */

  // An item is drawn as a look of type zero whose details name the item to resolve
  let canvas = await outfitRenderer.render({ "id": 0, "details": itemId });

  if(canvas === null) {
    frame.remove();
    return;
  }

  canvas.className = "outfit-sprite";
  frame.appendChild(canvas);

}

SpellsPage.prototype.buildStats = function(spell) {

  /*
   * SpellsPage.buildStats
   * Builds the compact list of labelled statistics for the spell, omitting the thresholds a spell
   * without them (a house spell) never carries
   */

  let list = this.element("div", "stat-list");

  let stats = new Array();

  stats.push([ "Type", spell.type ]);
  stats.push([ "Vocations", this.vocationsText(spell) ]);

  // A player spell has no character-level requirement; the house spells set no magic level or mana
  // either, being spoken freely by any owner
  if(Object.hasOwn(spell, "magicLevel")) {
    stats.push([ "Magic level", this.formatNumber(spell.magicLevel) ]);
  }

  // A rune carries a second threshold beside the level that conjures it: the magic level needed to
  // use the rune it makes, which is usually lower than the level to conjure it
  if(Object.hasOwn(spell, "useMagicLevel")) {
    stats.push([ "Use magic level", this.formatNumber(spell.useMagicLevel) ]);
  }

  if(Object.hasOwn(spell, "mana")) {
    stats.push([ "Mana", this.manaText(spell) ]);
  }

  stats.push([ "Premium", this.yesNo(spell.premium) ]);

  if(spell.aggressive) {
    stats.push([ "Aggressive", "Yes" ]);
  }

  // A rune or conjuration names the item it makes, and a rune also the reagent it consumes
  if(spell.produces) {
    stats.push([ "Produces", this.producesText(spell.produces) ]);
  }

  if(spell.reagent) {
    stats.push([ "Reagent", this.capitalize(spell.reagent.name) ]);
  }

  for(let [ label, value ] of stats) {
    list.appendChild(this.buildStatLine(label, value));
  }

  return list;

}

SpellsPage.prototype.buildStatLine = function(label, value) {

  /*
   * SpellsPage.buildStatLine
   * Builds one statistic as a label and value on a single line
   */

  let line = this.element("div", "stat-line");
  line.appendChild(this.element("span", "stat-label", label));
  line.appendChild(this.element("span", "stat-value", value));

  return line;

}

SpellsPage.prototype.vocationsText = function(spell) {

  /*
   * SpellsPage.vocationsText
   * Names the vocations that may learn the spell, or that any vocation may when it restricts none
   */

  if(!Array.isArray(spell.vocations) || spell.vocations.length === 0) {
    return "All vocations";
  }

  return spell.vocations.join(", ");

}

SpellsPage.prototype.magicLevelText = function(spell) {

  /*
   * SpellsPage.magicLevelText
   * The magic level a spell is learnt at, or a dash when it names none (a house spell, or an instant
   * whose only threshold is a character level). A rune is learnt by its magic level alone
   */

  if(!Object.hasOwn(spell, "magicLevel")) {
    return "—";
  }

  return this.formatNumber(spell.magicLevel);

}

SpellsPage.prototype.manaText = function(spell) {

  /*
   * SpellsPage.manaText
   * The mana a spell costs: a dash when it costs none (a house spell), "Variable" when the cost
   * scales with the cast (a summon), or the fixed number otherwise
   */

  if(!Object.hasOwn(spell, "mana")) {
    return "—";
  }

  if(spell.mana === null) {
    return "Variable";
  }

  return this.formatNumber(spell.mana);

}

SpellsPage.prototype.producesText = function(produces) {

  /*
   * SpellsPage.producesText
   * Names the item a spell produces, prefixed by how many it makes when it makes more than one
   */

  let name = this.capitalize(produces.name);

  if(produces.count > 1) {
    return `${produces.count}× ${name}`;
  }

  return name;

}

SpellsPage.prototype.buildHeadRow = function(labels) {

  /*
   * SpellsPage.buildHeadRow
   * Builds a table header row from the column labels
   */

  let row = this.element("tr");

  for(let label of labels) {
    row.appendChild(this.element("th", null, label));
  }

  return row;

}

SpellsPage.prototype.renderMissing = function() {

  /*
   * SpellsPage.renderMissing
   * Shown when no spell with the requested identifier exists
   */

  document.title = "Spell - Forby";

  this.renderError("No spell with this identifier exists in the library.");

}

SpellsPage.prototype.renderError = function(message) {

  /*
   * SpellsPage.renderError
   * Shows a single line notice that the data could not be loaded
   */

  let panel = this.element("section", "panel");
  let body = this.element("div", "notice-body");
  body.appendChild(this.element("p", null, message));
  panel.appendChild(body);

  this.viewElement.replaceChildren(panel);

}

SpellsPage.prototype.renderBreadcrumb = function(crumbs) {

  /*
   * SpellsPage.renderBreadcrumb
   * Fills the breadcrumb with a back arrow and each crumb, home first: every ancestor links back,
   * and the final crumb names the page currently shown as plain text
   */

  let nodes = [ document.createTextNode("❮❮ ") ];

  for(let i = 0; i < crumbs.length; i++) {

    if(i > 0) {
      nodes.push(this.element("span", "crumb-separator", "›"));
    }

    // A crumb with no destination is where we already are, so it is shown but does not link
    if(crumbs[i].href === null) {
      nodes.push(this.element("span", "crumb crumb-current", crumbs[i].text));
    } else {
      let link = this.element("a", "crumb", crumbs[i].text);
      link.href = crumbs[i].href;
      nodes.push(link);
    }

  }

  this.breadcrumb.replaceChildren(...nodes);

}

SpellsPage.prototype.homeCrumb = function() {

  /*
   * SpellsPage.homeCrumb
   * The breadcrumb entry for the home page, which the library belongs to rather than to any realm
   */

  return { "text": "Home", "href": "/" };

}

SpellsPage.prototype.spellsCrumb = function() {

  /*
   * SpellsPage.spellsCrumb
   * The breadcrumb entry for the spell listing, which a single spell trails back to
   */

  return { "text": "Spells", "href": "/spells/" };

}

SpellsPage.prototype.currentCrumb = function(text) {

  /*
   * SpellsPage.currentCrumb
   * The final breadcrumb entry, naming the page currently shown; it links nowhere, being where we are
   */

  return { "text": text, "href": null };

}

SpellsPage.prototype.yesNo = function(value) {

  /*
   * SpellsPage.yesNo
   * Returns a readable yes or no for a boolean attribute
   */

  if(value) {
    return "Yes";
  }

  return "No";

}

SpellsPage.prototype.capitalize = function(text) {

  /*
   * SpellsPage.capitalize
   * Returns the text with its first letter uppercased, or the placeholder when it is missing
   */

  if(typeof text !== "string" || text.length === 0) {
    return "Unknown";
  }

  return text[0].toUpperCase() + text.slice(1);

}

SpellsPage.prototype.formatNumber = function(value) {

  /*
   * SpellsPage.formatNumber
   * Returns a number with the thousands separators of the visitor's locale
   */

  return value.toLocaleString();

}

SpellsPage.prototype.pluralize = function(count, singular, plural) {

  /*
   * SpellsPage.pluralize
   * Returns the singular word for a count of one, and the plural otherwise
   */

  if(count === 1) {
    return singular;
  }

  return plural;

}

SpellsPage.prototype.element = function(tag, className, text) {

  /*
   * SpellsPage.element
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

new SpellsPage();
