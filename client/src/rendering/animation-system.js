import { Animation } from "./animation.js";
import { DistanceAnimation } from "./animation-distance.js";

const AnimationSystem = function() {

  /*
   * Class AnimationSystem
   * The sytem for managing animations
   */

}

AnimationSystem.prototype.addDistanceAnimation = function(packet) {
  
  /*
   * AnimationSystem.addDistanceAnimation
   * Adds a distance animation
   */
  
  let animationId = gameClient.dataObjects.getDistanceAnimationId(packet.type);
  
  if(animationId === null) {
    return;
  }

  let tile = gameClient.world.getTileFromWorldPosition(this.getDistancePosition(packet));

  if(tile === null) {
    return;
  }

  // Attach to the tile
  return tile.addAnimation(new DistanceAnimation(animationId, packet.from, packet.to));

} 

AnimationSystem.prototype.getDistancePosition = function({ from, to }) {

  /*
   * AnimationSystem.getDistancePosition
   * Returns the distance position to attach the animation on so it renders on top
   */

  // Precedent of y over x
  if(from.y > to.y) {
    return from;
  } else if(from.y < to.y) {
    return to;
  } else if(from.x > to.x) {
    return from;
  } else {
    return to;
  }

}

AnimationSystem.prototype.addPositionAnimation = function(packet) {
  
  /*
   * AnimationSystem.addPositionAnimation
   * Adds an animation on the given tile position
   */
  
  let animationId = gameClient.dataObjects.getAnimationId(packet.type);

  if(animationId === null) {
    return;
  }

  let tile = gameClient.world.getTileFromWorldPosition(packet.position);

  if(tile === null) {
    return;
  }

  // Animations are added to tiles
  return tile.addAnimation(new Animation(animationId));

}

export { AnimationSystem };
