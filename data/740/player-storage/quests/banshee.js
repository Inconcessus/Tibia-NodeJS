import { PLAYER_STORAGE } from "../identifiers.js";

const SEAL = Object.freeze({
  SACRIFICE: PLAYER_STORAGE.CARLIN_BANSHEE_SACRIFICE_SEAL,
  HIDDEN: PLAYER_STORAGE.CARLIN_BANSHEE_HIDDEN_SEAL,
  PLAGUE: PLAYER_STORAGE.CARLIN_BANSHEE_PLAGUE_SEAL,
  DEMONRAGE: PLAYER_STORAGE.CARLIN_BANSHEE_DEMONRAGE_SEAL,
  TRUE_PATH: PLAYER_STORAGE.CARLIN_BANSHEE_TRUE_PATH_SEAL,
  LOGIC: PLAYER_STORAGE.CARLIN_BANSHEE_LOGIC_SEAL
});

const STORAGE = Object.freeze({
  DEMONRAGE_WARLOCKS: PLAYER_STORAGE.CARLIN_BANSHEE_DEMONRAGE_WARLOCKS,
  KISS: PLAYER_STORAGE.CARLIN_BANSHEE_KISS,
  KISSES: PLAYER_STORAGE.CARLIN_BANSHEE_KISSES
});

const REWARD = Object.freeze({
  STONE_SKIN_AMULETS: PLAYER_STORAGE.CARLIN_BANSHEE_STONE_SKIN_AMULETS_REWARD,
  TOWER_SHIELD: PLAYER_STORAGE.CARLIN_BANSHEE_TOWER_SHIELD_REWARD,
  GIANT_SWORD: PLAYER_STORAGE.CARLIN_BANSHEE_GIANT_SWORD_REWARD,
  STEALTH_RING: PLAYER_STORAGE.CARLIN_BANSHEE_STEALTH_RING_REWARD,
  PLATINUM: PLAYER_STORAGE.CARLIN_BANSHEE_PLATINUM_REWARD,
  BOOTS_OF_HASTE: PLAYER_STORAGE.CARLIN_BANSHEE_BOOTS_OF_HASTE_REWARD
});

const BansheeQuest = function() {

  /*
   * Class BansheeQuest
   * The six seals and the queen's kiss shared by the quest handlers
   */

}

BansheeQuest.prototype.hasPassedSeal = function(player, seal) {
  return player.storage.getStorage(seal) === 1;
}

BansheeQuest.prototype.passSeal = function(player, seal) {
  player.setStorage(seal, 1);
}

BansheeQuest.prototype.hasSummonedDemonrageWarlocks = function(player) {
  return player.storage.getStorage(STORAGE.DEMONRAGE_WARLOCKS) !== null;
}

BansheeQuest.prototype.markDemonrageWarlocksSummoned = function(player) {
  player.setStorage(STORAGE.DEMONRAGE_WARLOCKS, 1);
}

BansheeQuest.prototype.hasKiss = function(player) {
  return player.storage.getStorage(STORAGE.KISS) === 1;
}

BansheeQuest.prototype.grantKiss = function(player) {

  let kisses = player.storage.getStorage(STORAGE.KISSES);

  if(kisses === null) {
    kisses = 0;
  }

  player.setStorage(STORAGE.KISS, 1);
  player.setStorage(STORAGE.KISSES, kisses + 1);

}

const BANSHEE_QUEST = new BansheeQuest();

export { BANSHEE_QUEST, REWARD, SEAL, STORAGE };
