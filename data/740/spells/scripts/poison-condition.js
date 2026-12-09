import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: poisons the target with a condition that damages over time
   */

  // Spit a venom projectile at the target when poisoning it from range (e.g., a cobra)
  if(source !== target) {
    gameServer.world.sendDistanceEffect(source.getPosition(), target.getPosition(), CONST.EFFECT.PROJECTILE.POISON);
  }

  gameServer.world.sendMagicEffect(target.getPosition(), properties.get("effect", CONST.EFFECT.MAGIC.POISONAREA));

  // The caster submits a total damage pool that the poison drains 5% at a time every 4 seconds
  let condition = new Condition(CONST.CONDITION.POISON, -1, 4000, { "total": properties.get("amount", 1) });

  gameServer.world.combatHandler.applyCondition(source, target, condition);

  return true;

}
