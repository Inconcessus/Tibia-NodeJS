import CONST from "#const/constants.json" with { "type": "json" };

import { MONSTER } from "#data/monsters/definitions.js";

let dug = new WeakSet();

const refill = function(sand) {

  /*
   * refill
   * Lets a scarab nest in the dug sand again
   */

  dug.delete(sand);

};

export default function useWithShovel(player, sand, source) {

  /*
   * useWithShovel
   * A shovel turns up a scarab from the desert sand, or now and then a scarab coin, after which the
   * spot is barren until it refills
   */

  const SHOVEL_ID = 2554;
  const SCARAB_COIN_ID = 2159;
  const SCARAB_CHANCE = 0.95;
  const REFILL_SECONDS = 4000;

  if(source.getId() !== SHOVEL_ID) {
    return false;
  }

  gameServer.world.sendMagicEffect(sand.getPosition(), CONST.EFFECT.MAGIC.POFF);

  if(dug.has(sand)) {
    return false;
  }

  dug.add(sand);
  gameServer.world.eventQueue.addEventSeconds(refill.bind(null, sand), REFILL_SECONDS);

  if(SCARAB_CHANCE.roll()) {
    gameServer.world.creatureHandler.spawnMonster(MONSTER.SCARAB, sand.getPosition());
    return true;
  }

  sand.addItem(SCARAB_COIN_ID);

  return true;

}
