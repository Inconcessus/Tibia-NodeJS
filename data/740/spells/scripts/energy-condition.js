import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: electrifies the target with a condition that damages over time
   */

  let projectile = properties.get("projectile", null);
  if(projectile !== null && source !== target) {
    gameServer.world.sendDistanceEffect(source.getPosition(), target.getPosition(), projectile);
  }

  gameServer.world.sendMagicEffect(target.getPosition(), CONST.EFFECT.MAGIC.ENERGYHIT);

  // The caster may tune the shock strength and duration; defaults keep the plain 35 hp/turn energy
  let ticks = properties.get("ticks", 5);
  let interval = properties.get("interval", 10000);
  let condition = new Condition(CONST.CONDITION.ENERGY, ticks, interval, { "damage": properties.get("damage") });

  gameServer.world.combatHandler.applyCondition(source, target, condition);

  return true;

}
