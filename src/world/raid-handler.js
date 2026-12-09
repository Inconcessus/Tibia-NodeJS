import CONFIG from "#config" with { "type": "json" };
import { TIME } from "./world-clock.js";
import { Raid } from "./raid.js";

const RaidHandler = function(world) {

  /*
   * Class RaidHandler
   * Rolls on a fixed interval whether each configured raid should occur
   */

  this.world = world;

  // All registered raids by their identifier
  this.raids = new Map();

}

RaidHandler.prototype.addRaid = function(id, data) {

  /*
   * RaidHandler.addRaid
   * Registers a single enabled raid from its catalog entry
   */

  if(!data.enabled) {
    return;
  }

  this.raids.set(id, new Raid(id, data));

}

RaidHandler.prototype.getRaid = function(id) {

  /*
   * RaidHandler.getRaid
   * Returns the registered raid with the identifier, or null when none is registered
   */

  if(!this.raids.has(id)) {
    return null;
  }

  return this.raids.get(id);

}

RaidHandler.prototype.initialize = function() {

  /*
   * RaidHandler.initialize
   * Arms the periodic roll that drives every raid
   */

  this.scheduleCheck();

}

RaidHandler.prototype.scheduleCheck = function() {

  /*
   * RaidHandler.scheduleCheck
   * Re-arms the periodic roll
   */

  this.world.eventQueue.addEventSeconds(this.check.bind(this), CONFIG.WORLD.RAIDS.CHECK_INTERVAL_SECONDS);

}

RaidHandler.prototype.check = function() {

  /*
   * RaidHandler.check
   * Rolls every raid and fires the ones whose chance comes up, then re-arms the next roll
   */

  for(let raid of this.raids.values()) {
    if(this.shouldOccur(raid)) {
      raid.execute();
    }
  }

  this.scheduleCheck();

}

RaidHandler.prototype.shouldOccur = function(raid) {

  /*
   * RaidHandler.shouldOccur
   * Rolls the Poisson per-check chance of at least one occurrence (1 - e^(-Δt/interval)) so a raid
   * fires on average once per its interval; no state is kept, so an interval edit applies next roll
   */

  let elapsed = CONFIG.WORLD.RAIDS.CHECK_INTERVAL_SECONDS * TIME.SECOND;

  return (1 - Math.exp(-elapsed / raid.getInterval())).roll();

}

export { RaidHandler };
