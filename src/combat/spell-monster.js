import CONFIG from "#config" with { "type": "json" };
import { Geometry } from "#core/geometry.js";
import { Properties } from "./properties.js";

const MonsterSpell = function(data) {

  /*
   * Class MonsterSpell
   * Wrapper for monster spell cast parameters
   */

  // Reference the spell identifier
  this.id = data.id;
  this.min = data.min ?? 0;
  this.max = data.max ?? 0;
  this.probability = data.probability ?? 1;

  // Cooldown is written in milliseconds and converted to frames when the action scheduler asks
  this.cooldown = data.cooldown ?? 2000;
  this.targetSelf = data.targetSelf ?? false;

  // Maximum distance (tiles) at which the spell is cast; null never limits (self and unbounded spells)
  this.range = data.range ?? null;

  // The spell's default properties; each cast builds a fresh bag from these so mutations never leak
  this.properties = data.properties ?? {};
  
}

MonsterSpell.prototype.getId = function() {

  /*
   * MonsterSpell.getId
   * Returns the identifier of the monster spell
   */

  return this.id;

}

MonsterSpell.prototype.roll = function() {

  /*
   * MonsterSpell.roll
   * Rolls the probability
   */

  return this.probability.roll();

}

MonsterSpell.prototype.isTargetSelf = function() {

  /*
   * MonsterSpell.isTargetSelf
   * Returns true if the target is self
   */

  return this.targetSelf;

}

MonsterSpell.prototype.isInRange = function(source, target) {

  /*
   * MonsterSpell.isInRange
   * Returns whether the target is close enough to cast; a null range never limits
   */

  if(this.range === null) {
    return true;
  }

  return Geometry.chebyshev(source.getPosition(), target.getPosition()) <= this.range;

}

MonsterSpell.prototype.getAmount = function() {

  /*
   * MonsterSpell.getAmount
   * Returns a random amount (damage or heal) between min and max
   */

  return Number.prototype.random(this.min, this.max);

}

MonsterSpell.prototype.getCooldown = function() {

  /*
   * MonsterSpell.getCooldown
   * Returns the cooldown in frames: the definition is milliseconds, the scheduler counts frames
   */

  return Math.round(this.cooldown / CONFIG.SERVER.MS_TICK_INTERVAL);

}

MonsterSpell.prototype.getSpellProperties = function() {

  /*
   * MonsterSpell.getSpellProperties
   * Returns the spell properties to pass to the spell with a freshly rolled damage
   */

  // Build a fresh bag from the defaults and overlay the amount rolled for this cast
  let properties = new Properties(this.properties);
  properties.set("amount", this.getAmount());

  return properties;

}

export { MonsterSpell };
