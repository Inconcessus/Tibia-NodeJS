import { Animation } from "./animation.js";

const LoopedAnimation = function(id) {

  /*
   * Class LoopedAnimation
   * Wrapper for looped animations
   */

  Animation.call(this, id);

}

LoopedAnimation.prototype = Object.create(Animation.prototype);
LoopedAnimation.prototype.constructor = LoopedAnimation;

LoopedAnimation.prototype.isExpired = function() {

  /*
   * LoopedAnimation.isExpired
   * Return false since looped animations never expire
   */

  return false;

}

LoopedAnimation.prototype.getAnimationAge = function() {

  /*
   * LoopedAnimation.getAnimationAge
   * Patches the getAge API to return a globally looped variant
   */

  return gameClient.gameLoop.getInternalTime() % this.getTotalDuration();

}

export { LoopedAnimation };
