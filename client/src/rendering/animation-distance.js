import { Animation } from "./animation.js";
import { Position } from "../core/position.js";

const DistanceAnimation = function(id, fromPosition, toPosition) {

  /*
   * Class DistanceAnimation
   * Container for animations that go from one position to another
   */

  Animation.call(this, id);

  // Save from and to positions
  this.fromPosition = fromPosition;
  this.toPosition = toPosition;

}

DistanceAnimation.prototype = Object.create(Animation.prototype);
DistanceAnimation.prototype.constructor = DistanceAnimation;

DistanceAnimation.prototype.generateDurations = function() {

  /*
   * DistanceAnimation.generateDurations
   * Generates durations for the distance animation to exist on screen in ms
   */

  return [ 250 ];

}

DistanceAnimation.prototype.getPositionDelta = function() {

  /*
   * DistanceAnimation.getPositionDelta
   * Returns the difference vector between start and end
   */

  return this.toPosition.subtract(this.fromPosition);

}

DistanceAnimation.prototype.getFraction = function() {

  /*
   * DistanceAnimation.getFraction
   * Returns the fraction of how far the distance animation has completed
   */

  return (this.getAnimationAge() / this.getTotalDuration()).clamp(0, 1);

}

DistanceAnimation.prototype.getPosition = function() {

  /*
   * DistanceAnimation.getPosition
   * Implements the getPosition API for distance animations and return the position the animation started on
   */

  return this.fromPosition;

}

DistanceAnimation.prototype.getFractionPosition = function() {

  /*
   * DistanceAnimation.getFractionPosition
   * Returns fractional position of the distance animation
   */

  let fraction = this.getFraction();
  let { x, y } = this.getPositionDelta();

  // Linearly interpolate between to and from
  return new Position(fraction * x, fraction * y, 0);

}

DistanceAnimation.prototype.getPattern = function() {

  /*
   * DistanceAnimation.getPattern
   * Maps the distance projection from position to position
   */

  // Calculate the difference vector
  let { x, y } = this.getPositionDelta();

  // Same tile.. return the sprite null pointer (which happens to be in the middle of the pattern)
  if(x === 0 && y === 0) {
    return new Position(4, 0, 0);
  }

  // Determine the angle of the residual vector scaled between 0 and 8
  let angle = Math.floor(8 * (1.125 * Math.PI + Math.atan2(y, x)) / (2 * Math.PI));
 
  // Do the mapping to the sprite index pattern
  switch(angle % 8) {
    case 0: return new Position(3, 0, 0);
    case 1: return new Position(0, 0, 0);
    case 2: return new Position(1, 0, 0);
    case 3: return new Position(2, 0, 0);
    case 4: return new Position(5, 0, 0);
    case 5: return new Position(8, 0, 0);
    case 6: return new Position(7, 0, 0);
    case 7: return new Position(6, 0, 0);
    default: return new Position(4, 0, 0);
  }

}

export { DistanceAnimation };
