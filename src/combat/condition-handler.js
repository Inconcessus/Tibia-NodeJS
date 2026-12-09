import CONST from "#const/constants.json" with { "type": "json" };

import { Condition } from "./condition.js";
import { Properties } from "./properties.js";
import { ConditionPacket } from "../network/protocol.js";

const ConditionManager = function(creature, conditions = new Array()) {

  /*
   * Class ConditionManager
   * Container for conditions that are applied the creature
   */

  // Reference the creature
  this.creature = creature;

  // Reference for all the applied conditions
  this.conditions = new Map();

  // Add existing conditions
  for(let condition of conditions) {
    this.add(Condition.fromJSON(condition));
  }

}

ConditionManager.prototype.getRemainingFrames = function(cid) {

  /*
   * ConditionManager.getRemainingFrames
   * Returns the remaining duration of the condition
   */

  // Does not exist
  if(!this.hasCondition(cid)) {
    return 0; 
  }

  return this.conditions.get(cid).getRemainingFrames();

}

ConditionManager.prototype.getConditions = function() {

  /*
   * ConditionManager.getConditions
   * Returns an array of the conditions
   */

  return Array.from(this.conditions.values());

}

ConditionManager.prototype.getConditionProperties = function(cid) {

  /*
   * ConditionManager.getConditionProperties
   * Returns extra properties of the condition
   */

  if(!this.hasCondition(cid)) {
    return new Properties();
  }

  return this.conditions.get(cid).getProperties();

}

ConditionManager.prototype.getIds = function() {

  /*
   * ConditionManager.getIds
   * Returns identifiers of all the conditions 
   */

  return Array.from(this.conditions.keys());

}

ConditionManager.prototype.hasCondition = function(cid) {

  /*
   * ConditionManager.hasCondition
   * Returns true if the creature has a condition 
   */

  return this.conditions.has(cid);

}

ConditionManager.prototype.getCondition = function(cid) {

  /*
   * ConditionManager.getCondition
   * Returns the condition with the identifier or null when the creature does not have it
   */

  if(!this.hasCondition(cid)) {
    return null;
  }

  return this.conditions.get(cid);

}

ConditionManager.prototype.add = function(condition) {

  /*
   * ConditionManager.add
   * Adds a condition to the creature and applies the emitters that belong to it
   */

  let emitters = gameServer.database.getCondition(condition.getId());

  // Unknown conditions (e.g., stale identifiers from old saves) must not be registered: they would never tick or expire
  if(emitters === null) {
    return;
  }

  // Add to map
  this.conditions.set(condition.getId(), condition);

  condition.attachEmitters(emitters);

  // No schedule if not ticking
  if(!condition.hasInterval()) {
    return;
  }

  // Tick on unlock
  condition.on("unlock", this.tickCondition.bind(this, condition));

  // Schedule the next tick: the first one honours a partial remainder restored from a save, so a
  // persisted cooldown resumes where it left off instead of restarting the whole interval
  condition.lockMilliseconds(condition.getRemainingInterval());

}

ConditionManager.prototype.getCreature = function() {

  /*
   * ConditionManager.getCreature
   * Returns the creature the condition belongs to
   */

  return this.creature;

}

ConditionManager.prototype.extendCondition = function(existingCondition, condition) {

  /*
   * ConditionManager.extendCondition
   * Extends an existing condition with a new one
   */

  // Infinite buffs that never tick (manashield, invisibility, protection zone) ignore re-application;
  // a poison is only "permanent" until its damage pool drains, so it still processes a re-poisoning
  if(existingCondition.isPermanent() && !existingCondition.hasInterval()) {
    return;
  }

  // Overwritten with a permanent condition
  if(condition.isPermanent()) {
    existingCondition.setPermanent();
  }

  // A re-applied harmful condition re-attributes to whoever applied it last
  existingCondition.setSource(condition.getSource());

  // Callback
  return existingCondition.emit("extend", this.getCreature(), condition);

}

ConditionManager.prototype.addCondition = function(condition) {

  /*
   * ConditionManager.addCondition
   * Adds a condition to the creature
   */

  // Does not exist
  if(gameServer.database.getCondition(condition.getId()) === null) {
    return;
  }

  // Reapply the existing condition
  let existingCondition = this.getCondition(condition.getId());
  if(existingCondition !== null) {
    return this.extendCondition(existingCondition, condition);
  }

  // Internal add 
  this.add(condition);

  // Broadcast
  this.creature.informSpectators(new ConditionPacket(this));

  // Adding means calling start
  condition.emit("start", this.getCreature());

}

ConditionManager.prototype.tickCondition = function(condition) {

  /*
   * ConditionManager.tickCondition
   * Handles a single tick of a condition
   */

  condition.emit("tick", this.getCreature());

  // The tick handler may have removed the condition or cleared the manager (e.g., death): never reschedule then
  if(this.conditions.get(condition.getId()) !== condition) {
    return;
  }

  // Permanent means lock
  if(condition.isPermanent()) {
    return condition.lockMilliseconds(condition.getInterval());
  }

  condition.tick();

  // Completed
  if(condition.isExpired()) {
    return this.expireCondition(condition);
  } else {
    return condition.lockMilliseconds(condition.getInterval());
  }

}

ConditionManager.prototype.removeCondition = function(cid) {

  /*
   * ConditionManager.removeCondition
   * Removes a condition based on a given identifier
   */

  if(!this.hasCondition(cid)) {
    return;
  }

  // Cancel any scheduled event
  let condition = this.conditions.get(cid);

  // Cancel scheduled event and remove before emitting: handlers observe the same state as in the expire path
  condition.cancel();
  this.remove(cid);

  condition.emit("remove", this.getCreature());

}

ConditionManager.prototype.expireCondition = function(condition) {

  /*
   * ConditionManager.expireCondition
   * Expires a condition
   */

  this.remove(condition.getId());
  condition.emit("expire", this.getCreature());

}

ConditionManager.prototype.remove = function(cid) {

  /*
   * ConditionManager.remove
   * Internally removes a condition with identifier { cid }
   */

  this.conditions.delete(cid);
  this.creature.informSpectators(new ConditionPacket(this));

}

ConditionManager.prototype.clear = function() {

  /*
   * ConditionManager.clear
   * Clear the system and resets it
   */

  this.cleanup();
  this.conditions = new Map();

}

ConditionManager.prototype.cleanup = function() {

  /*
   * ConditionManager.cleanup
   * Cleans up any condition events in the queue
   */

  // Cancel all scheduled events
  for(let condition of this.getConditions()) {
    condition.cancel();
  }

}

ConditionManager.prototype.toJSON = function() {

  /*
   * ConditionManager.toJSON
   * Serializes the conditions for persistence; the combat lock is per-session state that a server restart resets, so it is never saved
   */

  return this.getConditions().filter(condition => condition.getId() !== CONST.CONDITION.COMBAT);

}

export { ConditionManager };
