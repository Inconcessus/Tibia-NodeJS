import CONFIG from "#config" with { "type": "json" };
import { GenericLock } from "../core/generic-lock.js";
import { Properties } from "./properties.js";

const Condition = function(cid, ticks = -1, interval = -1, properties = {}) {

  /*
   * Class Condition
   * Wrapper for a condition fired in intervals (e.g., damage over time or drunkness)
   */

  // Inherits from generic lock for scheduling events
  GenericLock.call(this);

  this.cid = cid;
  this.ticks = ticks;
  this.ticksTotal = ticks;
  this.interval = interval;
  this.properties = new Properties(properties);

  // Milliseconds until the next tick fires
  this.remaining = interval;

  // The id of the creature that applied the condition
  this.sourceId = null;

}

Condition.prototype = Object.create(GenericLock.prototype);
Condition.prototype.constructor = Condition;

Condition.prototype.clone = function() {

  /*
   * Condition.clone
   * Returns a fresh, unscheduled copy with the same duration and properties
   */

  return new Condition(this.cid, this.ticksTotal, this.interval, this.properties.toJSON());

}

Condition.prototype.getRemainingFrames = function() {

  /*
   * Condition.getRemainingFrames
   * Returns the number of remaining frames for the condition
   */

  // Permanent or non-ticking conditions have no meaningful tick-based remainder
  if(this.isPermanent() || !this.hasInterval()) {
    return GenericLock.prototype.getRemainingFrames.call(this);
  }

  // Remaining full ticks (in milliseconds) converted to frames, plus the currently scheduled lock
  return Math.round((Math.max(0, this.ticks - 1) * this.interval) / CONFIG.SERVER.MS_TICK_INTERVAL) + GenericLock.prototype.getRemainingFrames.call(this);

}

Condition.prototype.getRemainingInterval = function() {

  /*
   * Condition.getRemainingInterval
   * Returns the milliseconds until the next tick should fire: the live remainder while a tick is
   * scheduled, otherwise the pending first interval (a full one, or the value restored from a save)
   */

  if(!this.isLocked()) {
    return this.remaining;
  }

  return GenericLock.prototype.getRemainingFrames.call(this) * CONFIG.SERVER.MS_TICK_INTERVAL;

}

Condition.prototype.reset = function() {

  /*
   * Condition.reset
   * Resets the condition to its initial state
   */

  this.resetTicks();
  this.resetInterval();
  
}

Condition.prototype.resetTicks = function() {

  /*
   * Condition.resetTicks
   * Resets the remaining ticks to the total number of ticks
   */

  this.ticks = this.ticksTotal;

}

Condition.prototype.setTicks = function(value) {

  /*
   * Condition.setTicks
   * Sets both the remaining and the total number of ticks to the passed value
   */

  return this.ticks = this.ticksTotal = value;
  
} 

Condition.prototype.setPermanent = function() {

  /*
   * Condition.setPermanent
   * Sets the number of ticks to -1 (permanent)
   */

  return this.setTicks(-1);

}

Condition.prototype.resetInterval = function() {

  /*
   * Condition.resetInterval
   * Resets the condition interval
   */

  let interval = this.getInterval();

  // If interval is -1 do not schedule
  if(interval === -1) {
    return;
  }

  this.lockMilliseconds(interval);

}

Condition.prototype.setSource = function(source) {

  /*
   * Condition.setSource
   * Records which creature applied the condition so its damage-over-time can be attributed
   */

  if(source === null) {
    this.sourceId = null;
    return;
  }

  this.sourceId = source.getId();

}

Condition.prototype.getSource = function() {

  /*
   * Condition.getSource
   * Returns the creature that applied the condition, or null when none was recorded or it is gone
   */

  if(this.sourceId === null) {
    return null;
  }

  return gameServer.world.creatureHandler.getCreatureFromId(this.sourceId);

}

Condition.prototype.getEffect = function() {

  /*
   * Condition.getEffect
   * Returns the magic effect the condition flashes, or null when its script declares none
   */

  let emitters = gameServer.database.getCondition(this.getId());

  if(emitters === null || emitters.EFFECT === undefined) {
    return null;
  }

  return emitters.EFFECT;

}

Condition.prototype.setProperties = function(properties) {

  /*
   * Condition.setProperties
   * Adopts an existing bag of properties (from a condition being merged in, then discarded)
   */

  this.properties = properties;

}

Condition.prototype.setRemaining = function(remaining) {

  /*
   * Condition.setRemaining
   * Sets the milliseconds until the next tick fires: used to resume a partial tick from a save
   */

  this.remaining = remaining;

}

Condition.prototype.getProperties = function() {

  /*
   * Condition.getProperties
   * Returns the properties of the condition
   */

  return this.properties;

}

Condition.prototype.getProperty = function(key, fallback = null) {

  /*
   * Condition.getProperty
   * Returns a tunable property (e.g. damage per tick) or the fallback when the caster left it unset
   */

  return this.properties.get(key, fallback);

}

Condition.prototype.setProperty = function(key, value) {

  /*
   * Condition.setProperty
   * Overwrites a single tunable property, leaving the others in place
   */

  this.properties.set(key, value);

}

Condition.prototype.getTicks = function() {

  /*
   * Condition.getTicks
   * Returns the remaining duration in server ticks
   */

  return this.ticks;

}

Condition.prototype.attachEmitters = function(emitters) {

  /*
   * Condition.attachEmitters
   * Sets all callbacks of the condition
   */

  // Apply the event emitters; non-function exports (like the effect id) are metadata, not callbacks
  for(let [ on, emitter ] of Object.entries(emitters)) {
    if(typeof emitter !== "function") {
      continue;
    }
    this.on(on, emitter.bind(this));
  }

}

Condition.prototype.isExpired = function() {

  /*
   * Condition.isExpired
   * Returns true if the condition is expired
   */

  return this.getTicks() === 0;

}

Condition.prototype.extendTicks = function(ticks) {

  /*
   * Condition.extendTicks
   * Updating the ticks makes the condition longer
   */

  // Overwrite
  this.ticks = this.ticks + ticks;

}

Condition.prototype.hasInterval = function() {

  /*
   * Condition.hasInterval
   * Returns true if the condition should never tick
   */

  return this.getInterval() !== -1;

}

Condition.prototype.isPermanent = function() {

  /*
   * Condition.isPermanent
   * Return true if the condition is permanent (signalled by -1 ticks)
   */

  return this.getTicks() === -1;

}

Condition.prototype.tick = function() {

  /*
   * Condition.tick
   * Updating the interval makes the condition run longer by locking again
   */

  // Decrement
  this.ticks = Math.max(0, this.ticks - 1);

}

Condition.prototype.getInterval = function() {

  /*
   * Condition.getInterval
   * Returns the interval of the condition
   */

  return this.interval;

}

Condition.prototype.getId = function() {

  /*
   * Condition.getId
   * Returns the identifier of the condition
   */

  return this.cid;

}

Condition.prototype.toJSON = function() {

  /*
   * Condition.toJSON
   * Serializes the condition to JSON
   */

  return new Object({
    "cid": this.cid,
    "ticks": this.ticks,
    "interval": this.interval,
    "remaining": this.getRemainingInterval(),
    "properties": this.properties.toJSON()
  });

}

Condition.fromJSON = function({ cid, ticks, interval, properties, remaining }) {

  /*
   * Condition.fromJSON
   * Parses the Condition JSON object to a class and resumes a partially-elapsed tick: older saves
   * omit remaining and keep the full interval
   */

  let condition = new Condition(cid, ticks, interval, properties);

  // Older saves omit the remainder and resume with a full interval
  if(remaining === undefined) {
    remaining = interval;
  }

  condition.setRemaining(remaining);

  return condition;

}

export { Condition };
