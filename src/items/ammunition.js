import { Weapon } from "./weapon.js";

const Ammunition = function(id) {

  /*
   * Class Ammunition
   * Wrapper for ammunition used in distance fighting
   */

  Weapon.call(this, id);

}

Ammunition.prototype = Object.create(Weapon.prototype);
Ammunition.prototype.constructor = Ammunition;

Ammunition.prototype.getHitChance = function() {

  /*
   * Ammunition.getHitChance
   * Returns the fixed accuracy component of arrows and bolts
   */

  return 0.91;

}

Ammunition.prototype.getBreakChance = function() {

  /*
   * Ammunition.getBreakChance
   * Arrows and bolts are always spent by the shot: they never drop to the ground
   */

  return 1;

}

export { Ammunition };
