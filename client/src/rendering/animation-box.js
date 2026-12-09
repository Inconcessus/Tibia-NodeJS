import { Animation } from "./animation.js";

const BoxAnimation = function(color) {

  /*
   * Class BoxAnimation
   * Wrapper for a box animation that is displayed on a character
   */

  // Inherits from animation with identifier 0
  Animation.call(this, 0);

  // The box animation has a color
  this.color = color;

}

BoxAnimation.prototype = Object.create(Animation.prototype);
BoxAnimation.prototype.constructor = BoxAnimation;

BoxAnimation.prototype.isLight = function() {

  /*
   * BoxAnimation.isLight
   * Implements the get light API and returns false
   */

  return false;

}

BoxAnimation.prototype.getColor = function() {

  /*
   * BoxAnimation.getColor
   * Returns the color of the box animation
   */

  return this.color;

}

BoxAnimation.prototype.generateDurations = function() {

  /*
   * BoxAnimation.generateDurations
   * Generates the duration for the box animation to display on screen in ms
   */

  // Single duration
  return [ 1000 ];

}

export { BoxAnimation };
