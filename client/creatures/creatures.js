// The creature library is static game data served as one file: the whole catalog is read once, and
// the same page shows either the full listing or a single creature chosen by its catalog identifier
const CATALOG = "/data/740/creatures.json";

// The creature looks are pre-rendered to PNGs keyed by catalog id, so every visitor sees them without
// the game's proprietary sprite files. The page shows the cached image alone and renders nothing itself
const SPRITES = "/png/creatures";

// The statistics shown on a creature's detail page, in the order and under the names they are shown
const STATS = [
  [ "health", "Hitpoints" ],
  [ "experience", "Experience" ],
  [ "speed", "Speed" ],
  [ "attack", "Attack" ],
  [ "defense", "Defense" ],
  [ "armor", "Armor" ],
  [ "fistFighting", "Fist fighting" ]
];

// The buttons that reorder the listing, in the order shown. Each key is the button's identity and,
// for the numeric sorts, the creature field ordered on; the alphabetical sort leads and is the default
const SORTS = [
  [ "name", "Name" ],
  [ "experience", "Experience" ],
  [ "health", "Health" ]
];

const CreaturesPage = function() {

  /*
   * Class CreaturesPage
   * Shows every creature in the game library, or one creature in detail. Creatures never change
   * between realms, so the library belongs to no realm: it reads the static catalog and nothing else
   */

  // A creature identifier opens that one creature; without one the whole library is listed
  this.creatureId = this.readCreatureId();

  this.viewElement = document.getElementById("view");
  this.breadcrumb = document.getElementById("breadcrumb");

  // The full catalog, kept so the name filter can narrow the grid without a refetch
  this.creatures = new Array();

  // Every creature card, built once with its look rendered, so the name filter only shows and hides
  // them rather than rebuilding the grid and redrawing every sprite on each keystroke
  this.cards = new Array();
  this.summaryElement = null;

  // The grid is kept so a sort reorders its cards in place, and the sort buttons so the active one can
  // be marked. The alphabetical order leads until the visitor chooses another
  this.gridElement = null;
  this.sortButtons = new Array();
  this.sortKey = "name";

  this.load();

}

CreaturesPage.prototype.readCreatureId = function() {

  /*
   * CreaturesPage.readCreatureId
   * The creature is chosen by the id query parameter, or null when it is absent. The lowest
   * identifier is zero, so the parameter is read as absent only when it is truly missing
   */

  let id = new URLSearchParams(location.search).get("id");

  if(id === null) {
    return null;
  }

  return Number(id);

}

CreaturesPage.prototype.load = async function() {

  /*
   * CreaturesPage.load
   * Reads the catalog once, then shows one creature or the whole library
   */

  let { status, json } = await this.fetchCatalog();

  if(status !== 200 || json === null || !Array.isArray(json.creatures)) {
    return this.renderError("The creature library is unavailable right now. Please try again shortly.");
  }

  // Ordered by name so the listing reads alphabetically before any filter is applied
  this.creatures = json.creatures.slice().sort((a, b) => a.name.localeCompare(b.name));

  // A single creature trails back through the listing to the home page; the listing trails home
  if(this.creatureId !== null) {
    this.renderBreadcrumb([ this.homeCrumb(), this.creaturesCrumb() ]);
    return this.loadCreature(this.creatureId);
  }

  this.renderBreadcrumb([ this.homeCrumb(), this.currentCrumb("Creatures") ]);

  return this.renderList();

}

CreaturesPage.prototype.fetchCatalog = async function() {

  /*
   * CreaturesPage.fetchCatalog
   * Fetches and parses the creature catalog, returning the status code and the parsed body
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

CreaturesPage.prototype.findCreature = function(id) {

  /*
   * CreaturesPage.findCreature
   * Returns the creature carrying the identifier, or null when none does
   */

  for(let creature of this.creatures) {
    if(creature.id === id) {
      return creature;
    }
  }

  return null;

}

CreaturesPage.prototype.loadCreature = function(id) {

  /*
   * CreaturesPage.loadCreature
   * Shows the creature carrying the identifier, or the missing notice when none does
   */

  let creature = this.findCreature(id);

  if(creature === null) {
    return this.renderMissing();
  }

  this.renderCreature(creature);

}

CreaturesPage.prototype.renderList = function() {

  /*
   * CreaturesPage.renderList
   * Builds the panel with the name filter and the table of creatures
   */

  document.title = "Creatures - Forby";

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h1", "directory-title", "Creatures"));

  this.summaryElement = this.element("p", "realms-summary");
  header.appendChild(this.summaryElement);
  panel.appendChild(header);

  panel.appendChild(this.buildFilterBar());

  panel.appendChild(this.buildGrid());

  this.viewElement.replaceChildren(panel);

  // Show the whole library until the visitor narrows it
  this.applyFilter("");

}

CreaturesPage.prototype.buildFilterBar = function() {

  /*
   * CreaturesPage.buildFilterBar
   * Builds the search box that filters the listing by creature name
   */

  let bar = this.element("div", "filter-bar");

  let input = this.element("input", "filter-input");
  input.type = "search";
  input.placeholder = "Filter by creature name";
  input.addEventListener("input", this.handleFilter.bind(this));

  bar.appendChild(input);
  bar.appendChild(this.buildSortControl());

  return bar;

}

CreaturesPage.prototype.buildSortControl = function() {

  /*
   * CreaturesPage.buildSortControl
   * Builds the labelled row of sort buttons that sits beside the name filter
   */

  let group = this.element("div", "sort-control");
  group.appendChild(this.element("span", "sort-label", "Sort"));

  for(let [ key, label ] of SORTS) {
    group.appendChild(this.buildSortButton(key, label));
  }

  return group;

}

CreaturesPage.prototype.buildSortButton = function(key, label) {

  /*
   * CreaturesPage.buildSortButton
   * Builds one sort button, marking it active when its key is the order currently shown
   */

  let button = this.element("button", "sort-button", label);
  button.type = "button";

  if(key === this.sortKey) {
    button.classList.add("active");
  }

  button.addEventListener("click", this.selectSort.bind(this, key));
  this.sortButtons.push({ "key": key, "element": button });

  return button;

}

CreaturesPage.prototype.buildGrid = function() {

  /*
   * CreaturesPage.buildGrid
   * Builds the grid of creature cards, one per creature, each with its look drawn once. The cards are
   * kept so the filter only shows and hides them rather than redrawing every sprite as the visitor types
   */

  let grid = this.element("div", "creature-grid");

  for(let creature of this.creatures) {

    let card = this.buildCard(creature);

    this.cards.push({ "creature": creature, "element": card });
    grid.appendChild(card);

  }

  this.gridElement = grid;

  return grid;

}

CreaturesPage.prototype.buildCard = function(creature) {

  /*
   * CreaturesPage.buildCard
   * Builds one creature card: its look above its name and headline statistics, linked to its page
   */

  let card = this.element("a", "creature-card");
  card.href = `/creatures/?id=${creature.id}`;

  card.appendChild(this.buildFigure(creature));
  card.appendChild(this.element("span", "creature-card-name", creature.name));
  card.appendChild(this.element("span", "creature-card-stat", this.cardStat(creature)));

  return card;

}

CreaturesPage.prototype.cardStat = function(creature) {

  /*
   * CreaturesPage.cardStat
   * The muted line under a card's name: the hitpoints and the experience the creature yields
   */

  return `${this.formatNumber(creature.health)} HP · ${this.formatNumber(creature.experience)} exp`;

}

CreaturesPage.prototype.buildFigure = function(creature) {

  /*
   * CreaturesPage.buildFigure
   * Builds a card's look square holding the creature's cached sprite. Unlike the detail page, the
   * empty square is kept when the image is missing so the cards stay aligned
   */

  let figure = this.element("div", "creature-card-figure");

  let image = this.buildSprite(creature, "creature-sprite");
  image.addEventListener("error", () => image.remove());
  figure.appendChild(image);

  return figure;

}

CreaturesPage.prototype.buildSprite = function(creature, className) {

  /*
   * CreaturesPage.buildSprite
   * Builds the image element for a creature's pre-rendered look, keyed by its catalog identifier
   */

  let image = this.element("img", className);
  image.src = `${SPRITES}/${creature.id}.png`;
  image.alt = creature.name;

  return image;

}

CreaturesPage.prototype.handleFilter = function(event) {

  /*
   * CreaturesPage.handleFilter
   * Narrows the grid to the creatures whose name contains the typed text
   */

  this.applyFilter(event.currentTarget.value.trim().toLowerCase());

}

CreaturesPage.prototype.applyFilter = function(term) {

  /*
   * CreaturesPage.applyFilter
   * Shows the cards whose creature name matches the filter term and hides the rest
   */

  let matches = 0;

  for(let card of this.cards) {

    let hidden = !card.creature.name.toLowerCase().includes(term);

    card.element.hidden = hidden;

    if(!hidden) {
      matches++;
    }

  }

  this.summaryElement.textContent = `${matches} ${this.pluralize(matches, "creature", "creatures")}`;

}

CreaturesPage.prototype.selectSort = function(key) {

  /*
   * CreaturesPage.selectSort
   * Reorders the listing under the chosen key, leaving it as it is when that order is already shown
   */

  if(key === this.sortKey) {
    return;
  }

  this.sortKey = key;
  this.markActiveSort();
  this.applySort();

}

CreaturesPage.prototype.markActiveSort = function() {

  /*
   * CreaturesPage.markActiveSort
   * Marks the button of the order currently shown as active and clears the rest
   */

  for(let button of this.sortButtons) {
    if(button.key === this.sortKey) {
      button.element.classList.add("active");
    } else {
      button.element.classList.remove("active");
    }
  }

}

CreaturesPage.prototype.applySort = function() {

  /*
   * CreaturesPage.applySort
   * Reorders the existing cards under the current key. Moving each element with appendChild keeps the
   * filter's hidden cards hidden, so only the order changes and no sprite is redrawn
   */

  let ordered = this.cards.slice().sort((a, b) => this.compareCreatures(a.creature, b.creature));

  for(let card of ordered) {
    this.gridElement.appendChild(card.element);
  }

}

CreaturesPage.prototype.compareCreatures = function(a, b) {

  /*
   * CreaturesPage.compareCreatures
   * Orders two creatures under the current key. Name reads alphabetically; the numeric keys lead with
   * the largest value and fall back to the name, so equal creatures still read alphabetically
   */

  if(this.sortKey === "name") {
    return a.name.localeCompare(b.name);
  }

  if(a[this.sortKey] !== b[this.sortKey]) {
    return b[this.sortKey] - a[this.sortKey];
  }

  return a.name.localeCompare(b.name);

}

CreaturesPage.prototype.renderCreature = function(creature) {

  /*
   * CreaturesPage.renderCreature
   * Builds the identity panel for a single creature
   */

  document.title = `${creature.name} - Forby`;

  // The creature was opened by its identifier, so only now is its name known to close the trail
  this.renderBreadcrumb([ this.homeCrumb(), this.creaturesCrumb(), this.currentCrumb(creature.name) ]);

  this.viewElement.replaceChildren(this.buildIdentityPanel(creature));

}

CreaturesPage.prototype.buildIdentityPanel = function(creature) {

  /*
   * CreaturesPage.buildIdentityPanel
   * Builds the panel that names the creature and lays out its statistics and immunities
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h1", "directory-title", creature.name));
  header.appendChild(this.element("p", "detail-meta", this.describeCreature(creature)));

  let identity = this.element("div", "creature-identity");
  identity.appendChild(this.buildOutfit(creature));
  identity.appendChild(this.buildColumn("Statistics", this.buildStats(creature)));
  identity.appendChild(this.buildColumn("Immunities", this.buildImmunities(creature)));

  panel.appendChild(header);

  // The library blurb leads the page above the statistics, when the creature has one
  if(creature.description) {
    panel.appendChild(this.buildDescription(creature.description));
  }

  panel.appendChild(identity);

  return panel;

}

CreaturesPage.prototype.buildDescription = function(description) {

  /*
   * CreaturesPage.buildDescription
   * Builds the flavour text drawn from the creature's library page, one paragraph per blank-line block
   */

  let section = this.element("div", "creature-description");

  for(let paragraph of description.split("\n\n")) {
    section.appendChild(this.element("p", null, paragraph));
  }

  return section;

}

CreaturesPage.prototype.describeCreature = function(creature) {

  /*
   * CreaturesPage.describeCreature
   * Returns the muted headline under the name: the hitpoints and the experience it yields
   */

  return `${this.formatNumber(creature.health)} hitpoints · ${this.formatNumber(creature.experience)} experience`;

}

CreaturesPage.prototype.buildColumn = function(title, body) {

  /*
   * CreaturesPage.buildColumn
   * Wraps a titled column of the identity row (the statistics or the immunities)
   */

  let column = this.element("div", "identity-column");
  column.appendChild(this.element("h2", "column-title", title));
  column.appendChild(body);

  return column;

}

CreaturesPage.prototype.buildOutfit = function(creature) {

  /*
   * CreaturesPage.buildOutfit
   * Builds the look frame holding the creature's cached sprite, dropping the whole frame when the
   * image is missing rather than leaving an empty box on the detail page
   */

  let frame = this.element("div", "outfit-frame");

  let image = this.buildSprite(creature, "outfit-sprite");
  image.addEventListener("error", () => frame.remove());
  frame.appendChild(image);

  return frame;

}

CreaturesPage.prototype.buildStats = function(creature) {

  /*
   * CreaturesPage.buildStats
   * Builds the compact list of labelled statistics for the creature
   */

  let list = this.element("div", "stat-list");

  for(let [ key, label ] of STATS) {
    list.appendChild(this.buildStatLine(label, this.formatNumber(creature[key])));
  }

  return list;

}

CreaturesPage.prototype.buildStatLine = function(label, value) {

  /*
   * CreaturesPage.buildStatLine
   * Builds one statistic as a label and value on a single line
   */

  let line = this.element("div", "stat-line");
  line.appendChild(this.element("span", "stat-label", label));
  line.appendChild(this.element("span", "stat-value", value));

  return line;

}

CreaturesPage.prototype.buildImmunities = function(creature) {

  /*
   * CreaturesPage.buildImmunities
   * Builds the immunities column: the damage a creature shrugs off entirely and the conditions it
   * can never suffer, each as its own row of badges. A creature immune to nothing says as much
   */

  let wrap = this.element("div", "immunity-groups");

  let damage = this.badgeGroup("Damage", creature.immunities);
  let conditions = this.badgeGroup("Conditions", creature.conditionImmunities);

  if(damage !== null) {
    wrap.appendChild(damage);
  }

  if(conditions !== null) {
    wrap.appendChild(conditions);
  }

  // A creature with no immunity of either kind is vulnerable to everything
  if(damage === null && conditions === null) {
    wrap.appendChild(this.element("p", "immunity-none", "None"));
  }

  return wrap;

}

CreaturesPage.prototype.badgeGroup = function(label, names) {

  /*
   * CreaturesPage.badgeGroup
   * Builds one labelled row of immunity badges, or null when the creature has none of this kind
   */

  if(!Array.isArray(names) || names.length === 0) {
    return null;
  }

  let group = this.element("div", "immunity-group");
  group.appendChild(this.element("span", "immunity-label", label));

  let badges = this.element("div", "immunity-badges");

  for(let name of names) {
    badges.appendChild(this.element("span", "immunity-badge", name));
  }

  group.appendChild(badges);

  return group;

}

CreaturesPage.prototype.renderMissing = function() {

  /*
   * CreaturesPage.renderMissing
   * Shown when no creature with the requested identifier exists
   */

  document.title = "Creature - Forby";

  this.renderError("No creature with this identifier exists in the library.");

}

CreaturesPage.prototype.renderError = function(message) {

  /*
   * CreaturesPage.renderError
   * Shows a single line notice that the data could not be loaded
   */

  let panel = this.element("section", "panel");
  let body = this.element("div", "notice-body");
  body.appendChild(this.element("p", null, message));
  panel.appendChild(body);

  this.viewElement.replaceChildren(panel);

}

CreaturesPage.prototype.renderBreadcrumb = function(crumbs) {

  /*
   * CreaturesPage.renderBreadcrumb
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

CreaturesPage.prototype.homeCrumb = function() {

  /*
   * CreaturesPage.homeCrumb
   * The breadcrumb entry for the home page, which the library belongs to rather than to any realm
   */

  return { "text": "Home", "href": "/" };

}

CreaturesPage.prototype.creaturesCrumb = function() {

  /*
   * CreaturesPage.creaturesCrumb
   * The breadcrumb entry for the creature listing, which a single creature trails back to
   */

  return { "text": "Creatures", "href": "/creatures/" };

}

CreaturesPage.prototype.currentCrumb = function(text) {

  /*
   * CreaturesPage.currentCrumb
   * The final breadcrumb entry, naming the page currently shown; it links nowhere, being where we are
   */

  return { "text": text, "href": null };

}

CreaturesPage.prototype.formatNumber = function(value) {

  /*
   * CreaturesPage.formatNumber
   * Returns a number with the thousands separators of the visitor's locale
   */

  return value.toLocaleString();

}

CreaturesPage.prototype.pluralize = function(count, singular, plural) {

  /*
   * CreaturesPage.pluralize
   * Returns the singular word for a count of one, and the plural otherwise
   */

  if(count === 1) {
    return singular;
  }

  return plural;

}

CreaturesPage.prototype.element = function(tag, className, text) {

  /*
   * CreaturesPage.element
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

new CreaturesPage();
