const EventEmitter = function() {

  /*
   * Class EventEmitter
   * Subscribes to events and wait for emit
   */

  this.events = new Map();

}

EventEmitter.prototype.emit = function(which, ...args) {

  /*
   * EventEmitter.emit
   * Emits a call to the event emitter and executes callbacks
   */

  // Not available
  if(!this.events.has(which)) {
    return;
  }

  // Execute the callback
  this.events.get(which).forEach(callback => callback.apply(null, args));

}

EventEmitter.prototype.on = function(which, callback) {

  /*
   * EventEmitter.on
   * Subscribes a callback to an event
   */

  // Create a new event of this type
  if(!this.events.has(which)) {
    this.events.set(which, new Set());
  }

  // Add the function to the set
  this.events.get(which).add(callback);

  // Make sure to return a reference to the callback
  return callback;

}

EventEmitter.prototype.off = function(which, callback) {

  /*
   * EventEmitter.off
   * Unsubscribe a callback from an event
   */

  // Not available
  if(!this.events.has(which)) {
    return;
  }

  this.events.get(which).delete(callback);

}

EventEmitter.prototype.clear = function() {

  /*
   * EventEmitter.clear
   * Clears an event emitter
   */

  this.events = new Map();

}

export { EventEmitter };
