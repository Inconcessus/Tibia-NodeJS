import CONST from "#const/constants.json" with { "type": "json" };
import { Area } from "#world/area.js";
import { Player } from "#player/player.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: heals every player standing in a
   * circle around the caster, the caster included
   */

  for(let position of gameServer.world.getAffectedArea(source, target, Area.circle, 3)) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(tile === null) {
      continue;
    }

    // The whole circle lights up so that the reach of the spell is visible
    gameServer.world.sendMagicEffect(position, CONST.EFFECT.MAGIC.MAGIC_BLUE);

    // Only players are mended: the monsters standing in the circle are left as they are
    for(let creature of tile.getCreatures()) {

      if(!(creature instanceof Player)) {
        continue;
      }

      // Healing lifts a paralyze
      creature.removeCondition(CONST.CONDITION.PARALYZED);

      gameServer.world.combatHandler.applyHealing(source, creature, properties.get("amount"));

    }

  }

  return true;

}
