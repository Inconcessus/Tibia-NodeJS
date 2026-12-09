// The realms panel refreshes on this interval so the counts stay live without a reload
const REFRESH_INTERVAL_MS = 30000;

const HomePage = function() {

  /*
   * Class HomePage
   * Fills the realms panel from the login server public API and keeps it live
   */

  this.realmsElement = document.getElementById("realms");
  this.summaryElement = document.getElementById("realms-summary");
  this.newsElement = document.getElementById("news");

  // A refresh that fails after the first successful render keeps the last view
  this.loaded = false;

  this.refresh();
  this.loadNews();

  window.setInterval(this.refresh.bind(this), REFRESH_INTERVAL_MS);

}

HomePage.prototype.loadNews = async function() {

  /*
   * HomePage.loadNews
   * Fills the news panel from the static feed, or notes when it cannot be read
   */

  let entries = await this.fetchNews();

  if(entries === null) {
    this.newsElement.replaceChildren(this.createNewsNotice("News is unavailable right now."));
    return;
  }

  this.renderNews(entries);

}

HomePage.prototype.fetchNews = async function() {

  /*
   * HomePage.fetchNews
   * Returns the parsed news entries, or null on any transport or shape error
   */

  let response;

  try {
    response = await fetch("/news.json", { "method": "GET" });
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

  if(!Array.isArray(json.news)) {
    return null;
  }

  return json.news;

}

HomePage.prototype.renderNews = function(entries) {

  /*
   * HomePage.renderNews
   * Rebuilds the news panel from the feed, in the order given, and notes when it is empty
   */

  if(entries.length === 0) {
    this.newsElement.replaceChildren(this.createNewsNotice("There is no news yet. Check back soon."));
    return;
  }

  let nodes = new Array();

  // The latest entry starts open so its detail is visible without a click; the rest collapse
  for(let i = 0; i < entries.length; i++) {
    if(entries[i].show) {
      nodes.push(this.createNewsEntry(entries[i], i === 0));
    }
  }

  this.newsElement.replaceChildren(...nodes);

}

HomePage.prototype.createNewsEntry = function(entry, open) {

  /*
   * HomePage.createNewsEntry
   * Builds one collapsible news item: a summary of its tag, headline, and date, over the body copy
   */

  let details = document.createElement("details");
  details.className = "news-entry";
  details.open = open;

  let summary = document.createElement("summary");
  summary.className = "news-summary";

  let tag = document.createElement("span");
  tag.className = "news-tag";
  tag.textContent = entry.tag;

  let title = document.createElement("span");
  title.className = "news-title";
  title.textContent = entry.title;

  let date = document.createElement("time");
  date.className = "news-date";
  date.dateTime = entry.date;
  date.textContent = this.formatDate(entry.date);

  summary.appendChild(tag);
  summary.appendChild(title);
  summary.appendChild(date);

  let body = document.createElement("p");
  body.className = "news-body";
  body.textContent = entry.body;

  details.appendChild(summary);
  details.appendChild(body);

  return details;

}

HomePage.prototype.formatDate = function(date) {

  /*
   * HomePage.formatDate
   * Renders an ISO date as a short readable day, read in UTC so it matches the feed
   */

  let parsed = new Date(date);

  return parsed.toLocaleDateString("en-US", { "year": "numeric", "month": "short", "day": "numeric", "timeZone": "UTC" });

}

HomePage.prototype.createNewsNotice = function(text) {

  /*
   * HomePage.createNewsNotice
   * A muted one line stand-in shown when there is no news, or the feed cannot be read
   */

  let notice = document.createElement("p");
  notice.className = "news-body";
  notice.textContent = text;

  return notice;

}

HomePage.prototype.getApiUrl = function() {

  /*
   * HomePage.getApiUrl
   * The public status endpoint on the same host as the site: mirrors the game client
   */

  return `${location.protocol}//login.${location.host}/api`;

}

HomePage.prototype.refresh = async function() {

  /*
   * HomePage.refresh
   * Fetches the realm status and renders it, or reports the failure
   */

  let json = await this.fetchStatus();

  if(json === null) {
    return this.renderError();
  }

  this.render(json.realms);

}

HomePage.prototype.fetchStatus = async function() {

  /*
   * HomePage.fetchStatus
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

HomePage.prototype.render = function(realms) {

  /*
   * HomePage.render
   * Rebuilds the realm cards and the online summary from the reported realms
   */

  let total = 0;

  this.realmsElement.replaceChildren();

  for(let realm of realms) {
    let count = this.getPlayerCount(realm);
    total = total + count;
    this.realmsElement.appendChild(this.createCard(realm, count));
  }

  this.renderSummary(total, realms.length);

  this.loaded = true;

}

HomePage.prototype.getPlayerCount = function(realm) {

  /*
   * HomePage.getPlayerCount
   * Returns how many players a realm reports online, and none while it is down
   */

  if(!realm.online) {
    return 0;
  }

  if(typeof realm.count === "number") {
    return realm.count;
  }

  return realm.players.length;

}

HomePage.prototype.createCard = function(realm, count) {

  /*
   * HomePage.createCard
   * Builds one realm card from the public status the login server reported
   */

  let card = document.createElement("a");
  card.className = "realm-card";
  card.href = `/realm/?id=${realm.id}`;

  let head = document.createElement("div");
  head.className = "realm-head";

  let dot = document.createElement("span");
  dot.className = "status-dot";

  if(realm.online) {
    dot.classList.add("is-online");
  }

  let name = document.createElement("h3");
  name.className = "realm-name";
  name.textContent = realm.name;

  head.appendChild(dot);
  head.appendChild(name);

  let meta = document.createElement("p");
  meta.className = "realm-meta";
  meta.textContent = `${realm.location} · ${realm.status}`;

  let stat = document.createElement("p");
  stat.className = "realm-stat";

  if(realm.online) {
    stat.textContent = `${count} ${this.pluralize(count, "player", "players")} online`;
  } else {
    stat.textContent = "Offline";
    stat.classList.add("is-offline");
  }

  card.appendChild(head);
  card.appendChild(meta);
  card.appendChild(stat);

  if(realm.online) {
    card.appendChild(this.createDetails(realm));
  }

  return card;

}

HomePage.prototype.createDetails = function(realm) {

  /*
   * HomePage.createDetails
   * Builds the muted line of live realm facts shown under an online realm's player count
   */

  let parts = new Array();

  if(typeof realm.uptime === "number") {
    parts.push(`Uptime ${this.formatUptime(realm.uptime)}`);
  }

  if(typeof realm.worldTime === "string") {
    parts.push(this.formatWorldTime(realm.worldTime));
  }

  let details = document.createElement("p");
  details.className = "realm-details";
  details.textContent = parts.join(" · ");

  return details;

}

HomePage.prototype.formatWorldTime = function(worldTime) {

  /*
   * HomePage.formatWorldTime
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

HomePage.prototype.formatUptime = function(seconds) {

  /*
   * HomePage.formatUptime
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

HomePage.prototype.renderSummary = function(total, realmCount) {

  /*
   * HomePage.renderSummary
   * Writes the one line total of who is online across the configured realms
   */

  let players = this.pluralize(total, "player", "players");
  let realms = this.pluralize(realmCount, "realm", "realms");

  this.summaryElement.textContent = `${total} ${players} online across ${realmCount} ${realms}`;

}

HomePage.prototype.renderError = function() {

  /*
   * HomePage.renderError
   * Shows the unavailable notice, but keeps the last good view on a later refresh
   */

  if(this.loaded) {
    return;
  }

  this.summaryElement.textContent = "Could not reach the login server.";

  let notice = document.createElement("div");
  notice.className = "realms-notice";
  notice.textContent = "The realm list is unavailable right now. Please try again shortly.";

  this.realmsElement.replaceChildren(notice);

}

HomePage.prototype.pluralize = function(count, singular, plural) {

  /*
   * HomePage.pluralize
   * Returns the singular word for a count of one, and the plural otherwise
   */

  if(count === 1) {
    return singular;
  }

  return plural;

}

new HomePage();
