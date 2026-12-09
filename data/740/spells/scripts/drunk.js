import CONST from "#const/constants.json" with { "type": "json" };

import { Condition } from "#combat/condition.js";
import { Player } from "#player/player.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: makes the target drunk
   */

  // An optional missile flies to the victim, with an optional flash on the hit
  let projectile = properties.get("projectile", null);
  if(projectile !== null && source !== target) {
    gameServer.world.sendDistanceEffect(source.getPosition(), target.getPosition(), projectile);
  }
  let effect = properties.get("effect", null);
  if(effect !== null) {
    gameServer.world.sendMagicEffect(target.getPosition(), effect);
  }

  gameServer.world.combatHandler.applyCondition(source, target, new Condition(CONST.CONDITION.DRUNK, properties.get("duration", 10000) / 5000, 5000));

  return true;

}
