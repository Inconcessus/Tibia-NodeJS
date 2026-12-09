import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  SILVER_KEY: 2088,
  WORN_LEATHER_BOOTS: 2238,
  SUDDEN_DEATH_RUNE: 2268,
  LONGSWORD: 2397,
  IRON_HELMET: 2459,
  LEATHER_ARMOR: 2467,
  LETTER: 2598
});

const KEY_ACTION_ID = 3701;

const ARCIAN_LETTER = `Dear Muriel!
My apprentice behaves strangely lately. I fear he has something evil in mind. He must have stolen the books about necromancy you were missing after our last visit but I have no proof yet. Thank the gods he does not know about the fountain of life and the caves of inferno yet. I will send Laira to town in some days. I think she's in danger if I'm right about Porgol.

Your friend,
Arcian`;

export function useKeyReward(player, item) {

  /*
   * useKeyReward
   * The loose tile on the top floor of the Necromant House hides silver key 3701
   */

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.JAKUNDAF_NECROMANT_HOUSE_KEY_3701_REWARD,
    { id: ITEM_ID.SILVER_KEY, actionId: KEY_ACTION_ID }
  );

}

export function useCorpseReward(player, item) {
  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.JAKUNDAF_NECROMANT_HOUSE_CORPSE_REWARD,
    {
      id: ITEM_ID.BAG,
      items: [
        { id: ITEM_ID.IRON_HELMET },
        { id: ITEM_ID.SUDDEN_DEATH_RUNE },
        { id: ITEM_ID.LEATHER_ARMOR },
        { id: ITEM_ID.LETTER, content: ARCIAN_LETTER },
        { id: ITEM_ID.WORN_LEATHER_BOOTS },
        { id: ITEM_ID.LONGSWORD }
      ]
    }
  );
}
