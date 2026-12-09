import { Weapon } from "./weapon.js";

const DistanceWeapon = function(id) {

  /*
   * Class DistanceWeapon
   * Wrapper for distance weapons
   */

  Weapon.call(this, id);

}

DistanceWeapon.prototype = Object.create(Weapon.prototype);
DistanceWeapon.prototype.constructor = DistanceWeapon;

DistanceWeapon.prototype.requiresAmmunition = function() {

  /*
   * DistanceWeapon.requiresAmmunition
   * Returns true if the item requires ammunition
   */

  return this.getAttribute("ammoType") !== null;

}

DistanceWeapon.prototype.isRequiredAmmunition = function(ammunition) {

  /*
   * DistanceWeapon.isRequiredAmmunition
   * Returns true if the ammunition matches the weapon ammunition type
   */

  // Does not require ammunition
  if(!this.requiresAmmunition()) {
    return true;
  }

  return this.getAttribute("ammoType") === ammunition.getAttribute("ammoType");

}

DistanceWeapon.prototype.getRange = function() {

  /*
   * DistanceWeapon.getRange
   * Returns the range on the distance weapon
   */

  return this.getAttribute("range");

}

DistanceWeapon.prototype.getHitChance = function() {

  /*
   * DistanceWeapon.getHitChance
   * Returns the fixed accuracy component of a thrown distance weapon
   */

  return 0.76;

}

export { DistanceWeapon };
