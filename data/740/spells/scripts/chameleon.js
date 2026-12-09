import CONST from "#const/constants.json" with { "type": "json" };

import { Condition } from "#combat/condition.js";
import { Outfit } from "#player/outfit.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast: disguises the caster as the top item
   */

  // Outfit with id 0 represents an item
  let outfit = new Outfit({
    "id": LOOKTYPES.ITEM,
    "details": properties.get("id")
  });

  // The illusion condition renders the caster as the item and reverts when it expires: the
  target.addCondition(new Condition(CONST.CONDITION.ILLUSION, 1, properties.get("duration", 200000), { outfit }));
  gameServer.world.sendMagicEffect(target.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);

  return true;

}
