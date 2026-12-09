import CONST from "#const/constants.json" with { "type": "json" };

/*
 * The damage types that determine scaling, protection, and immunities
 */
const DAMAGE = {
  "PHYSICAL": 0,
  "FIRE": 1,
  "ENERGY": 2,
  "POISON": 3,
  "LIFE_DRAIN": 4,
  "MANA_DRAIN": 5
};

const Damage = function(damage, type) {

  /*
   * Class Damage
   * Wrapper for damage of a particular type (e.g., physical, fire)
   */

  this.damage = damage;
  this.type = type;

}

Damage.prototype.applyModifier = function(modifier) {

  /*
   * Damage.applyModifier
   * Scales the damage by a multiplier: 0 fully negates, 1 leaves unchanged, 2 doubles the damage
   */

  // Unchanged
  if(modifier === 1.0) {
    return this;
  }

  return new Damage(Math.round(modifier * this.getDamage()), this.getType());

}

Damage.prototype.getType = function() {

  /*
   * Damage.getType
   * Returns the damage type
   */

  return this.type;

}

Damage.prototype.getDamage = function() {

  /*
   * Damage.getDamage
   * Returns the damage value
   */

  return this.damage;

}

Damage.prototype.getColor = function() {

  /*
   * Damage.getColor
   * Returns the damage text color
   */

  switch(this.getType()) {
    case DAMAGE.PHYSICAL: return CONST.COLOR.RED;
    case DAMAGE.FIRE: return CONST.COLOR.ORANGE;
    case DAMAGE.ENERGY: return CONST.COLOR.LIGHTBLUE;
    case DAMAGE.POISON: return CONST.COLOR.LIGHTGREEN;
    case DAMAGE.LIFE_DRAIN: return CONST.COLOR.RED;
    case DAMAGE.MANA_DRAIN: return CONST.COLOR.BLUE;
    default: return CONST.COLOR.WHITE;
  }

}

export { Damage, DAMAGE };
