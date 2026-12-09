import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: sets the target on fire with a burning condition that damages over time
   */

  gameServer.world.sendMagicEffect(target.getPosition(), properties.get("effect", CONST.EFFECT.MAGIC.HITBYFIRE));

  // The caster may tune the burn strength and duration; defaults keep the plain burning condition
  let ticks = properties.get("ticks", 10);
  let interval = properties.get("interval", 9000);
  let condition = new Condition(CONST.CONDITION.BURN, ticks, interval, { "damage": properties.get("damage") });

  gameServer.world.combatHandler.applyCondition(source, target, condition);

  return true;

}
