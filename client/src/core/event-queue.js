import { BinaryHeap } from "./binary-heap.js";
import { HeapEvent } from "./heap-event.js";

const EventQueue = function() {

  /*
   * Class EventQueue
   * Container for priority queuing class based on a binary heap
   */

  // Create the binary heap that we use as a priority queue for all events
  this.heap = new BinaryHeap();

  this.tickInterval = null;

}

EventQueue.prototype.setTickInterval = function(interval) {
  
  /*
   * EventQueue.setTickInterval
   * Sets the tick interval in miliseconds
   */
  
  this.tickInterval = interval;

}

EventQueue.prototype.getTickInterval = function() {
  
  /*
   * EventQueue.getTickInterval
   * Returns the tick interval in miliseconds
   */
  
  return this.tickInterval;
    
}

EventQueue.prototype.reset = function() {

  /*
   * EventQueue.reset
   * Removes all events and resets the server tick interval
   */

  this.heap = new BinaryHeap();
  this.tickInterval = null;

}

EventQueue.prototype.tick = function(time) {

  /*
   * EventQueue.tick
   * Executes all events scheduled to be run in the queue until { delta }
   */

  while(this.heap.hasContent()) {

    // Peek the next frame
    if(this.heap.content.head().getScore() > time) { 
      return;
    }

    // Get the next event from the heap
    let nextEvent = this.heap.pop();

    // Execute if not cancelled
    if(!nextEvent.isCancelled()) {
      nextEvent.callback();
    }

  }

}

EventQueue.prototype.addEvent = function(frame, callback) {

  /*
   * EventQueue.addEvent
   * Add a future event { callback } in a number of server ticks { frame }
   */

  // Add the event to the heap
  return this.heap.push(new HeapEvent(frame * this.getTickInterval(), callback));

}

export { EventQueue };
