// The regions the listing is grouped under, in the order the game files list them. A city not
// named here still gets its own section, appended after these in the order it is first seen
const REGION_ORDER = [
  "Thais",
  "Carlin",
  "Kazordoon",
  "Outlaw Camp",
  "Venore",
  "Ab'Dendriel",
  "Edron",
  "Darashia",
  "Ankrahmun"
];

const HousesPage = function() {

  /*
   * Class HousesPage
   * Shows every house on a realm with its rent and who owns it, filtered by name from a search box
   */

  // The page is scoped to a realm: the world it queries is resolved from the realm identifier
  this.realmId = this.readRealmId();

  // A house identifier opens that one house in detail; without one the whole realm is listed
  this.houseId = this.readHouseId();

  this.viewElement = document.getElementById("view");
  this.breadcrumb = document.getElementById("breadcrumb");

  // Resolved once the realm is mapped to its world API
  this.apiBase = null;
  this.realmName = null;

  // The full listing, kept so the name filter can rebuild the table without a refetch
  this.houses = new Array();

  // The table and its header, rebuilt one region body at a time as the filter narrows the listing
  this.table = null;
  this.tableHead = null;
  this.summaryElement = null;

  // The regions the visitor has expanded: every region is collapsed until opened
  this.expanded = new Set();

  // The areas the visitor has collapsed: an area within an opened city starts expanded
  this.collapsedAreas = new Set();

  this.load();

}

HousesPage.prototype.readRealmId = function() {

  /*
   * HousesPage.readRealmId
   * The realm is chosen by the realm query parameter, or null when it is absent
   */

  let realm = new URLSearchParams(location.search).get("realm");

  if(realm === null) {
    return null;
  }

  return Number(realm);

}

HousesPage.prototype.readHouseId = function() {

  /*
   * HousesPage.readHouseId
   * The house is chosen by the house query parameter, or null when it is absent
   */

  let house = new URLSearchParams(location.search).get("house");

  if(house === null) {
    return null;
  }

  return Number(house);

}

HousesPage.prototype.load = async function() {

  /*
   * HousesPage.load
   * Resolves the world API for the realm, then shows one house or the whole listing
   */

  let resolved = await this.resolveApi();

  // The realm could not be mapped to a world API: the failure notice is already shown
  if(resolved === null) {
    return;
  }

  this.apiBase = resolved.base;
  this.realmName = resolved.name;

  // A single house trails back through the listing to the realm; the listing trails to the realm
  if(this.houseId !== null) {
    this.renderBreadcrumb([ this.realmCrumb(), this.housesCrumb() ]);
    return this.loadHouse(this.houseId);
  }

  this.renderBreadcrumb([ this.realmCrumb(), this.currentCrumb("Houses") ]);

  return this.loadHouses();

}

HousesPage.prototype.resolveApi = async function() {

  /*
   * HousesPage.resolveApi
   * Maps the realm to the world API that serves its houses, as the login server advertises it
   */

  // The houses always belong to a realm: the realm names which world API holds them
  if(this.realmId === null) {
    this.renderError("Open the houses from a realm.");
    return null;
  }

  let realm = await this.fetchRealm(this.realmId);

  // The login server could not be reached, or does not know this realm
  if(realm === null) {
    this.renderError("This realm is unavailable right now. Please try again shortly.");
    return null;
  }

  // The realm is known but publishes no world API to read its houses from
  if(realm.api !== true) {
    this.renderError("This realm does not publish house data.");
    return null;
  }

  return { "base": `${location.protocol}//${realm.subdomain}.${location.host}/api`, "name": realm.name };

}

HousesPage.prototype.fetchRealm = async function(id) {

  /*
   * HousesPage.fetchRealm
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

HousesPage.prototype.fetchJson = async function(path) {

  /*
   * HousesPage.fetchJson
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

HousesPage.prototype.loadHouses = async function() {

  /*
   * HousesPage.loadHouses
   * Loads and renders every house on the realm
   */

  document.title = `Houses - Forby`;

  let { status, json } = await this.fetchJson("/houses");

  if(status !== 200 || json === null || !Array.isArray(json.houses)) {
    return this.renderError("The houses are unavailable right now. Please try again shortly.");
  }

  // Ordered by name so the listing reads alphabetically before any filter is applied
  this.houses = json.houses.slice().sort((a, b) => a.name.localeCompare(b.name));

  this.renderHouses();

}

HousesPage.prototype.renderHouses = function() {

  /*
   * HousesPage.renderHouses
   * Builds the panel with the name filter and the table of houses
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h1", "directory-title", this.listHeading()));

  this.summaryElement = this.element("p", "realms-summary");
  header.appendChild(this.summaryElement);
  panel.appendChild(header);

  panel.appendChild(this.buildPurchaseNote());

  panel.appendChild(this.buildFilterBar());

  let wrap = this.element("div", "table-wrap");
  wrap.appendChild(this.buildTable());
  panel.appendChild(wrap);

  this.viewElement.replaceChildren(panel);

  // Show the whole listing until the visitor narrows it
  this.applyFilter("");

}

HousesPage.prototype.buildPurchaseNote = function() {

  /*
   * HousesPage.buildPurchaseNote
   * The line above the listing naming where a visitor buys a home
   */

  let note = this.element("p", "page-note");

  note.appendChild(document.createTextNode("Visit "));
  note.appendChild(this.element("span", "page-note-name", "Elmar"));
  note.appendChild(document.createTextNode(" in Thais to purchase a home."));

  return note;

}

HousesPage.prototype.buildFilterBar = function() {

  /*
   * HousesPage.buildFilterBar
   * Builds the search box that filters the listing by house name
   */

  let bar = this.element("div", "filter-bar");

  let input = this.element("input", "filter-input");
  input.type = "search";
  input.placeholder = "Filter by house name";
  input.addEventListener("input", this.handleFilter.bind(this));

  bar.appendChild(input);

  return bar;

}

HousesPage.prototype.buildTable = function() {

  /*
   * HousesPage.buildTable
   * Builds the table shell whose region bodies the filter fills
   */

  this.table = this.element("table", "player-table");

  this.tableHead = this.element("thead");
  this.tableHead.appendChild(this.buildHeadRow([ "House", "Rent", "Size", "Type", "Status", "Premium" ]));
  this.table.appendChild(this.tableHead);

  return this.table;

}

HousesPage.prototype.handleFilter = function(event) {

  /*
   * HousesPage.handleFilter
   * Narrows the listing to the houses whose name contains the typed text
   */

  this.applyFilter(event.currentTarget.value.trim().toLowerCase());

}

HousesPage.prototype.applyFilter = function(term) {

  /*
   * HousesPage.applyFilter
   * Rebuilds the table body from the houses that match the filter term, grouped by region
   */

  let matches = new Array();

  for(let house of this.houses) {
    if(house.name.toLowerCase().includes(term)) {
      matches.push(house);
    }
  }

  this.summaryElement.textContent = `${matches.length} ${this.pluralize(matches.length, "house", "houses")}`;

  let groups = new Array();

  // A filter forces every matching region and area open so its results are always visible
  let forceOpen = term.length > 0;

  for(let [ region, houses ] of this.groupByRegion(matches)) {

    // Without a filter each region keeps the state the visitor left it in, starting collapsed
    let expanded = forceOpen || this.expanded.has(region);

    groups.push(this.buildRegionGroup(region, houses, expanded, forceOpen));

  }

  this.table.replaceChildren(this.tableHead, ...groups);

}

HousesPage.prototype.buildRegionGroup = function(region, houses, expanded, forceOpen) {

  /*
   * HousesPage.buildRegionGroup
   * Builds one collapsible region as its own table body: a header row over its houses
   */

  let group = this.element("tbody", "region-group");
  group.dataset.region = region;

  if(!expanded) {
    group.classList.add("collapsed");
  }

  group.appendChild(this.buildRegionRow(region, houses.length, expanded));

  // Within a city each area heads its own collapsible block; a filter forces every area open
  for(let [ area, areaHouses ] of this.groupByArea(houses)) {

    let collapsed = !forceOpen && this.collapsedAreas.has(this.areaKey(region, area));

    group.appendChild(this.buildAreaRow(area, areaHouses.length, collapsed));

    for(let house of areaHouses) {

      let houseRow = this.buildHouseRow(house);

      if(collapsed) {
        houseRow.classList.add("area-collapsed");
      }

      group.appendChild(houseRow);

    }

  }

  return group;

}

HousesPage.prototype.handleToggleRegion = function(event) {

  /*
   * HousesPage.handleToggleRegion
   * Collapses or expands the clicked region, remembering the choice across filter rebuilds
   */

  let group = event.currentTarget.closest("tbody");
  let collapsed = group.classList.toggle("collapsed");

  group.querySelector(".region-caret").textContent = this.caretGlyph(collapsed);

  if(collapsed) {
    this.expanded.delete(group.dataset.region);
  } else {
    this.expanded.add(group.dataset.region);
  }

}

HousesPage.prototype.handleToggleArea = function(event) {

  /*
   * HousesPage.handleToggleArea
   * Collapses or expands the clicked area, hiding only its own houses within the city
   */

  let row = event.currentTarget;
  let collapsed = row.classList.toggle("collapsed");

  row.querySelector(".area-caret").textContent = this.caretGlyph(collapsed);

  let group = row.closest("tbody");

  // Only the houses of this area hide; the rest of the city keeps its state
  for(let houseRow of group.querySelectorAll("tr.house-row")) {
    if(houseRow.dataset.area === row.dataset.area) {
      houseRow.classList.toggle("area-collapsed", collapsed);
    }
  }

  let key = this.areaKey(group.dataset.region, row.dataset.area);

  if(collapsed) {
    this.collapsedAreas.add(key);
  } else {
    this.collapsedAreas.delete(key);
  }

}

HousesPage.prototype.areaKey = function(region, area) {

  /*
   * HousesPage.areaKey
   * A key that identifies one area within its city, so two cities may share an area name
   */

  return `${region}\u0000${area}`;

}

HousesPage.prototype.caretGlyph = function(collapsed) {

  /*
   * HousesPage.caretGlyph
   * The caret marking a collapsible group: pointing right when collapsed, down when open
   */

  if(collapsed) {
    return "▸";
  }

  return "▾";

}

HousesPage.prototype.groupByRegion = function(houses) {

  /*
   * HousesPage.groupByRegion
   * Buckets the houses by their city, ordered by REGION_ORDER then by first appearance
   */

  let regions = new Map();

  for(let house of houses) {
    if(!regions.has(house.city)) {
      regions.set(house.city, new Array());
    }
    regions.get(house.city).push(house);
  }

  // Present the known regions in their canonical order, keeping any unlisted city after them
  let ordered = new Map();

  for(let region of REGION_ORDER) {
    if(regions.has(region)) {
      ordered.set(region, regions.get(region));
    }
  }

  for(let [ region, bucket ] of regions) {
    if(!ordered.has(region)) {
      ordered.set(region, bucket);
    }
  }

  return ordered;

}

HousesPage.prototype.groupByArea = function(houses) {

  /*
   * HousesPage.groupByArea
   * Buckets a city's houses by their area, ordered alphabetically by area name. The houses arrive
   * in name order, so each area's block stays alphabetical
   */

  let areas = new Map();

  for(let house of houses) {
    if(!areas.has(house.area)) {
      areas.set(house.area, new Array());
    }
    areas.get(house.area).push(house);
  }

  return new Map([ ...areas ].sort((a, b) => a[0].localeCompare(b[0])));

}

HousesPage.prototype.buildRegionRow = function(region, count, expanded) {

  /*
   * HousesPage.buildRegionRow
   * Builds the clickable header row that collapses or expands a region's block of houses
   */

  let row = this.element("tr", "region-row");

  let cell = this.element("th");
  cell.colSpan = 6;

  // The caret shows the state and flips as the region is toggled
  let caret = this.element("span", "region-caret", this.caretGlyph(!expanded));
  cell.appendChild(caret);
  cell.appendChild(document.createTextNode(`${region} (${count})`));

  row.appendChild(cell);
  row.addEventListener("click", this.handleToggleRegion.bind(this));

  return row;

}

HousesPage.prototype.buildAreaRow = function(area, count, collapsed) {

  /*
   * HousesPage.buildAreaRow
   * Builds the clickable subheader that collapses or expands one area's houses within a city
   */

  let row = this.element("tr", "area-row");
  row.dataset.area = area;

  if(collapsed) {
    row.classList.add("collapsed");
  }

  let cell = this.element("th");
  cell.colSpan = 6;

  // The caret shows the state and flips as the area is toggled
  let caret = this.element("span", "area-caret", this.caretGlyph(collapsed));
  cell.appendChild(caret);
  cell.appendChild(document.createTextNode(`${area} (${count})`));

  row.appendChild(cell);
  row.addEventListener("click", this.handleToggleArea.bind(this));

  return row;

}

HousesPage.prototype.buildHouseRow = function(house) {

  /*
   * HousesPage.buildHouseRow
   * Builds one house row and its public attributes
   */

  let row = this.element("tr", "house-row");
  row.dataset.area = house.area;

  row.appendChild(this.nameCell(house));
  row.appendChild(this.element("td", null, `${this.formatNumber(house.rent)}`));
  row.appendChild(this.element("td", null, `${this.formatNumber(house.size)}`));
  row.appendChild(this.element("td", null, this.houseType(house)));
  row.appendChild(this.statusCell(house));
  row.appendChild(this.element("td", null, this.yesNo(house.premium)));

  return row;

}

HousesPage.prototype.statusCell = function(house) {

  /*
   * HousesPage.statusCell
   * Builds the status cell: the owner linked to their character, or an available marker
   */

  let cell = this.element("td");

  cell.appendChild(this.statusValue(house));

  return cell;

}

HousesPage.prototype.statusValue = function(house) {

  /*
   * HousesPage.statusValue
   * The ownership marker a house shows: an available tag, a plain owned tag when the owner names
   * no character, or the owner linked to their character page
   */

  // An unowned house can be rented: it is marked available rather than named
  if(!house.owned) {
    return this.element("span", "status-available", "Available");
  }

  // An owned house whose owner no longer names a character still reads as taken
  if(house.owner === null || house.owner === undefined) {
    return this.element("span", "status-owned", "Owned");
  }

  return this.ownerLink(house);

}

HousesPage.prototype.ownerLink = function(house) {

  /*
   * HousesPage.ownerLink
   * Links a house's owner to their page: a guildhall names the leasing guild, so it links to the
   * guild; an ordinary house names its tenant and links to their character
   */

  let link = this.element("a", "table-link", house.owner);

  if(house.guildhall) {
    link.href = `/guilds/?realm=${this.realmId}&name=${encodeURIComponent(house.owner)}`;
    return link;
  }

  link.href = `/character/?realm=${this.realmId}&name=${encodeURIComponent(house.owner)}`;

  return link;

}

HousesPage.prototype.nameCell = function(house) {

  /*
   * HousesPage.nameCell
   * Builds the name cell, linked to the house's own detail page
   */

  let cell = this.element("td");

  let link = this.element("a", "table-link", house.name);
  link.href = `/houses/?realm=${this.realmId}&house=${house.id}`;
  cell.appendChild(link);

  return cell;

}

HousesPage.prototype.houseType = function(house) {

  /*
   * HousesPage.houseType
   * Returns the kind of house: a guildhall, a shop, or an ordinary house
   */

  if(house.guildhall) {
    return "Guildhall";
  }

  if(house.shop) {
    return "Shop";
  }

  return "House";

}

HousesPage.prototype.loadHouse = async function(id) {

  /*
   * HousesPage.loadHouse
   * Loads and renders a single house by its catalog identifier
   */

  document.title = "House - Forby";

  let { status, json } = await this.fetchJson(`/houses/${id}`);

  if(status === 404) {
    return this.renderMissing();
  }

  if(status !== 200 || json === null) {
    return this.renderError("This house is unavailable right now. Please try again shortly.");
  }

  this.renderHouse(json);

}

HousesPage.prototype.renderHouse = function(house) {

  /*
   * HousesPage.renderHouse
   * Builds the detail and status panels for a single house
   */

  document.title = `${house.name} - Forby`;

  // The house was opened by its identifier, so only now is its name known to close the trail
  this.renderBreadcrumb([ this.realmCrumb(), this.housesCrumb(), this.currentCrumb(house.name) ]);

  this.viewElement.replaceChildren(
    this.buildHouseDetailPanel(house),
    this.buildHouseStatusPanel(house)
  );

}

HousesPage.prototype.buildHouseDetailPanel = function(house) {

  /*
   * HousesPage.buildHouseDetailPanel
   * Builds the panel that names the house and lists its static facts
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h1", "directory-title", house.name));
  header.appendChild(this.element("p", "detail-meta", this.describeHouse(house)));

  // The catalog blurb describes the house; not every house need carry one
  if(house.description) {
    header.appendChild(this.element("p", "house-description", house.description));
  }

  panel.appendChild(header);

  // The preview sits beside the facts, wrapping below them on a narrow screen
  let identity = this.element("div", "house-identity");
  identity.appendChild(this.buildHousePreview(house));
  identity.appendChild(this.buildStatList(this.houseFacts(house)));
  panel.appendChild(identity);

  return panel;

}

HousesPage.prototype.buildHousePreview = function(house) {

  /*
   * HousesPage.buildHousePreview
   * Builds the preview image of a house, named by its identifier under the shared png folder
   */

  let frame = this.element("div", "house-preview");

  let image = this.element("img", "house-preview-image");
  image.alt = house.name;
  image.src = `/png/houses/${house.id}.png`;

  // Not every house has a rendered preview: one that fails to load leaves nothing behind
  image.addEventListener("error", this.handlePreviewError.bind(this));

  frame.appendChild(image);

  return frame;

}

HousesPage.prototype.handlePreviewError = function(event) {

  /*
   * HousesPage.handlePreviewError
   * Removes the preview frame of a house that has no image for its identifier
   */

  event.currentTarget.closest(".house-preview").remove();

}

HousesPage.prototype.describeHouse = function(house) {

  /*
   * HousesPage.describeHouse
   * The muted line under the name: the city and the area the house sits in
   */

  return `${house.city} · ${house.area}`;

}

HousesPage.prototype.houseFacts = function(house) {

  /*
   * HousesPage.houseFacts
   * The static facts of a house as label and value pairs
   */

  let facts = new Array();

  facts.push([ "Type", this.houseType(house) ]);
  facts.push([ "Size", `${this.formatNumber(house.size)} sqm` ]);
  facts.push([ "Beds", this.formatNumber(house.beds) ]);

  // The wiki-sourced room and floor counts are only known for some houses
  if(typeof house.rooms === "number") {
    facts.push([ "Rooms", this.formatNumber(house.rooms) ]);
  }

  if(typeof house.floors === "number") {
    facts.push([ "Floors", this.formatNumber(house.floors) ]);
  }

  facts.push([ "Rent", `${this.formatNumber(house.rent)} gold` ]);
  facts.push([ "Premium", this.yesNo(house.premium) ]);

  return facts;

}

HousesPage.prototype.buildHouseStatusPanel = function(house) {

  /*
   * HousesPage.buildHouseStatusPanel
   * Builds the panel that shows whether the house is available or who currently leases it
   */

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h2", null, "Status"));
  panel.appendChild(header);

  let body = this.element("div", "panel-body");

  // An available house has no lease to describe: its marker stands alone under the heading
  if(!house.owned) {
    let line = this.element("p", "info-value");
    line.appendChild(this.statusValue(house));
    body.appendChild(line);
    panel.appendChild(body);
    return panel;
  }

  // An owned house names its tenant and the span of the current lease
  let stats = new Array();

  stats.push([ "Owner", this.statusValue(house) ]);
  stats.push([ "Rented since", this.formatDate(house.rentedSince) ]);
  stats.push([ "Rented until", this.formatDate(house.paidUntil) ]);

  body.appendChild(this.buildStatList(stats));
  panel.appendChild(body);

  return panel;

}

HousesPage.prototype.buildStatList = function(stats) {

  /*
   * HousesPage.buildStatList
   * Builds a compact list of label and value lines
   */

  let list = this.element("div", "stat-list");

  for(let [ label, value ] of stats) {
    list.appendChild(this.buildStatLine(label, value));
  }

  return list;

}

HousesPage.prototype.buildStatLine = function(label, value) {

  /*
   * HousesPage.buildStatLine
   * Builds one statistic line: its label and a value that is plain text or a ready-made node
   */

  let line = this.element("div", "stat-line");
  line.appendChild(this.element("span", "stat-label", label));

  let cell = this.element("span", "stat-value");

  // A value is either text, such as the rent, or a node already built, such as the owner link
  if(typeof value === "string") {
    cell.textContent = value;
  } else {
    cell.appendChild(value);
  }

  line.appendChild(cell);

  return line;

}

HousesPage.prototype.formatDate = function(milliseconds) {

  /*
   * HousesPage.formatDate
   * Renders an epoch timestamp as a local date, or a word when the house carries none
   */

  if(typeof milliseconds !== "number" || milliseconds <= 0) {
    return "Unknown";
  }

  return new Date(milliseconds).toLocaleDateString();

}

HousesPage.prototype.renderMissing = function() {

  /*
   * HousesPage.renderMissing
   * Shown when no house with the requested identifier exists on the realm
   */

  document.title = "House - Forby";

  this.renderError("No house with this identifier exists on this realm.");

}

HousesPage.prototype.buildHeadRow = function(labels) {

  /*
   * HousesPage.buildHeadRow
   * Builds a table header row from the column labels
   */

  let row = this.element("tr");

  for(let label of labels) {
    row.appendChild(this.element("th", null, label));
  }

  return row;

}

HousesPage.prototype.listHeading = function() {

  /*
   * HousesPage.listHeading
   * The heading of the house list, naming the realm when it is known
   */

  if(this.realmName !== null) {
    return `Houses of ${this.realmName}`;
  }

  return "Houses";

}

HousesPage.prototype.yesNo = function(value) {

  /*
   * HousesPage.yesNo
   * Returns a readable yes or no for a boolean attribute
   */

  if(value) {
    return "Yes";
  }

  return "No";

}

HousesPage.prototype.formatNumber = function(value) {

  /*
   * HousesPage.formatNumber
   * Returns a number with the thousands separators of the visitor's locale
   */

  return value.toLocaleString();

}

HousesPage.prototype.pluralize = function(count, singular, plural) {

  /*
   * HousesPage.pluralize
   * Returns the singular word for a count of one, and the plural otherwise
   */

  if(count === 1) {
    return singular;
  }

  return plural;

}

HousesPage.prototype.renderError = function(message) {

  /*
   * HousesPage.renderError
   * Shows a single line notice that the data could not be loaded
   */

  let panel = this.element("section", "panel");
  let body = this.element("div", "notice-body");
  body.appendChild(this.element("p", null, message));
  panel.appendChild(body);

  this.viewElement.replaceChildren(panel);

}

HousesPage.prototype.renderBreadcrumb = function(crumbs) {

  /*
   * HousesPage.renderBreadcrumb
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

HousesPage.prototype.currentCrumb = function(text) {

  /*
   * HousesPage.currentCrumb
   * The final breadcrumb entry, naming the page currently shown; it links nowhere, being where we are
   */

  return { "text": text, "href": null };

}

HousesPage.prototype.realmCrumb = function() {

  /*
   * HousesPage.realmCrumb
   * The breadcrumb entry for the realm the houses belong to
   */

  return { "text": this.realmLabel(), "href": this.realmLink() };

}

HousesPage.prototype.housesCrumb = function() {

  /*
   * HousesPage.housesCrumb
   * The breadcrumb entry for the realm's house listing, which a single house trails back to
   */

  return { "text": "Houses", "href": this.housesLink() };

}

HousesPage.prototype.realmLink = function() {

  /*
   * HousesPage.realmLink
   * The URL of the realm this page belongs to, or the home page when no realm is set
   */

  if(this.realmId === null) {
    return "/";
  }

  return `/realm/?id=${this.realmId}`;

}

HousesPage.prototype.realmLabel = function() {

  /*
   * HousesPage.realmLabel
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

HousesPage.prototype.housesLink = function() {

  /*
   * HousesPage.housesLink
   * The URL of the realm's house listing, which a single house returns to
   */

  return `/houses/?realm=${this.realmId}`;

}

HousesPage.prototype.element = function(tag, className, text) {

  /*
   * HousesPage.element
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

new HousesPage();
