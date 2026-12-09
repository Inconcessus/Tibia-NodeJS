import { ScreenElement } from "./screen-element.js";

// A spoken line lingers a base moment so short lines never blink out, plus reading
// time per character so a long one stays up long enough to be read, capped so it
// always clears in reasonable time
const MINIMUM_DURATION_MS = 3000;
const PER_CHARACTER_MS = 45;
const MAXIMUM_DURATION_MS = 12000;

const MessageElement = function(creatureId, name, position, message, color) {

  /*
   * Class MessageElement
   * Wrapper for all sorts of DOM elements on the game screen (e.g., text & character panels)
   */

  // Inherit from text element
  ScreenElement.call(this, "message-element-template");

  this.creatureId = creatureId;
  this.name = name;
  this.position = position.copy();
  this.message = message;
  this.color = color;
  this.start = performance.now();

  this.setMessage(message);
  this.setColor(color);

}

MessageElement.prototype = Object.create(ScreenElement.prototype);
MessageElement.prototype.constructor = MessageElement;

MessageElement.prototype.isExpired = function() {

  /*
   * MessageElement.isExpired
   * Returns whether the message has been on screen longer than its read time
   */

  return (performance.now() - this.start) > this.getDuration();

}


MessageElement.prototype.getPosition = function() {

  /*
   * MessageElement.getPosition
   * Returns the position of the text element
   */

  return this.position;

}

MessageElement.prototype.getDuration = function() {

  /*
   * MessageElement.getDuration
   * Returns how long the message stays on screen, scaled by its length so a long
   * line is not gone before it can be read
   */

  return Math.min(MAXIMUM_DURATION_MS, MINIMUM_DURATION_MS + PER_CHARACTER_MS * this.message.length);

}

MessageElement.prototype.setMessage = function() {

  /*
   * MessageElement.setMessage
   * Sets the message of the screen text element
   */

  this.element.firstElementChild.textContent = this.getFormattedMessage();

}

MessageElement.prototype.fitWidth = function() {

  /*
   * MessageElement.fitWidth
   * Shrinks the bubble to its widest wrapped line so centering and clamping use the visible text
   */

  this.element.style.width = `${Math.ceil(this.element.firstElementChild.getBoundingClientRect().width)}px`;

}

MessageElement.prototype.getFormattedMessage = function() {

  /*
   * MessageElement.getFormattedMessage
   * Returns speech with a speaker label when names are enabled for this message
   */

  if(this.name === null) {
    return this.message;
  }

  return `${this.name}:\n${this.message}`;

}

MessageElement.prototype.setColor = function() {

  /*
   * MessageElement.setColor
   * Sets the color of the screen text element
   */

  this.element.firstElementChild.style.color = gameClient.interface.webcolors.getColor(this.color);

}

MessageElement.prototype.setTextPosition = function() {

  /*
   * MessageElement.setTextPosition
   * Requests the offset of the text element and updates the text position
   */

  let position = gameClient.renderer.getStaticScreenPosition(this.getPosition())
  position.y -= 0.5;
  this.updateTextPosition(position);

}

export { MessageElement };
