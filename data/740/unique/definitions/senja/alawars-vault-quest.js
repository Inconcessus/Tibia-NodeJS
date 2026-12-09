import CONST from "#const/constants.json" with { "type": "json" };

import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  MAGIC_WALL: 1497,
  BAG: 1987,
  WHITE_PEARL: 2143,
  BLANK_RUNE: 2260,
  THROWING_KNIFE: 2410,
  BROADSWORD: 2413,
  DARK_HELMET: 2490,
  COPPER_KEY: 2089,
  GOLD_COIN: 2148
});

// The walls Alawar laid across the stair of his cellar, which the lever in the cellar takes away
const MAGIC_WALL_POSITIONS = [
  new Position(32186, 31626, 7),
  new Position(32187, 31626, 7),
  new Position(32188, 31626, 7),
  new Position(32189, 31626, 7)
];

export function use(player, item) {

  /*
   * use
   * The two copper keys to the vault, and Alawar's chests: the bag of spoils with the key to the inner
   * doors, the broadsword and the white pearls
   */

  const THROWING_KNIVES = 4;
  const HOARDED_GOLD = 33;
  const WHITE_PEARLS = 3;

  switch(item.getUniqueId()) {
    case UNIQUE_ID.SENJA_ALAWARS_VAULT_COPPER_KEY_4501_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.SENJA_ALAWARS_VAULT_COPPER_KEY_4501_REWARD, { id: ITEM_ID.COPPER_KEY, actionId: 4501 });
    case UNIQUE_ID.SENJA_ALAWARS_VAULT_COPPER_KEY_4503_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.SENJA_ALAWARS_VAULT_COPPER_KEY_4503_REWARD, { id: ITEM_ID.COPPER_KEY, actionId: 4503 });
    case UNIQUE_ID.SENJA_ALAWARS_VAULT_BAG_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.SENJA_ALAWARS_VAULT_BAG_REWARD,
        {
          id: ITEM_ID.BAG,
          items: [
            { id: ITEM_ID.COPPER_KEY, actionId: 4502 },
            { id: ITEM_ID.DARK_HELMET },
            { id: ITEM_ID.THROWING_KNIFE, count: THROWING_KNIVES },
            { id: ITEM_ID.BLANK_RUNE },
            { id: ITEM_ID.GOLD_COIN, count: HOARDED_GOLD }
          ]
        }
      );
    case UNIQUE_ID.SENJA_ALAWARS_VAULT_BROADSWORD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.SENJA_ALAWARS_VAULT_BROADSWORD_REWARD, { id: ITEM_ID.BROADSWORD });
    case UNIQUE_ID.SENJA_ALAWARS_VAULT_WHITE_PEARLS_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.SENJA_ALAWARS_VAULT_WHITE_PEARLS_REWARD, { id: ITEM_ID.WHITE_PEARL, count: WHITE_PEARLS });
    default:
      return false;
  }

}

export function useLever(player, item) {

  /*
   * useLever
   * The cellar lever that takes away the walls Alawar laid over the short way into his vault, spent
   * doing it so the way stays open for whoever comes after
   */

  if(item.getId() !== ITEM_ID.SWITCH_OFF) {
    return false;
  }

  let walls = new Array();

  for(let position of MAGIC_WALL_POSITIONS) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(tile.hasItem(ITEM_ID.MAGIC_WALL)) {
      walls.push({ tile: tile, position: position });
    }

  }

  if(walls.length === 0) {
    return false;
  }

  for(let { tile, position } of walls) {
    tile.removeItem(ITEM_ID.MAGIC_WALL);
    gameServer.world.sendMagicEffect(position, CONST.EFFECT.MAGIC.MAGIC_BLUE);
  }

  gameServer.world.sendMagicEffect(item.getPosition(), CONST.EFFECT.MAGIC.POFF);
  item.remove();

  return true;

}
