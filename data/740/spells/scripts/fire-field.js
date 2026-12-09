import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };
import { Area } from "#world/area.js";
import { FIELDS } from "#data/items/identifiers.js";
import { Player } from "#player/player.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: lays fire fields over the cast geometry
   * (a filled circle on the target by default; a fire bomb widens it, a fire wall passes Area.wall). The
   * cast fails and costs nothing when not a single field could be placed (e.g., every tile blocks)
   */

  // Players on a non-PVP world lay the harmless field variant
  let field = (source instanceof Player && !CONFIG.SERVER.PVP.ENABLED) ? FIELDS.SAFE_FIRE : FIELDS.FIRE;

  let geometry = properties.get("geometry", Area.circle);
  let size = properties.get("size", 1);

  if(gameServer.world.createFieldArea(source, target, geometry, size, field) === 0) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  // The projectile only flies when the field forms somewhere other than around the caster
  if(source !== target) {
    gameServer.world.sendDistanceEffect(source.getPosition(), target.getPosition(), CONST.EFFECT.PROJECTILE.FIRE);
  }

  return true;

}
