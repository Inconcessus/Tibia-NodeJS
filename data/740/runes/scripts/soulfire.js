import CONST from "#const/constants.json" with { "type": "json" };

import { Properties } from "#combat/properties.js";
import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * The burn ticks scale with the level and magic level of the player, divided per vocation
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
    gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.HITBYFIRE);
    return true;
  }

  let level = source.getLevel();
  let magic = source.getMagicLevel();
  let ticks = Math.max(1, Math.floor((level + magic) / source.getVocation().getSoulfireDivisor()));

  // Create the spell properties
  let properties = new Properties();
  properties.set("ticks", ticks);

  // Delegate to spell
  return source.spellbook.castSpell(SPELL.SOULFIRE, creature, properties);

}
