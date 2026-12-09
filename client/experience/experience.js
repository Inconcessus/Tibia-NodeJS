// The experience table is pure game arithmetic rather than catalog data: the experience a level needs
// follows one formula, so the page computes every row itself instead of reading any file. The formula
// mirrors Skills.prototype.getExperience on the server; the two must move together if it ever changes
const MAX_LEVEL = 200;

const ExperiencePage = function() {

  /*
   * Class ExperiencePage
   * Shows the experience required for every level up to the highest the table runs to. Experience
   * never changes between realms, so the table belongs to no realm: it is computed, reading nothing
   */

  this.viewElement = document.getElementById("view");
  this.breadcrumb = document.getElementById("breadcrumb");

  // Every level row, built once, so the filter only shows and hides them rather than rebuilding
  this.rows = new Array();
  this.summaryElement = null;

  this.render();

}

ExperiencePage.prototype.getExperience = function(level) {

  /*
   * ExperiencePage.getExperience
   * Returns the total experience required to reach a level. This mirrors Skills.getExperience on the
   * server, which is the authority: the website recomputes it only to draw the table without a server
   */

  return Math.round((50 / 3) * (Math.pow(level, 3) - 6 * Math.pow(level, 2) + 17 * level - 12));

}

ExperiencePage.prototype.render = function() {

  /*
   * ExperiencePage.render
   * Builds the panel with the level filter and the table of experience per level
   */

  document.title = "Experience - Forby";

  this.renderBreadcrumb([ this.homeCrumb(), this.currentCrumb("Experience") ]);

  let panel = this.element("section", "panel");

  let header = this.element("div", "panel-header");
  header.appendChild(this.element("h1", "directory-title", "Experience"));

  this.summaryElement = this.element("p", "realms-summary");
  header.appendChild(this.summaryElement);
  panel.appendChild(header);

  panel.appendChild(this.buildFilterBar());

  let wrap = this.element("div", "table-wrap");
  wrap.appendChild(this.buildTable());
  panel.appendChild(wrap);

  this.viewElement.replaceChildren(panel);

  // Show the whole table until the visitor narrows it
  this.applyFilter("");

}

ExperiencePage.prototype.buildFilterBar = function() {

  /*
   * ExperiencePage.buildFilterBar
   * Builds the search box that jumps to a level by narrowing the table to the levels it begins
   */

  let bar = this.element("div", "filter-bar");

  let input = this.element("input", "filter-input");
  input.type = "search";
  input.inputMode = "numeric";
  input.placeholder = "Jump to level";
  input.addEventListener("input", this.handleFilter.bind(this));

  bar.appendChild(input);

  return bar;

}

ExperiencePage.prototype.buildTable = function() {

  /*
   * ExperiencePage.buildTable
   * Builds the table: a row for every level, each with the total experience to reach it and the
   * experience it then takes to advance to the next level
   */

  let table = this.element("table", "player-table experience-table");

  let head = this.element("thead");
  head.appendChild(this.buildHeadRow([ "Level", "Experience", "To next level" ]));
  table.appendChild(head);

  let body = this.element("tbody");

  for(let level = 1; level <= MAX_LEVEL; level++) {

    let row = this.buildRow(level);

    this.rows.push({ "level": level, "element": row });
    body.appendChild(row);

  }

  table.appendChild(body);

  return table;

}

ExperiencePage.prototype.buildRow = function(level) {

  /*
   * ExperiencePage.buildRow
   * Builds one level row: the level, the experience to reach it, and the experience to the next level
   */

  let row = this.element("tr");

  row.appendChild(this.element("td", null, this.formatNumber(level)));
  row.appendChild(this.element("td", null, this.formatNumber(this.getExperience(level))));
  row.appendChild(this.element("td", null, this.formatNumber(this.toNextLevel(level))));

  return row;

}

ExperiencePage.prototype.toNextLevel = function(level) {

  /*
   * ExperiencePage.toNextLevel
   * The experience it takes to advance from a level to the one above it
   */

  return this.getExperience(level + 1) - this.getExperience(level);

}

ExperiencePage.prototype.buildHeadRow = function(labels) {

  /*
   * ExperiencePage.buildHeadRow
   * Builds a table header row from the column labels
   */

  let row = this.element("tr");

  for(let label of labels) {
    row.appendChild(this.element("th", null, label));
  }

  return row;

}

ExperiencePage.prototype.handleFilter = function(event) {

  /*
   * ExperiencePage.handleFilter
   * Narrows the table to the levels whose number begins with the typed digits
   */

  this.applyFilter(event.currentTarget.value.trim());

}

ExperiencePage.prototype.applyFilter = function(term) {

  /*
   * ExperiencePage.applyFilter
   * Shows the rows whose level begins with the filter term and hides the rest. Levels read as prefixes
   * rather than as words, so typing 15 finds level 15 and the hundred-and-fifties, not every 15 within
   */

  let matches = 0;

  for(let row of this.rows) {

    let hidden = !String(row.level).startsWith(term);

    row.element.hidden = hidden;

    if(!hidden) {
      matches++;
    }

  }

  this.summaryElement.textContent = `${matches} ${this.pluralize(matches, "level", "levels")}`;

}

ExperiencePage.prototype.renderBreadcrumb = function(crumbs) {

  /*
   * ExperiencePage.renderBreadcrumb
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

ExperiencePage.prototype.homeCrumb = function() {

  /*
   * ExperiencePage.homeCrumb
   * The breadcrumb entry for the home page, which the library belongs to rather than to any realm
   */

  return { "text": "Home", "href": "/" };

}

ExperiencePage.prototype.currentCrumb = function(text) {

  /*
   * ExperiencePage.currentCrumb
   * The final breadcrumb entry, naming the page currently shown; it links nowhere, being where we are
   */

  return { "text": text, "href": null };

}

ExperiencePage.prototype.formatNumber = function(value) {

  /*
   * ExperiencePage.formatNumber
   * Returns a number with the thousands separators of the visitor's locale
   */

  return value.toLocaleString();

}

ExperiencePage.prototype.pluralize = function(count, singular, plural) {

  /*
   * ExperiencePage.pluralize
   * Returns the singular word for a count of one, and the plural otherwise
   */

  if(count === 1) {
    return singular;
  }

  return plural;

}

ExperiencePage.prototype.element = function(tag, className, text) {

  /*
   * ExperiencePage.element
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

new ExperiencePage();
