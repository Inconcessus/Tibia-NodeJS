const STRATEGY = {
  "CLOSEST": 0,
  "LOWEST": 1,
  "DAMAGE": 2,
  "RANDOM": 3
};

const TargetStrategy = function(strategy) {

  /*
   * Class TargetStrategy
   * Implements the target strategy for the monster
   */

  // Save
  this.chance = strategy.chance;
  this.probabilities = strategy.probabilities

}

TargetStrategy.prototype.shouldRetarget = function() {

  /*
   * TargetStrategy.willRetarget
   * Returns true if this call the monster should retarget
   */

  return Math.random() >= this.chance / 100;

}

TargetStrategy.prototype.rollStrategy = function() {

  /*
   * TargetStrategy.rollStrategy
   * Rolles for one of the probabilities
   */

  let roll = Math.random() * 100;
  
  if(roll < this.probabilities[0]) {
     return STRATEGY.CLOSEST;
   } else if(roll < this.probabilities[0] + this.probabilities[1]) {
     return STRATEGY.LOWEST;
   } else if(roll < this.probabilities[0] + this.probabilities[1] + this.probabilities[2]) {
     return STRATEGY.DAMAGE;
   }

  return STRATEGY.RANDOM;

}

export { TargetStrategy, STRATEGY }
