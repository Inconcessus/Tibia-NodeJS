import CONFIG from "#config" with { "type": "json" };
import { WorldTimePacket } from "../network/protocol.js";
import { EventEmitter } from "../core/event-emitter.js";

const TIME = {
  SECOND: 1000,
  MINUTE: 60 * 1000,
  HOUR: 60 * 60 * 1000,
  DAILY: 24 * 60 * 60 * 1000,
  WEEKLY: 7 * 24 * 60 * 60 * 1000,
  MONTHLY: 30 * 24 * 60 * 60 * 1000,
  YEARLY: 360 * 24 * 60 * 60 * 1000
};

const WorldClock = function() {

  /*
   * Class WorldClock
   * Container for the time keeper of the world (every minute = 1s)
   */

  // Emitter for minute ticks
  EventEmitter.call(this);

  this.previousMinuteCount = 0;

  // How far this server's day is shifted from the shared UTC baseline (see getTime)
  this.phaseOffset = this.convertStringToTime(CONFIG.WORLD.CLOCK.PHASE);

}

// Set the prototype and constructor
WorldClock.prototype = Object.create(EventEmitter.prototype);
WorldClock.prototype.constructor = WorldClock;

WorldClock.prototype.isMorning = function() {

  /*
   * WorldClock.isMorning
   * Returns true if the worldtime is in the morning
   */

  return this.between("06:00", "12:00");

}

WorldClock.prototype.isAfternoon = function() {

  /*
   * WorldClock.isAfternoon
   * Returns true if the worldtime is in the afternoon
   */

  return this.between("12:00", "18:00");

}

WorldClock.prototype.isEvening = function() {

  /*
   * WorldClock.isEvening
   * Returns true if the worldtime is at the evening
   */

  return this.between("18:00", "24:00");

}

WorldClock.prototype.isNight = function() {

  /*
   * WorldClock.isNight
   * Returns true if the worldtime is at night
   */

  return this.between("00:00", "06:00");

}

WorldClock.prototype.getTime = function() {

  /*
   * WorldClock.getTime
   * The world time as a position within the game day, anchored to the real UTC clock (scaled by SPEED and shifted by the phase)
   */

  let elapsed = CONFIG.WORLD.CLOCK.SPEED * Date.now() + this.phaseOffset;

  // Normalise into a single game day, keeping a negative phase offset positive
  return Math.round(((elapsed % TIME.DAILY) + TIME.DAILY) % TIME.DAILY);

}

WorldClock.prototype.getTimeString = function() {

  /*
   * WorldClock.getTimeString
   * Returns the current world clock time as a string (HH:MM)
   */

  // Get time and extract hours & minutes
  let unix = this.getTime();

  let seconds = Math.floor(unix / TIME.SECOND) % 60;
  let minutes = Math.floor(unix / TIME.MINUTE) % 60;
  let hours = Math.floor(unix / TIME.HOUR) % 24;

  // Pad with leading zero
  let padHour = String(hours).padStart(2, "0");
  let padMinute = String(minutes).padStart(2, "0");

  return `${padHour}:${padMinute}`;

}

WorldClock.prototype.before = function(time) {

  /*
   * WorldClock.before
   * Returns whether the current time is before
   */

  return this.getTime() <= this.convertStringToTime(time);

}

WorldClock.prototype.after = function(time) {

  /*
   * WorldClock.after
   * Returns whether the current time is after
   */

  return this.getTime() >= this.convertStringToTime(time);

}

WorldClock.prototype.at = function(time) {

  /*
   * WorldClock.at
   * Returns true if the world clock is equal to the passed HH:MM
   */

  return this.getTimeString() === time;

}

WorldClock.prototype.between = function(start, end) {

  /*
   * WorldClock.between
   * Returns whether the current time is between the start & end
   */

  if(start === end) {
    return this.at(start);
  }

  let st = this.convertStringToTime(start);
  let se = this.convertStringToTime(end);

  // Swap them if needed.. for example from 23:00 to 03:00
  if(st > se) {
    return this.after(start) || this.before(end);
  } else {
    return this.after(start) && this.before(end);
  }

}

WorldClock.prototype.tick = function() {

  /*
   * WorldClock.tick
   * This function is ran every tick and makes an emit call if a new game minute begins 
   */

  // Minutes in the world
  let minute = Math.floor(this.getTime() / TIME.MINUTE) % 60;

  // Check if we need to fire the callback once per minute
  if(minute === this.previousMinuteCount) {
    return;
  }

  // Store the new second count
  this.previousMinuteCount = minute;

  // Emit the callback
  this.emit("tick", this.getTimeString());

  // Always broadcast time
  gameServer.world.broadcastPacket(new WorldTimePacket(this.getTime()));

}

WorldClock.prototype.convertStringToTime = function(time) {

  /*
   * WorldClock.convertStringToTime
   * Converts an HH:MM time of day, or a signed +HH:MM/-HH:MM phase offset, into milliseconds
   */

  let sign = 1;

  if(time.startsWith("-")) {
    sign = -1;
  }

  let [ hours, minutes ] = time.replace(/^[+-]/, "").split(":");

  return sign * TIME.MINUTE * (Number(minutes) + 60 * Number(hours));

}

export { WorldClock, TIME };
