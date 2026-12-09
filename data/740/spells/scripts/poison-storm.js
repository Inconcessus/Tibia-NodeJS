import CONST from "#const/constants.json" with { "type": "json" };

import { Area } from "#world/area.js";
import { Condition } from "#combat/condition.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast: poisons every creature in a circle around the caster
   */

  let size = properties.get("size", 6);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.GREEN_RINGS);

  // The caster submits a total damage pool that the poison drains 5% at a time every 4 seconds
  let condition = new Condition(CONST.CONDITION.POISON, -1, 4000, { "total": properties.get("amount", 1) });

  gameServer.world.combatHandler.applyAreaCondition(source, target, Area.circle, size, effect, condition);

  return true;

}
