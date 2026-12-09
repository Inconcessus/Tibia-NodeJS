const PacketBuffer = function() {

  /*
   * Class PacketBuffer
   * Buffer that collects packets and only flushes the buffer / concatenates the data to write a single message per frame
   */

  // Collect the buffers
  this.buffers = new Array();

  // Keep number of bytes handler
  this.bytesHandled = 0;

}

PacketBuffer.prototype.add = function(buffer) {

  /*
   * PacketBuffer.add
   * Adds a buffer to the array of buffers
   */

  this.buffers.push(buffer);

}

PacketBuffer.prototype.flush = function() {

  /*
   * PacketBuffer.flush
   * Flushes and resets the buffer
   */

  // Empty nothing to flush
  if(this.isEmpty()) {
    return null;
  }

  // Concatenate all the collected buffers to a single one
  let buffer = Buffer.concat(this.buffers);
  this.bytesHandled = this.bytesHandled + buffer.length;
  this.buffers = new Array();

  return buffer;

}

PacketBuffer.prototype.flushMessages = function() {

  /*
   * PacketBuffer.flushMessages
   * Flushes and resets the buffer but keeps the collected messages separate so each one can be parsed on its own
   */

  let buffers = this.buffers;

  // Keep the statistics like flush does
  for(let buffer of buffers) {
    this.bytesHandled = this.bytesHandled + buffer.length;
  }

  this.buffers = new Array();

  return buffers;

}

PacketBuffer.prototype.getBytesHandled = function() {

  /*
   * PacketBuffer.getBytesHandled
   * Returns the number of bytes handled and resets the value
   */

  let length = this.bytesHandled;
  this.bytesHandled = 0;
  return length;

}

PacketBuffer.prototype.isEmpty = function() {

  /*
   * PacketBuffer.isEmpty
   * Returns true if there are no messages in the buffer
   */

  return this.buffers.length === 0;

}

export { PacketBuffer };
