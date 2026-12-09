import { GenericLock } from "./generic-lock.js";

const ACTION = {
  "ATTACK": 0,
  "MOVE": 1,
  "TARGET": 2,
  "SPEAK": 3,
  "SHIELDING": 4
};

const Actions = function(scope) {

  /*
   * Class Actions
   * Wrapper for the actions an entity can perform, keyed by a numeric identifier and executed whenever they are available
   */

  // The entity the action handlers are bound to when executed
  this.scope = scope;

  // Registered actions: id -> handler function
  this.handlers = new Map();

  // Identifiers of the actions that are currently runnable (not locked)
  this.available = new Set();

  // Identifiers -> the GenericLock that gates its cooldown
  this.locks = new Map();

}

Actions.prototype.getAvailableActions = function() {

  /*
   * Actions.getAvailableActions
   * Returns the available actions in the handler
   */

  return this.available;

}

Actions.prototype.handleActions = function() {

  /*
   * Actions.handleActions
   * Executes every currently available action against the configured scope
   */

  for(let id of this.getAvailableActions()) {

    let cooldown = this.handlers.get(id).call(this.scope);

    if(cooldown) {
      this.lock(id, cooldown);
    }

  }

}

Actions.prototype.isAvailable = function(id) {

  /*
   * Actions.isAvailable
   * Returns true if the requested action is registered and not on cooldown
   */

  return this.available.has(id);

}

Actions.prototype.isLocked = function(id) {

  /*
   * Actions.isLocked
   * Returns true when the action has a lock that is currently ticking down (on cooldown)
   */

  let lock = this.locks.get(id);

  return lock !== undefined && lock.isLocked();

}

Actions.prototype.forceLock = function(id, until) {

  /*
   * Actions.forceLock
   * Force locks an action even if it was already locked
   */

  if(!this.handlers.has(id)) {
    return;
  }

  this.available.delete(id);
  this.locks.get(id).lock(until);

};

Actions.prototype.lock = function(id, until) {

  /*
   * Actions.lock
   * Locks an action by removing it from the available set and rescheduling it to become available after { until } frames
   */

  // Not a registered action
  if(!this.handlers.has(id)) {
    return;
  }

  // Is already on cooldown
  if(!this.available.has(id)) {
    return;
  }

  // Locking for 0 frames is equivalent to not locking: ignore the request
  if(until === 0) {
    return;
  }

  // Deleting means that it has become unavailable
  this.available.delete(id);

  // Schedule the unlock through the generic lock
  this.locks.get(id).lock(until);

}

Actions.prototype.remove = function(id) {

  /*
   * Actions.remove
   * Unregisters an action so that it is no longer executed while its cooldown keeps running
   */

  if(!this.handlers.has(id)) {
    return;
  }

  // Drop the handler and the availability but keep the lock ticking
  this.handlers.delete(id);
  this.available.delete(id);

}

Actions.prototype.add = function(id, handler) {

  /*
   * Actions.add
   * Registers an action handler under a numeric identifier
   */

  // Already exists
  if(this.handlers.has(id)) {
    return;
  }

  // Register the handler
  this.handlers.set(id, handler);

  // Create the generic lock and make the action available again when it unlocks: the lock is kept
  // when the action is removed and is reused when the action is added again
  if(!this.locks.has(id)) {
    let lock = new GenericLock();
    lock.on("unlock", this.unlock.bind(this, id));
    this.locks.set(id, lock);
  }

  // Still cooling down from before it was removed: it becomes available when the lock expires
  if(this.locks.get(id).isLocked()) {
    return;
  }

  this.available.add(id);

}

Actions.prototype.unlock = function(id) {

  /*
   * Actions.unlock
   * Callback fired when an action's cooldown expires
   */

  // Removed while locked: nothing to make available
  if(!this.handlers.has(id)) {
    return;
  }

  this.available.add(id);

}

Actions.prototype.cleanup = function() {

  /*
   * Actions.cleanup
   * Cancels any remaining scheduled cooldowns
   */

  this.locks.forEach(lock => lock.cancel());

}

export { Actions, ACTION };
