import CONST from "#const/constants.json" with { "type": "json" };

import { Area } from "#world/area.js";
import { Condition } from "#combat/condition.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast: slows every creature in a circle around the caster
   */

  let size = properties.get("size", 3);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.MAGIC_RED);

  // The caster sets how much speed it strips (absolute) and how long it slows; a bare cast defaults to a modest slow
  let duration = properties.get("duration", 10000);
  let condition = new Condition(CONST.CONDITION.PARALYZED, 1, duration, { "strength": properties.get("strength", 70) });

  gameServer.world.combatHandler.applyAreaCondition(source, target, Area.circle, size, effect, condition);

  return true;

}
