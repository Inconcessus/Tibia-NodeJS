const Clock = function() {

  /*
   * Class Clock
   * Client side time keeper: has an offset that is defined by the server.
   */

  // This is the phase offset of the clock that is provided by the server
  this.phase = 0;
  this.element = document.getElementById("clock-time");

}

Clock.prototype.setPhase = function(phase) {

  /*
   * Clock.setPhase
   * Sets the phase of the world clock. We always start counting from 0 but the server has a leading time.. hence phase
   */

  this.phase = phase;

}

Clock.prototype.getUnix = function() {

  /*
   * Clock.getUnix
   * Returns the "Unix" time of the server
   */

  // Wrap around by modular arithmetic
  return this.phase % (24 * 60 * 60 * 1000);


}

Clock.prototype.getTimeString = function() {

  /*
   * Clock.getTimeString
   * Returns the string representation of the world time
   */

  // Get the "unix time" of the server
  let unix = this.getUnix();

  // Extract from the unix time
  let minutes = Math.floor(unix / (60 * 1000)) % 60;
  let hours = Math.floor(unix / (60 * 60 * 1000)) % 24;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;

}

Clock.prototype.updateClockDOM = function() {

  /*
   * Clock.updateClockDOM
   * Renders clock information to the DOM
   */

  // Update the DOM with the current time
  this.element.textContent = this.getTimeString();

}

export { Clock };
