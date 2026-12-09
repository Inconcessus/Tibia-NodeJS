import { Properties } from "#combat/properties.js";
import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the ultimate healing rune is used on a target: healing yourself is allowed
   * The heal amount scales with the skills of the player that uses the rune
   */

  // Must target a creature standing on a tile
  if(!(target instanceof Tile)) {
    return false;
  }

  let creature = target.getCreature();

  if(creature === null) {
    return false;
  }

  // Create the spell properties: heals more than the intense healing rune
  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 2.5, 2.5 ]));

  // Delegate to the shared healing spell effect
  return source.spellbook.castSpell(SPELL.HEALING, creature, properties);

}
