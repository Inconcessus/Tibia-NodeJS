import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  DRAGON_LANCE: 2414,
  VAMPIRE_SHIELD: 2534,
  BLACK_PEARL: 2144,
  STRANGE_SYMBOL: 2174,
  MYSTERIOUS_FETISH: 2194,
  BAG: 1987
});

export function vampireShieldQuest(player, item) {

  /*
   * vampireShieldQuest
   * Hands out the vampire shield rewards: the dragon lance and the shield itself
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.EDRON_VAMPIRE_SHIELD_DRAGON_LANCE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_VAMPIRE_SHIELD_DRAGON_LANCE_REWARD,
        { id: ITEM_ID.DRAGON_LANCE }
      );
    case UNIQUE_ID.EDRON_VAMPIRE_SHIELD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_VAMPIRE_SHIELD_REWARD,
        { id: ITEM_ID.VAMPIRE_SHIELD }
      );
    default:
      return false;
  }

}

export function warlockRoomBag(player, item) {

  /*
   * warlockRoomBag
   * Hands out the warlock room bag: a mysterious fetish, a black pearl and a strange symbol
   */

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.EDRON_WARLOCK_ROOM_BAG_REWARD,
    {
      id: ITEM_ID.BAG,
      items: [
        { id: ITEM_ID.MYSTERIOUS_FETISH },
        { id: ITEM_ID.BLACK_PEARL },
        { id: ITEM_ID.STRANGE_SYMBOL }
      ]
    }
  );

}
