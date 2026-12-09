import { EventEmitter as NodeEventEmitter } from "node:events";

const EventEmitter = function() {

  /*
   * Class EventEmitter
   * Subscribes to events and wait for emit
   */

}

EventEmitter.prototype.ensure = function() {

  /*
   * EventEmitter.ensure
   * Ensures that the event emitter is present
   */

  if(this.nodeEmitter === undefined) {
    this.nodeEmitter = new NodeEventEmitter();
  }

  return this.nodeEmitter;

}

EventEmitter.prototype.once = function(which, callback) {

  /*
   * EventEmitter.once
   * Subscribes to an event emitter but only executes the function once
   */

  return this.ensure().once(which, callback);

}

EventEmitter.prototype.emit = function(which, ...args) {

  /*
   * EventEmitter.emit
   * Dispatches an event
   */

  if(this.nodeEmitter === undefined) {
    return true;
  }

  return this.nodeEmitter.emit(which, ...args);

}

EventEmitter.prototype.on = function(which, callback) {

  /*
   * EventEmitter.on
   * Subscribes a callback to an event
   */

  return this.ensure().on(which, callback);

}

EventEmitter.prototype.off = function(which, callback) {

  /*
   * EventEmitter.off
   * Unsubscribe a callback from an event
   */

  if(this.nodeEmitter === undefined) {
    return;
  }

  this.nodeEmitter.off(which, callback);
  this.freeMemory();

}

EventEmitter.prototype.clear = function() {

  /*
   * EventEmitter.clear
   * Clears an event emitter
   */

  if(this.nodeEmitter === undefined) {
    return;
  }

  this.nodeEmitter.removeAllListeners();
  this.freeMemory();

}

EventEmitter.prototype.freeMemory = function() {

  /*
   * EventEmitter.freeMemory
   * Deletes the emitter when empty
   */

  if(this.nodeEmitter === undefined) {
    return;
  }

  // Can be deleted
  if(this.nodeEmitter.eventNames().length === 0) {
    delete this.nodeEmitter;
  }

}

export { EventEmitter };
