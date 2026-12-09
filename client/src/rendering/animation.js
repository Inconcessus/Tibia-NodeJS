import { Thing } from "../entities/thing.js";
import { FrameGroup } from "./frame-group.js";
import { Position } from "../core/position.js";

const Animation = function(id) {

  /*
   * Class Animation
   * Wrapper for all effects & distance animations in the game client.
   */

  // Inherits from thing and has a data object reference
  Thing.call(this, id);

  // Cumulative array of durations in miliseconds
  this.durations = this.generateDurations();
  this.created = performance.now();

}

Animation.prototype = Object.create(Thing.prototype);
Animation.prototype.constructor = Animation;

Animation.prototype.getPattern = function() {

  /*
   * Animation.getPattern
   * Implements the required getPattern API for drawing (this returns a null position for animations)
   */

  return Position.prototype.NULL;

}

Animation.prototype.getCreated = function() {

  /*
   * Animation.getCreated
   * Returns the timestamp the animation was created
   */

  return this.created;

}

Animation.prototype.getFrame = function() {

  /*
   * Animation.getFrame
   * Returns the current frame of the animation
   */

  // Calculate the time between when the animation was created and now
  let delta = this.getAnimationAge();

  // Compare it to the cumulative duration of all the frames
  for(let i = 0; i < this.getDurations().length; i++) {
    if(this.durations[i] >= delta) {
      return i;
    }
  }

  // Animation was expired: stay on last frame until it is removed
  return this.durations.length - 1;

}

Animation.prototype.getDurations = function() {

  /*
   * Animation.getDurations
   * Returns the array of durations of the animation
   */

  return this.durations;

}

Animation.prototype.getTotalDuration = function() {

  /*
   * Animation.getTotalDuration
   * Returns the total duration of the animation (because the durations are cumulative it is the final entry)
   */

  return this.durations.last();

}

Animation.prototype.isExpired = function() {

  /*
   * Animation.isExpired
   * Returns true when the animation has expired and can be removed 
   */

  // When all frames have been shown
  return this.getAnimationAge() >= this.getTotalDuration();

}

Animation.prototype.getAnimationAge = function() {

  /*
   * Animation.getAnimationAge
   * Returns the "delta" of the animation that indicates how long it has existed on screen
   */

  return gameClient.gameLoop.getInternalTime() - this.getCreated();

}

Animation.prototype.generateDurations = function() {

  /*
   * Animation.generateDurations
   * Generates the cumulative duration for all of the frames
   */

  const DEFAULT_FRAME_LENGTH_MS = 100;

  // Get the number of frames from the group
  let { animationLength } = this.getFrameGroup(FrameGroup.prototype.NONE);

  // Create an array with durations from the default frame length: cumulative
  let durations = new Array();
  for(let i = 1; i <= animationLength; i++) {
    durations.push(i * DEFAULT_FRAME_LENGTH_MS);
  }

  return durations;

}

export { Animation };
