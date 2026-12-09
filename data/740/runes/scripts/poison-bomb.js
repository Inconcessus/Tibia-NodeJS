import { Properties } from "#combat/properties.js";
import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the poison bomb rune is used on a target: a poison field with a radius
   */

  // Fields are only created on a tile in the game world
  if(!(target instanceof Tile)) {
    return false;
  }

  // Create the spell properties
  let properties = new Properties();
  properties.set("size", 2);

  // Delegate to spell
  return source.spellbook.castSpell(SPELL.POISON_FIELD, target, properties);

}
