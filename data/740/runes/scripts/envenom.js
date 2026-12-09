import CONST from "#const/constants.json" with { "type": "json" };

import { Properties } from "#combat/properties.js";
import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the envenom rune is used on a target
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
    gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.POISONAREA);
    return true;
  }

  // Delegate to spell with a magic-scaled poison pool
  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 0.5, 0.9 ]));

  return source.spellbook.castSpell(SPELL.POISON_CONDITION, creature, properties);

}
