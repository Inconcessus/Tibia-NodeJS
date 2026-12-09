import CONFIG from "#config" with { "type": "json" };
import { BinaryHeap } from "./binary-heap.js";
import { Event } from "./event.js";

const EventQueue = function() {

  /*
   * Class EventQueue
   * Container for priority queuing class based on a binary heap
   */

  // Create the binary heap that stores all event
  this.heap = new BinaryHeap();

  // Stat
  this.handledCounter = 0;

}

EventQueue.prototype.getEventsHandled = function() {

  /*
   * EventQueue.getEventsHandled
   * Returns the number of events handled since the last call
   */

  // Reset the counter
  let handled = this.handledCounter;
  this.handledCounter = 0;

  return handled;

}

EventQueue.prototype.addEventSeconds = function(callback, seconds) {

  /*
   * EventQueue.addEventSeconds
   * Adds an event that fires a number of seconds from now
   */

  // Number of seconds
  return this.addEventMilliseconds(callback, 1000 * seconds);

}

EventQueue.prototype.addEventMilliseconds = function(callback, milliseconds) {

  /*
   * EventQueue.addEventMilliseconds
   * Adds an event a number of milliseconds from now
   */

  let frames = Math.floor(milliseconds / CONFIG.SERVER.MS_TICK_INTERVAL);

  // Number of ticks
  return this.addEvent(callback, frames);

}

EventQueue.prototype.addEvent = function(callback, frames) {

  /*
   * EventQueue.addEvent
   * Adds an event a number of { frames } from now
   */

  let future = Math.round(Math.max(frames, 1));

  // Calculate the frame to execute the callback function on
  let scheduledFrame = gameServer.gameLoop.getCurrentTick() + future;

  // Wrap in the event class
  let heapEvent = new Event(callback, scheduledFrame);

  this.heap.push(heapEvent);
  
  return heapEvent;

}

EventQueue.prototype.tick = function() {
  
  /*
   * EventQueue.tick
   * Executes all events scheduled to be run in the queue
   */
  
  // Current frame
  let currentTick = gameServer.gameLoop.getCurrentTick();

  // Execute all pending events
  while(true) {
    
    // If there are no more items in the heap we can stop
    if(this.heap.isEmpty()) {
      return;
    }
    
    // Check that the tick is beyond the current counter: then we stop executing events for this tick
    if(this.heap.hasExecutedUntil(currentTick)) {
      return;
    }
    
    // Get the event from the heap
    let nextEvent = this.heap.pop();

    // The event was cancelled
    if(nextEvent.isCancelled()) {
      continue;
    }

    this.handledCounter++;

    this.executeEvent(nextEvent);

  }

}

EventQueue.prototype.executeEvent = function(event) {

  /*
   * EventQueue.executeEvent
   * Runs a scheduled callback: one that throws must never take the game loop down with it
   */

  try {
    event.callback();
  } catch(error) {
    console.error(error);
  }

}

EventQueue.prototype.remove = function(event) {

  /*
   * EventQueue.remove
   * Actually removes an event from the event queue: this is an expensive operation
   */

  this.heap.remove(event);

}

export { EventQueue };
