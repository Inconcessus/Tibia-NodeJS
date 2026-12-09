import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";
import { Outfit } from "#player/outfit.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target
   */

  if(!properties.has("id")) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  let outfit = new Outfit({
    "id": properties.get("id")
  });

  target.addCondition(new Condition(CONST.CONDITION.ILLUSION, 1, properties.get("duration", 180000), { outfit }));

  return true;

}
