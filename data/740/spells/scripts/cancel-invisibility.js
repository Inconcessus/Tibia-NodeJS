import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { Area } from "#world/area.js";
import { Player } from "#player/player.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: strips the invisibility from
   * every creature standing in the circle around the source
   */

  for(let position of gameServer.world.getAffectedArea(source, target, Area.circle, 4)) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(tile === null) {
      continue;
    }

    gameServer.world.sendMagicEffect(position, CONST.EFFECT.MAGIC.MAGIC_BLUE);

    for(let creature of tile.getCreatures()) {

      // Do not remove from self
      if(source === creature) {
        continue;
      }

      // Player handling
      if(creature instanceof Player) {

        // No PvP
        if(!CONFIG.SERVER.PVP.ENABLED) {
          continue;
        }

        // Check stealth ring: no effect
        let ring = target.equipment.peekIndex(CONST.EQUIPMENT.RING);
        if(ring !== null && ring.hasAttribute("invisible")) {
          continue;
        }

      }

      // Drop it
      creature.removeCondition(CONST.CONDITION.INVISIBLE);

    }

  }

  return true;

}
