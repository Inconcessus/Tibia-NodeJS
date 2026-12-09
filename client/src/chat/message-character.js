import { Message } from "./message.js";

const CharacterMessage = function(message, type, name, color) {

  /*
   * Class CharacterMessage
   * Container for a message that belongs to a character
   */

  // Inherit from message
  Message.call(this, message, color);

  // Has a name and color
  this.name = name;
  this.type = type;

}

CharacterMessage.prototype = Object.create(Message.prototype);
CharacterMessage.prototype.constructor = CharacterMessage;

CharacterMessage.prototype.format = function() {

  /*
   * CharacterMessage.format 
   * Implements the format API to format a message in a particular way
   */

  return `${this.formatTime()} ${this.name}: ${this.message}`;
 
}

CharacterMessage.prototype.createNode = function() {

  /*
   * CharacterMessage.createNode
   * Formats the internal messages to the DOM
   */

  // Format the time the message was sent
  let span = document.createElement("span");
  span.className = "chat-message";
  span.style.color = gameClient.interface.webcolors.getColor(this.color);

  // Call to format the message string
  span.textContent = this.format();

  if(this.type === 0) {
    span.setAttribute("data-name", this.name);
  }

  return span;

}

export { CharacterMessage };
