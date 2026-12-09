const NotificationManager = function() {

  /*
   * Class NotificationManager
   * Manages cancel-messages to the character (e.g. cancel messages)
   */

  this.internalTimeouts = new Map();

  this.elements = new Map([
    [ "cancel", document.getElementById("cancel-message") ],
    [ "private", document.getElementById("private-message") ],
    [ "server", document.getElementById("server-message") ]
  ]);

};

NotificationManager.prototype.setMessage = function(type, message, color, duration) {

  /*
   * NotificationManager.setMessage
   * Generic handler for all message types
   */

  // Does not exist
  if(!this.elements.has(type)) {
    return;
  }

  let element = this.elements.get(type);

  // Show the element
  this.showElement(element, message, color);

  if(this.internalTimeouts.has(type)) {
    clearTimeout(this.internalTimeouts.get(type));
  }

  let timeout = setTimeout(function() {
    this.hideElement(element);
    this.internalTimeouts.delete(type);
  }.bind(this), duration);

  // Set the timeout
  this.internalTimeouts.set(type, timeout);

};

NotificationManager.prototype.getDuration = function(message) {

  /*
   * NotificationManager.getDuration
   * Heuristic for how long a message should stay on screen
   */

  const MINIMUM_DURATION_MS = 3000;
  const PER_CHARACTER_MS = 45;
  const MAXIMUM_DURATION_MS = 12000;

  // Between min, max
  return Math.min(MAXIMUM_DURATION_MS, MINIMUM_DURATION_MS + PER_CHARACTER_MS * message.length);

}

NotificationManager.prototype.showElement = function(element, message, color) {

  /*
   * NotificationManager.showElement
   * Shows an element with a color and message
   */

  element.style.display = "block";
  element.style.color = gameClient.interface.webcolors.getColor(color);
  element.textContent = message;

};

NotificationManager.prototype.hideElement = function(element) {

  /*
   * NotificationManager.hideElement
   * Hides a UI element
   */

  element.textContent = "";
  element.style.display = "none";

};

NotificationManager.prototype.setCancelMessage = function(message, color = CONST.COLOR.WHITE) {

  /*
   * NotificationManager.setCancelMessage
   * Sets a cancel message for a particular number of miliseconds
   */

  this.setMessage("cancel", message, color, this.getDuration(message));

};

NotificationManager.prototype.setPrivateMessage = function(message, color = CONST.COLOR.SKYBLUE) {

  /*
   * NotificationManager.setPrivateMessage
   * Sets a private message for a particular number of miliseconds
   */

  this.setMessage("private", message, color, this.getDuration(message));

};

NotificationManager.prototype.setServerMessage = function(message, color) {

  /*
   * NotificationManager.setServerMessage
   * Sets a server message for a particular number of miliseconds
   */

  this.setMessage("server", message, color, this.getDuration(message));

};

export { NotificationManager };
