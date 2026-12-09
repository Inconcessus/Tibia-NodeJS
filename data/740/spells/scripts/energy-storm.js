import CONST from "#const/constants.json" with { "type": "json" };

import { Area } from "#world/area.js";
import { Condition } from "#combat/condition.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast: electrifies every creature in a circle around the caster
   */

  let size = properties.get("size", 3);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.ENERGYHIT);

  // The caster may tune the shock strength and duration; defaults keep the plain energy condition
  let ticks = properties.get("ticks", 5);
  let interval = properties.get("interval", 10000);
  let condition = new Condition(CONST.CONDITION.ENERGY, ticks, interval, { "damage": properties.get("damage") });

  gameServer.world.combatHandler.applyAreaCondition(source, target, Area.circle, size, effect, condition);

  return true;

}
