const Packet = function() {

  /*
   * Class Packet
   * Container for a packet (writeable or readable)
   */

  this.index = 0;

}

Packet.prototype.skip = function(amount) {

  /*
   * Packet.skip
   * Advanced the packet by a number of bytes
   */

  this.index = this.index + amount;

}

export { Packet };
