import CONST from "#const/constants.json" with { "type": "json" };

import { KAZORDOON_PARADOX, REWARD } from "#data/player-storage/quests/kazordoon-paradox.js";
import { UNIQUE_ID } from "#data/unique/identifiers.js";
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

const PLATES = new Map([
  [ UNIQUE_ID.KAZORDOON_PARADOX_PLATE_WOODEN_WAND, { storage: REWARD.WOODEN_WAND, position: new Position(32477, 31900, 14) } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_PLATE_PHOENIX_EGG, { storage: REWARD.PHOENIX_EGG, position: new Position(32478, 31900, 14) } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_PLATE_PLATINUM, { storage: REWARD.PLATINUM, position: new Position(32479, 31900, 14) } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_PLATE_TALON, { storage: REWARD.TALON, position: new Position(32480, 31900, 14) } ]
]);

export function enter(trigger, player) {

  /*
   * enter
   * A switchplate blows up the treasure it guards; both rows lie between the room and the chests
   */

  if(!(player instanceof Player)) {
    return false;
  }

  let plate = PLATES.get(trigger.getUniqueId());

  // Whatever was already taken or already lost is not destroyed a second time
  if(KAZORDOON_PARADOX.hasResolvedReward(player, plate.storage)) {
    return false;
  }

  KAZORDOON_PARADOX.destroyReward(player, plate.storage);
  gameServer.world.sendMagicEffect(plate.position, CONST.EFFECT.MAGIC.EXPLOSIONAREA);

  return true;

}
