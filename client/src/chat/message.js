const Message = function(message, color) {

  /*
   * Class Message
   * Container for messages that were sent to the client
   */

  // Save the message and color
  this.message = message;
  this.color = color;

  // Time the message was received
  this.time = new Date();

}

Message.prototype.format = function() {

  /*
   * Message.format
   * Implements the format API for displaying a messsage
   */

  return `${this.formatTime()}: ${this.message}`;
 
}

Message.prototype.createNode = function() {

  /*
   * Message.createNode
   * Formats the internal messages to the DOM
   */

  // Format the time the message was sent
  let span = document.createElement("span");
  span.className = "chat-message";
  span.style.color = gameClient.interface.webcolors.getColor(this.color);

  // Call to format the message string
  span.textContent = this.format();

  return span;

}

Message.prototype.formatMinute = function() {

  /*
   * Message.formatMinute
   * Formats the current timestamp minute
   */

  return (("00") + this.time.getMinutes()).slice(-2);

}

Message.prototype.formatHour = function() {

  /*
   * Message.formatHour
   * Formats the current timestamp hour
   */

  return ("0" + this.time.getHours()).slice(-2);

}

Message.prototype.formatTime = function() {

  /*
   * Message.formatTime
   * Formats the timestamp as hours and minutes
   */

  return `${this.formatHour()}:${this.formatMinute()}`;

}

export { Message };
