import CONST from "#const/constants.json" with { "type": "json" };

import { Properties } from "#combat/properties.js";
import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the light magic missile rune is used on a target
   * The damage scales with the skills of the player that uses the rune
   */

  // Must target a creature standing on a tile
  if(!(target instanceof Tile)) {
    return false;
  }

  let creature = target.getCreature();

  if(creature === null) {
    return false;
  }

  // Ignore but consume on self
  if(creature === source) {
    gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.ENERGYHIT);
    return true;
  }

  // Create the spell properties
  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 0.1, 0.2 ]));

  // Delegate to spell
  return source.spellbook.castSpell(SPELL.MAGIC_MISSILE, creature, properties);

}
