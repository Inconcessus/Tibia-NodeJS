import { ChannelMessagePacket } from "../network/protocol.js";

const Channel = function(id, name) {

  /*
   * Class Channel
   * Container for all channels that go to the DOM
   */

  // All channels have a name and an identifier
  this.id = id;
  this.name = name;

  // Contents contain all the messages in the channel
  this.messages = new Array();

  // Save a reference to the element
  this.createElement(name);

}

Channel.prototype.getName = function() {

  /*
   * Channel.getName
   * Returns the name of the channel
   */

  return this.name;

}

Channel.prototype.getId = function() {

  /*
   * Channel.getId
   * Returns the identifier of the channel
   */

  return this.id;

}

Channel.prototype.close = function() {

  /*
   * Channel.close
   * Closes the channel by delegating to the interface channel manager
   */

  gameClient.interface.channelManager.closeChannel(this.getId());

}

Channel.prototype.setColor = function(color) {

  /*
   * Channel.setColor
   * Sets the message header to orange to show new messages
   */

  this.element.style.color = color; 

}

Channel.prototype.isEmpty = function() {

  /*
   * Channel.isEmpty
   * Returns true if the channel has no messages and is empty
   */

  return this.messages.length === 0;

}

Channel.prototype.click = function(event) {

  /*
   * Channel.click
   * Click event when the tab handler is clicked: set this as active
   */

  // Set the active index
  gameClient.interface.channelManager.setActiveChannelElement(this.getElement());

}

Channel.prototype.clear = function() {

  /*
   * Channel.clear
   * Clear all messages in the channel
   */

  this.messages = new Array();

}

Channel.prototype.getMessages = function() {

  /*
   * Channel.getMessages
   * Returns all messages in the channel formatted as <span> nodes
   */

  return this.messages.map(message => message.createNode());

}

Channel.prototype.addMessage = function(message) {

  /*
   * Channel.addMessage
   * Adds a message to a channel 
   */

  const MAX_MESSAGE_COUNT = 100;

  // Push the message to the messages and slice to the allowed count
  this.messages.push(message);
  this.messages = this.messages.slice(-MAX_MESSAGE_COUNT);

}

Channel.prototype.getEmptyMessage = function() {

  /*
   * Channel.getEmptyMessage
   * Returns the empty message span element
   */

  return `No messages in channel ${this.getName()}`;

}

Channel.prototype.setTitle = function(name) {

  /*
   * Channel.setTitle
   * Sets the title of the channel
   */

  this.element.textContent = name.truncate(12);

}

Channel.prototype.send = function(message, loudness) {

  /*
   * Channel.send
   * Sends a message written in the channel at the given loudness (whisper/say/yell)
   */

  gameClient.send(new ChannelMessagePacket(this.getId(), message, loudness));

}

Channel.prototype.getElement = function() {

  /*
   * Channel.getElement
   * Returns the channel header element
   */

  return this.element;

}

Channel.prototype.createElement = function(name) {

  /*
   * Channel.createElement
   * Creates the DOM element for the channel
   */

  this.element = document.getElementById("channel-header-template").content.firstElementChild.cloneNode(true);
  this.element.addEventListener("click", this.click.bind(this));
  this.element.setAttribute("data-index", this.getId());

  this.setTitle(name);

}

export { Channel };
