import { Properties } from "#combat/properties.js";
import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the fireball rune is used on a target: may be cast on a creature
   * or tile and self casts are allowed because area damage never hits the caster
   * The damage scales with the skills of the player that uses the rune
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
  properties.set("amount", source.spellbook.getMagicAmount([ 0.15, 0.25 ]));
  properties.set("size", 3);

  // Delegate to spell
  return source.spellbook.castSpell(SPELL.FIREBALL, target, properties);

}
