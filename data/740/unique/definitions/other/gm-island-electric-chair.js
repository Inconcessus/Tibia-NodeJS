import CONST from "#const/constants.json" with { "type": "json" };
import { Position } from "#core/position.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946
});

export default function useLever(player, item) {

  /*
   * useLever
   * Flips the GM Island lever and jolts the chair beside it with a burst of energy
   */

  const CHAIR_POSITION = new Position(32314, 31928, 7);

  if(item.getId() === ITEM_ID.SWITCH_OFF) {
    item.transform(ITEM_ID.SWITCH_ON);
  } else if(item.getId() === ITEM_ID.SWITCH_ON) {
    item.transform(ITEM_ID.SWITCH_OFF);
  } else {
    return false;
  }

  gameServer.world.sendMagicEffect(CHAIR_POSITION, CONST.EFFECT.MAGIC.ENERGYHIT);

  return true;

}
