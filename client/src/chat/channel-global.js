import { Channel } from "./channel.js";

const GlobalChannel = function(id, name) {

  /*
   * Class GlobalChannel
   * Wrapper for channels from one character to another
   */

  // Inherits from channel
  Channel.call(this, id, name);

}

GlobalChannel.prototype = Object.create(Channel.prototype);
GlobalChannel.prototype.constructor = GlobalChannel;

export { GlobalChannel };
