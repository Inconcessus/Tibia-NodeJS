import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: slows the target
   */

  // The caster sets how much speed it strips (absolute) and how long it slows; a bare cast strips a modest amount
  let duration = properties.get("duration", 10000);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.MAGIC_RED);
  let condition = new Condition(CONST.CONDITION.PARALYZED, 1, duration, { "strength": properties.get("strength", 70) });

  // An optional missile flies to the victim before the slow lands
  let projectile = properties.get("projectile", null);
  if(projectile !== null) {
    gameServer.world.sendDistanceEffect(source.getPosition(), target.getPosition(), projectile);
  }

  gameServer.world.sendMagicEffect(target.getPosition(), effect);

  // The slow only lands if combat policy allows it; a blocked cast returns false so the rune refunds
  return gameServer.world.combatHandler.applyCondition(source, target, condition);

}
