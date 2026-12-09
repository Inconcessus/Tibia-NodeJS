import CONST from "#const/constants.json" with { "type": "json" };
import { Area } from "#world/area.js";
import { Monster } from "#creatures/monster.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: every monster in the square
   * around the source drops what it was doing and comes for the source instead
   */

  gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);

  for(let position of gameServer.world.getAffectedArea(source, target, Area.square, 3)) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(tile === null) {
      continue;
    }

    for(let creature of tile.getCreatures()) {

      // Players and NPCs cannot be taunted
      if(!(creature instanceof Monster)) {
        continue;
      }

      creature.behaviourHandler.setTarget(source);

    }

  }

  return true;

}
