import { Properties } from "#combat/properties.js";
import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the great fireball rune is used on a target: a fireball with a
   * larger radius and damage than the regular fireball rune
   */

  // Area damage is centered on a tile in the game world
  if(!(target instanceof Tile)) {
    return false;
  }

  // Resolve the creature standing on the tile so a self-cast is recognised (no projectile)
  let creature = target.getCreature();

  // The rune lands on whoever stands there, otherwise on the tile itself
  if(creature !== null) {
    target = creature;
  }

  // Create the spell properties
  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 0.35, 0.65 ]));
  properties.set("size", 4);

  // Delegate to spell
  return source.spellbook.castSpell(SPELL.FIREBALL, target, properties);

}
