import { Item } from "./item.js";

const Readable = function(id) {

  /*
   * Class Readable
   * Wrapper for items that are readable and may have text
   */

  // Inherit
  Item.call(this, id);

  // Extra readable state
  this.content = "";
  this.writtenAt = null;
  this.writtenBy = null;

  // Who is looking at the readable
  this.spectators = new Set();

}

// Inherit from event emitter
Readable.prototype = Object.create(Item.prototype);
Readable.prototype.constructor = Readable;

Readable.prototype.getMaximumLength = function() {

  /*
   * Readable.getMaximumLength
   * Returns the content length because this readable cannot be written
   */

  return this.content.length;

}

Readable.prototype.isWritable = function() {

  /*
   * Readable.isWritable
   * Returns false because readables cannot be written
   */

  return false;

}

Readable.prototype.getWrittenAt = function() {

  /*
   * Readable.getWrittenAt
   * Returns when the readable was written
   */

  return this.writtenAt;

}

Readable.prototype.getWrittenBy = function() {

  /*
   * Readable.getWrittenBy
   * Returns who the readable was written by
   */
  
  return this.writtenBy;

}

Readable.prototype.setContent = function(content) {

  /*
   * Readable.setContent
   * Sets the contents of a readable
   */

  this.content = content;

}

Readable.prototype.getContent = function() {

  /*
   * Readable.getContent
   * Returns the content of a readable
   */

  if(this.content === "") {
    return null; 
  }

  return this.content;

}

Readable.prototype.cleanup = function() {

  /*
   * Readable.cleanup
   * Called when a readable is e.g., destroyed in water
   */

  // Clean up all the spectators
  for(let spectator of this.getSpectators()) {
    spectator.readableHandler.resetFocus();
  }
 
  // Cancel any remaining scheduled events
  this.cancelScheduledEvents();

}

Readable.prototype.closeSpectators = function() {

  /*
   * Readable.closeSpectators
   * Closes all the spectators of the readable
   */

  for(let spectator of this.getSpectators()) {
    this.closeSpectator(spectator);
  }

}

Readable.prototype.closeSpectator = function(spectator) {

  /*
   * Readable.closeSpectator
   * Closes the readable for a single spectator by resetting its focus
   */

  spectator.readableHandler.resetFocus();

}

Readable.prototype.checkSpectators = function() {

  /*
   * Readable.checkSpectators
   * Checks whether the spectators of the container can still see it
   */

  // Go over all spectators and close them
  for(let spectator of this.getSpectators()) {
    if(!spectator.isBesidesThing(this)) {
      this.closeSpectator(spectator);
    }
  }

}

Readable.prototype.addSpectator = function(player) {

  /*
   * Readable.addSpectator
   * Adds a spectator for the readable
   */
    
  return this.spectators.add(player);
 
} 
  
Readable.prototype.removeSpectator = function(player) {

  /*
   * Readable.removeSpectator
   * Removes a spectator from the readable
   */

  return this.spectators.delete(player);

}
  
Readable.prototype.getSpectators = function() {
    
  /*  
   * Readable.getSpectators
   * Returns the spectators of the readable
   */

  return this.spectators;

}

Readable.prototype.handleUse = function(player) {

  /*
   * Readable.handleUse
   * Callback fired when a readable is used and the player focuses on it
   */

  player.readableHandler.setFocus(this);

}

Readable.prototype.forceWriteContent = function(content, name) {

  /*
   * Readable.forceWriteContent
   * Writes to the readable
   */

  this.setContent(content);

  // If content
  if(content.length > 0) {
    return this.setWrittenBy(name);
  } else {
    return this.setWrittenBy(null);
  }

}

Readable.prototype.setWrittenBy = function(name) {

  /*
   * Readable.setWrittenBy
   * Sets the name and date the readable was written by, or clears them when null
   */

  // Reset
  if(name === null) {
    return this.writtenAt = this.writtenBy = null;
  }

  // Extract minute and date
  let [ date, time ] = new Date().toISOString().split("T");

  this.writtenAt = `${date} at ${time.slice(0, 5)}`;
  this.writtenBy = name;

}

Readable.prototype.copyContentTo = function(thing) {

  /*
   * Readable.copyContentTo
   * Copies this readable's content and authorship onto another readable
   */

  thing.setContent(this.getContent());
  thing.writtenBy = this.getWrittenBy();
  thing.writtenAt = this.getWrittenAt();

}

Readable.prototype.toJSON = function() {

  /*
   * Readable.toJSON
   * Serializes a readable
   */

  return new Object({
    "id": this.id,
    "content": this.content,
    "writtenAt": this.writtenAt,
    "writtenBy": this.writtenBy
  });

}

export { Readable };
