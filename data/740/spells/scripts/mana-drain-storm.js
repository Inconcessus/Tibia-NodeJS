import CONST from "#const/constants.json" with { "type": "json" };
import { Area } from "#world/area.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast: drains mana from every creature in a circle around the caster
   */

  let size = properties.get("size", 3);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.MAGIC_BLUE);

  gameServer.world.combatHandler.applyAreaManaDrain(source, target, Area.circle, size, effect, properties.get("amount"));

  return true;

}
