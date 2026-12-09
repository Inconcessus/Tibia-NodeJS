import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  WORLD_MAP: 1956,
  FIELDS_OF_GLORY_MAP: 1957,
  WRITTEN_PARCHMENT: 1969,
  PURPLE_TOME: 1982,
  BAG: 1987,
  STEALTH_RING: 2165,
  ENERGY_RING: 2167,
  CRYSTAL_WAND: 2184,
  SUDDEN_DEATH_RUNE: 2268
});

const FERUMBRAS_LETTER = `Dear Gelunidas,

I request that you send me the twinkiller-rune I ordered some months ago immediately. If I am convinced that they work as promised I will order them in greater numbers. They might be handy in my next schemes. As this letter should show you, the tales of my death are wildly exagerated. I hope you and your warlock brethren did not think you get off the hook that easy? If you don't work on the stuff I ordered and I do not receive the stuff I ordered in time, be prepared for a visit. You won't like my new friends that I would introduce to you.

Ferumbras`;

const TIBIA_WORLD_MAP_CONTENT = "You see a map of our world Tibia";
const FIELDS_OF_GLORY_MAP_CONTENT = "You see a map of the surface of the Fields of Glory. There are many red lines and two golden points on it. You wonder what their meaning is.";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the Demona / crystal wand rewards, the SD rune bag and the two readable maps
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.CARLIN_CRYSTAL_WAND_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.CARLIN_CRYSTAL_WAND_REWARD, { id: ITEM_ID.CRYSTAL_WAND });
    case UNIQUE_ID.CARLIN_CRYSTAL_WAND_SD_RUNES_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.CARLIN_CRYSTAL_WAND_SD_RUNES_REWARD,
        {
          id: ITEM_ID.BAG,
          items: [
            { id: ITEM_ID.SUDDEN_DEATH_RUNE, charges: 2 },
            { id: ITEM_ID.WRITTEN_PARCHMENT, content: FERUMBRAS_LETTER }
          ]
        }
      );
    case UNIQUE_ID.CARLIN_DEMONA_STEALTH_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.CARLIN_DEMONA_STEALTH_RING_REWARD,
        { id: ITEM_ID.STEALTH_RING }
      );
    case UNIQUE_ID.CARLIN_DEMONA_ENERGY_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.CARLIN_DEMONA_ENERGY_RING_REWARD,
        { id: ITEM_ID.ENERGY_RING }
      );
    case UNIQUE_ID.CARLIN_DEMONA_PURPLE_TOME_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.CARLIN_DEMONA_PURPLE_TOME_REWARD,
        { id: ITEM_ID.PURPLE_TOME }
      );
    case UNIQUE_ID.CARLIN_DEMONA_TIBIA_MAP_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.CARLIN_DEMONA_TIBIA_MAP_REWARD,
        { id: ITEM_ID.WORLD_MAP, content: TIBIA_WORLD_MAP_CONTENT }
      );
    case UNIQUE_ID.CARLIN_DEMONA_FIELDS_OF_GLORY_MAP_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.CARLIN_DEMONA_FIELDS_OF_GLORY_MAP_REWARD,
        { id: ITEM_ID.FIELDS_OF_GLORY_MAP, content: FIELDS_OF_GLORY_MAP_CONTENT }
      );
    default:
      return false;
  }
}
