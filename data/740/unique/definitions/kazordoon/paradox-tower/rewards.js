import { KAZORDOON_PARADOX, REWARD } from "#data/player-storage/quests/kazordoon-paradox.js";
import { UNIQUE_ID } from "#data/unique/identifiers.js";

const ITEM_ID = Object.freeze({ WOODEN_WAND: 2181, TALON: 2151, PLATINUM_COIN: 2152, PHOENIX_EGG: 2328 });

const REWARDS = new Map([
  [ UNIQUE_ID.KAZORDOON_PARADOX_WOODEN_WAND_REWARD, {
    storage: REWARD.WOODEN_WAND,
    definition: { id: ITEM_ID.WOODEN_WAND }
  } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_PHOENIX_EGG_REWARD, {
    storage: REWARD.PHOENIX_EGG,
    definition: { id: ITEM_ID.PHOENIX_EGG }
  } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_PLATINUM_REWARD, {
    storage: REWARD.PLATINUM,
    definition: { id: ITEM_ID.PLATINUM_COIN, count: 100 }
  } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_TALON_REWARD, {
    storage: REWARD.TALON,
    definition: { id: ITEM_ID.TALON, count: 32 }
  } ]
]);

const hasTakenEnough = function(player) {

  /*
   * hasTakenEnough
   * The tower gives up two of its four treasures and no more; one a switchplate blew up never counts
   */

  const CLAIM_LIMIT = 2;

  let taken = 0;

  for(let reward of REWARDS.values()) {
    if(KAZORDOON_PARADOX.hasClaimedReward(player, reward.storage)) {
      taken++;
    }
  }

  return taken >= CLAIM_LIMIT;

}

export function use(player, item) {

  /*
   * use
   * Hands over a treasure chest's reward, up to the two-treasure share the tower allows
   */

  let reward = REWARDS.get(item.getUniqueId());

  if(hasTakenEnough(player)) {
    return false;
  }

  return gameServer.world.questSystem.claimQuestReward(player, item, reward.storage, reward.definition);

}
