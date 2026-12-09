import CONST from "#const/constants.json" with { "type": "json" };

import { Area } from "#world/area.js";
import { Condition } from "#combat/condition.js";
import { Player } from "#player/player.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast: makes every creature in a circle around the caster drunk
   */

  let radius = properties.get("size", 3);
  let duration = properties.get("duration", 10000);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.MAGIC_GREEN);

  for(let position of gameServer.world.getHarmfulArea(source, target, Area.circle, radius)) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(tile === null) {
      continue;
    }

    // The whole circle flashes so that the reach of the spell is visible
    gameServer.world.sendMagicEffect(position, effect);

    for(let creature of tile.getCreatures()) {

      // Area effects never hit their own caster
      if(creature === source) {
        continue;
      }

      gameServer.world.combatHandler.applyCondition(source, creature, new Condition(CONST.CONDITION.DRUNK, duration / 5000, 5000));

    }

  }

  return true;

}
