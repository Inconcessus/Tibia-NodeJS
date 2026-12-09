const Packet = function(buffer) {

  /*
   * Class Packet
   * Parent class of a readable and writeable binary packets
   */

  this.index = 0;
  this.buffer = buffer;

}

Packet.prototype.advance = function(amount) {

  /*
   * Packet.advance
   * Advances the index of the packet
   */

  this.index = this.index + amount;

}

Packet.prototype.getLength = function() {

  /*
   * Packet.getLength
   * Returns the length of the buffer
   */

  return this.buffer.length;

}

Packet.prototype.getIndex = function() {

  /*
   * Packet.getIndex
   * Returns the current index of the buffer
   */

  return this.index;

}

Packet.prototype.getBuffer = function() {

  /*
   * Packet.getBuffer
   * Returns the buffer by truncating to the written index
   */

  if(this.index === this.buffer.length) {
    return this.buffer;
  }

  return this.buffer.subarray(0, this.index);

}

export { Packet };
