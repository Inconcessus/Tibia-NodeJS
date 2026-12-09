import { ChannelPrivatePacket } from "../network/protocol.js";
import { Channel } from "./channel.js";

const PrivateChannel = function(name) {

  /*
   * Class PrivateChannel
   * Wrapper for channels from one character to another
   */

  // Inherits from channel
  Channel.call(this, name, name);

}

PrivateChannel.prototype = Object.create(Channel.prototype);
PrivateChannel.prototype.constructor = PrivateChannel;

PrivateChannel.prototype.getId = function() {

  /*
   * PrivateChannel.getId
   * Returns the id (name) of a private channel
   */

  return this.getName();

}

PrivateChannel.prototype.send = function(message) {

  /*
   * PrivateChannel.send
   * Handles writing of private chat message to server
   */

  // Add client side
  gameClient.send(new ChannelPrivatePacket(this.getName(), message));

}

PrivateChannel.prototype.createElement = function(name) {

  /*
   * PrivateChannel.createElement
   * Creates the DOM element for the channel
   */

  Channel.prototype.createElement.call(this, name);

  // Set to private
  this.element.setAttribute("data-private", true);

}

PrivateChannel.prototype.getEmptyMessage = function() {
  
  /*
   * PrivateChannel.getEmptyMessage
   * Returns the empty message span element
   */
  
  return `No messages in conversation with ${this.getName()}`;

}

export { PrivateChannel };
