import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config-login" with { "type": "json" };

const RealmStatusHandler = function(realms) {

  /*
   * Class RealmStatusHandler
   * Owns what the realms report about themselves and what the public is told about them
   */

  this.realms = realms;

  // The last status each realm reported about itself, by realm identifier
  this.reports = new Map();

}

RealmStatusHandler.prototype.ingest = function(payload, response) {

  /*
   * RealmStatusHandler.ingest
   * Accepts the status a realm reports about itself and caches it for the public endpoint
   */

  if(!this.realms.has(payload.worldId)) {
    return response.json(CONST.HTTP.NOT_FOUND, { "message": "The login server does not serve this realm." });
  }

  // Update
  this.updateReport(Date.now(), payload);

  return response.json(CONST.HTTP.NO_CONTENT, null);

}

RealmStatusHandler.prototype.updateReport = function(receivedAt, payload) {

  /*
   * RealmStatusHandler.updateReport
   * Updates the report from the gameserver
   */

  this.reports.set(payload.worldId, { receivedAt, payload });

}

RealmStatusHandler.prototype.isOnline = function(id) {

  /*
   * RealmStatusHandler.isOnline
   * Returns true when a realm has reported about itself recently enough to be considered healthy
   */

  let reported = this.reports.get(id);

  // A realm that never reported is configured but has not been heard from
  if(reported === undefined) {
    return false;
  }

  // A realm that said it was going down is down from that moment: waiting for its last report to
  // go stale would keep offering it for minutes after it stopped answering
  if(reported.payload.online === false) {
    return false;
  }

  // A realm that stopped reporting is treated as down rather than as its last known state
  return (Date.now() - reported.receivedAt) <= (1E3 * CONFIG.SERVER.STATUS_STALE_SECONDS);

}

RealmStatusHandler.prototype.getRealmStatus = function(realm) {

  /*
   * RealmStatusHandler.getRealmStatus
   * Returns what is publicly known about a realm, whether or not it has reported recently
   */

  let entry = new Object({
    "id": realm.id,
    "name": realm.name,
    "location": realm.location,
    "status": realm.status,
    "recommended": realm.recommended,
    "online": false,
    "players": new Array()
  });

  // Every realm is reached at its own subdomain. The client pairs this label with its own base
  // host to build the world API and gameserver addresses, so the internal ports stay private.
  entry.subdomain = realm.subdomain;

  // A realm that also publishes a read-only world API advertises that it can be browsed. Only the
  // capability is public: nginx routes the subdomain to the port. Present even when offline.
  if(realm.api !== undefined) {
    entry.api = true;
  }

  let reported = this.reports.get(realm.id);

  // A realm that never reported is configured but has not been heard from yet
  if(reported === undefined) {
    return entry;
  }

  // When it last reported is public even when the report itself is too old to trust
  entry.reportedAt = new Date(reported.receivedAt).toISOString();

  if(!this.isOnline(realm.id)) {
    return entry;
  }

  // Update the parameters
  entry.online = true;
  entry.players = reported.payload.players;
  entry.count = reported.payload.players.length;
  entry.uptime = this.getUptime(reported);
  entry.version = reported.payload.version;
  entry.worldTime = reported.payload.worldTime;

  return entry;

}

RealmStatusHandler.prototype.getUptime = function(reported) {

  /*
   * RealmStatusHandler.getUptime
   * The realm reports its uptime as a duration once a minute: adding the time since that report
   * arrived keeps the public value counting up between reports instead of stepping once a minute
   */

  return reported.payload.uptime + Math.round((Date.now() - reported.receivedAt) / 1000);

}

RealmStatusHandler.prototype.getAPI = function(response) {

  /*
   * RealmStatusHandler.getAPI
   * Serves the public view of every configured realm and who is online in it
   */

  let realms = this.realms.getEnabled().map(realm => this.getRealmStatus(realm));

  return response.json(CONST.HTTP.OK, { realms });

}

export { RealmStatusHandler };
