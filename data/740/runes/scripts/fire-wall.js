import { SPELL } from "../../spells/definitions.js";
import { Area } from "#world/area.js";
import { Properties } from "#combat/properties.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the fire wall rune is used on a target: lays a wall of fire fields by casting
   * the fire field effect with the wall geometry
   */

  // Walls are only raised on a tile in the game world
  if(!(target instanceof Tile)) {
    return false;
  }

  let properties = new Properties();
  properties.set("geometry", Area.wall);
  properties.set("size", 5);

  return source.spellbook.castSpell(SPELL.FIRE_FIELD, target, properties);

}
