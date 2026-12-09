import { Weapon } from "./weapon.js";

const Wand = function(id) {

  /*
   * Class Wand
   * Wrapper for distance weapons
   */

  Weapon.call(this, id);

}

Wand.prototype = Object.create(Weapon.prototype);
Wand.prototype.constructor = Wand;

Wand.prototype.getDamage = function() {

  /*
   * Wand.getDamage
   * Returns the damage of the wand
   */

  return 20;

}

Wand.prototype.getRange = function() {

  /*
   * Wand.getRange
   * Returns the range of the wand
   */

  return this.getAttribute("range");

}

export { Wand };
