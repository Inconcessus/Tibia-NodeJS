import CONST from "#const/constants.json" with { "type": "json" };
import { Item } from "./item.js";

const Weapon = function(id) {

  /*
   * Class Weapon
   * Main wrapper for different weapons
   */

  Item.call(this, id);

}

Weapon.prototype = Object.create(Item.prototype);
Weapon.prototype.constructor = Weapon;

Weapon.prototype.getShootType = function() {

  /*
   * Weapon.getShootType
   * Returns the distance shoot type of a particular weapon: not just ammunition: spears
   */

  // Map the shootType property to the correct projectile type
  switch(this.getAttribute("shootType")) {
    case "spear": return CONST.EFFECT.PROJECTILE.SPEAR;
    case "bolt": return CONST.EFFECT.PROJECTILE.BOLT;
    case "arrow": return CONST.EFFECT.PROJECTILE.ARROW;
    case "fire": return CONST.EFFECT.PROJECTILE.FIRE;
    case "energy": return CONST.EFFECT.PROJECTILE.ENERGY;
    case "poisonarrow": return CONST.EFFECT.PROJECTILE.POISONARROW;
    case "burstarrow": return CONST.EFFECT.PROJECTILE.BURSTARROW;
    case "throwingstar": return CONST.EFFECT.PROJECTILE.THROWINGSTAR;
    case "throwingknife": return CONST.EFFECT.PROJECTILE.THROWINGKNIFE;
    case "smallstone": return CONST.EFFECT.PROJECTILE.SMALLSTONE;
    case "death": return CONST.EFFECT.PROJECTILE.DEATH;
    case "largerock": return CONST.EFFECT.PROJECTILE.LARGEROCK;
    case "snowball": return CONST.EFFECT.PROJECTILE.SNOWBALL;
    case "powerbolt": return CONST.EFFECT.PROJECTILE.POWERBOLT;
    case "poison": return CONST.EFFECT.PROJECTILE.POISON;
    default: return CONST.EFFECT.PROJECTILE.SPEAR;
  }

}

Weapon.prototype.getAttack = function() {

  /*
   * Weapon.getAttack
   * Returns the attack of the weapon
   */

  if(!this.hasAttribute("attack")) {
    return 0;
  }

  return this.getAttribute("attack");

}

Weapon.prototype.getBreakChance = function() {

  /*
   * Weapon.getBreakChance
   * Returns the chance in [0, 1] that a thrown projectile breaks instead of dropping to the ground.
   * The breakChance attribute is stored as a percentage: 0 never breaks, 100 always breaks
   */

  if(!this.hasAttribute("breakChance")) {
    return 0;
  }

  return this.getAttribute("breakChance") / 100;

}

Weapon.prototype.getWeaponType = function() {

  /*
   * Weapon.getWeaponType
   * Returns the weapon type of the thing
   */

  // Map to skill
  switch(this.getAttribute("weaponType")) {
    case "club": return CONST.SKILLS.CLUB;
    case "sword": return CONST.SKILLS.SWORD;
    case "axe": return CONST.SKILLS.AXE;
    case "distance": return CONST.SKILLS.DISTANCE;
    default: return CONST.SKILLS.FIST;
  }

}

export { Weapon };
