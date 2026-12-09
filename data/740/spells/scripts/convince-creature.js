import CONST from "#const/constants.json" with { "type": "json" };
import { Monster } from "#creatures/monster.js";
import { SUMMONABLE } from "#data/monsters/summonable.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: convinces a monster to follow the caster
   */

  // Only monsters can be convinced
  if(!(target instanceof Monster)) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  // Only the creatures flagged for convincing yield: the stronger ones refuse
  let entry = SUMMONABLE.get(target.getName().toLowerCase());

  if(entry === undefined || !entry.convince) {
    source.sendCancelMessage("You cannot convince this creature.");
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  // Replace the monster by a summon owned by the caster
  if(!gameServer.world.creatureHandler.summonCreature(source, target.id)) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  gameServer.world.creatureHandler.removeCreatureFromWorld(target);

  return true;

}
