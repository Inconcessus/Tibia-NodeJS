import CONST from "#const/constants.json" with { "type": "json" };

import { Area } from "#world/area.js";
import { Condition } from "#combat/condition.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * A wave of fire that sets every creature in front of the caster burning over time
   */

  // Create a wave
  let geometry = properties.get("geometry", Area.wave);
  let size = properties.get("size", [ 2, 3, 3 ]);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.FIREAREA);

  // The caster may tune the burn strength and duration; defaults keep the plain burning condition
  let ticks = properties.get("ticks", 10);
  let interval = properties.get("interval", 9000);
  let condition = new Condition(CONST.CONDITION.BURN, ticks, interval, { "damage": properties.get("damage") });

  gameServer.world.combatHandler.applyAreaCondition(source, target, geometry, size, effect, condition);

  return true;

}
