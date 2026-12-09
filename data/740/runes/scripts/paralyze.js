import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the paralyze rune is used on a target
   */

  // Must target a creature standing on a tile
  if(!(target instanceof Tile)) {
    return false;
  }

  let creature = target.getCreature();

  if(creature === null) {
    return false;
  }

  // A rune used on yourself fizzles without cost
  if(creature === source) {
    return false;
  }

  // The paralyze rune strips everything above the 40 floor, so the target lands on 40 whatever its level
  let properties = new Properties();
  properties.set("strength", creature.getBaseSpeed() - 40);

  return source.spellbook.castSpell(SPELL.PARALYZE, creature, properties);

}
