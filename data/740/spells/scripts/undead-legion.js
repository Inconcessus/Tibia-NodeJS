import CONST from "#const/constants.json" with { "type": "json" };
import { Area } from "#world/area.js";
import { MONSTER } from "#data/monsters/definitions.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: raises a skeleton from every corpse
   * lying around the caster, however many that turns out to be
   */

  let raised = 0;

  for(let position of gameServer.world.getAffectedArea(source, target, Area.circle, 4)) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(tile === null) {
      continue;
    }

    // The whole circle darkens so that the reach of the spell is visible
    gameServer.world.sendMagicEffect(position, CONST.EFFECT.MAGIC.MAGIC_BLUE);

    let corpse = tile.getCorpse();

    if(corpse === null) {
      continue;
    }

    // Raised past the summon limit: the legion is as large as the corpses allow
    if(!gameServer.world.creatureHandler.createSummon(source, MONSTER.SKELETON, position)) {
      continue;
    }

    corpse.remove();
    raised++;

  }

  // Nothing rose from the ground and the cast costs nothing
  if(raised === 0) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  return true;

}
