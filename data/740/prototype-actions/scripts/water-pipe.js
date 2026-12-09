import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

export default function useWaterPipe(player, item, tile) {

  /*
   * Function useWaterPipe
   * Script called when a water pipe is smoked: it mostly just puffs, but now and then intoxicates the player
   */

  if(!Math.roll(0.1)) {
    gameServer.world.sendMagicEffect(item.getParent().getPosition(), CONST.EFFECT.MAGIC.POFF);
    return;
  }

  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.POFF);
  player.addCondition(new Condition(CONST.CONDITION.DRUNK, 2, 5000));

}
