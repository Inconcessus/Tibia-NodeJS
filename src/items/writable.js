import { Readable } from "./readable.js";

const Writable = function(id) {

  /*
   * Class Writable
   * Wrapper for items that are readable and may have text
   */

  // Inherit from readable: but we can also write here
  Readable.call(this, id);

}

// Inherit from event emitter
Writable.prototype = Object.create(Readable.prototype);
Writable.prototype.constructor = Writable;

Writable.prototype.isWritable = function() {

  /*
   * Writable.isWritable
   * Yes
   */

  return true;

}

Writable.prototype.getMaximumLength = function() {

  /*
   * Writable.getMaximumLength
   * Returns who the readable was written by
   */

  // Must be specified in config
  return this.getAttribute("maxTextLen") || 0;

}

Writable.prototype.writeContent = function(content, name) {

  /*
   * Writable.writeContent
   * Writes content to the readable if possible
   */

  // Check length
  if(content.length > this.getMaximumLength()) {
    return;
  }

  this.forceWriteContent(content, name);

  let transform = this.getAttribute("writeOnceItemId");

  if(transform === null) {
    return;
  }

  return this.replace(gameServer.database.createThing(transform));

}

Writable.prototype.replace = function(thing) {

  /*
   * Writable.replace
   * Copies the content and author of the writable to another readable
   */

  // Must be a readable
  if(!(thing instanceof Readable)) {
    return;
  }

  // Overwrite the content
  this.copyContentTo(thing);

  Readable.prototype.replace.call(this, thing);

}

export { Writable };
