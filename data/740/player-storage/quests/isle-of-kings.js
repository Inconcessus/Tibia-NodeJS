import { PLAYER_STORAGE } from "../identifiers.js";

const ITEM = Object.freeze({
  FAMILY_BROOCH: 2318,
  FUGIO_DIARY: 2325,
  BLESSED_ANKH: 2193
});

const PASSAGE = Object.freeze({
  NONE: 0,
  PERMISSION: 1,
  FRIEND: 2
});

const REWARD = Object.freeze({
  FUGIO_CORPSE: PLAYER_STORAGE.ISLE_OF_KINGS_FUGIO_CORPSE_REWARD,
  FAMILY_BROOCH: PLAYER_STORAGE.ISLE_OF_KINGS_FAMILY_BROOCH_REWARD
});

// Costello recognises his lost brother's hand from this exact diary text.
const FUGIO_DIARY = `<the text seems to be a mostly ruined diary of some sort, found on the body of a dead monk. Most passages make no sense at all to you>
... abbot still clueless abour my ...
...
After all those perils and puzzels I have located the throne of darkness at last. I will lead ...
...
... crypts and monsters ... found one of the caged demons that seem to be leached as a powersupply of some sort ...
...
... switches on the end of the scorpion path and the lair of the wicked web ...
... died but I could make it to the throne. My wards are holding the howling ghosts and spectres at bay for now and I prepare to unleash the powers of the throne ...
...
... still impossible! My wards are fading and the ancient spirits feel that they will soon claim another victory. I failed the brotherhood and will soon join the howling hords in their eternal torment and madness. ...
...
has stoped. I KNOW they are coming after me now. I can see the flickering of the shadows as they aproach. THEY ARE COMING`;

const IsleOfKings = function() {

  /*
   * Class IsleOfKings
   * The White Raven passage, trespass, and Brother Fugio quest state shared by the island's NPCs
   */

}

IsleOfKings.prototype.getPassage = function(player) {
  return player.storage.getStorage(PLAYER_STORAGE.ISLE_OF_KINGS_PASSAGE) ?? PASSAGE.NONE;
}

IsleOfKings.prototype.hasPassage = function(player) {
  return [ PASSAGE.PERMISSION, PASSAGE.FRIEND ].includes(this.getPassage(player));
}

IsleOfKings.prototype.grantPassage = function(player) {
  player.setStorage(PLAYER_STORAGE.ISLE_OF_KINGS_PASSAGE, PASSAGE.PERMISSION);
}

IsleOfKings.prototype.isDalbrectFriend = function(player) {
  return this.getPassage(player) === PASSAGE.FRIEND;
}

IsleOfKings.prototype.befriendDalbrect = function(player) {
  player.setStorage(PLAYER_STORAGE.ISLE_OF_KINGS_PASSAGE, PASSAGE.FRIEND);
}

IsleOfKings.prototype.isIntruder = function(player) {
  return (player.storage.getStorage(PLAYER_STORAGE.ISLE_OF_KINGS_INTRUSION) ?? 0) > 0;
}

IsleOfKings.prototype.markIntruder = function(player) {
  player.setStorage(PLAYER_STORAGE.ISLE_OF_KINGS_INTRUSION, 1);
}

IsleOfKings.prototype.absolve = function(player) {
  player.setStorage(PLAYER_STORAGE.ISLE_OF_KINGS_INTRUSION, 0);
}

IsleOfKings.prototype.getAbsolutionPrice = function(player) {

  let level = player.getLevel();

  return level < 20 ? 500 : level < 40 ? 1000 : level < 60 ? 5000 : 10000;

}

IsleOfKings.prototype.hasCatacombAccess = function(player) {
  return (player.storage.getStorage(PLAYER_STORAGE.ISLE_OF_KINGS_CATACOMBS) ?? 0) > 0;
}

IsleOfKings.prototype.openCatacombs = function(player) {
  player.setStorage(PLAYER_STORAGE.ISLE_OF_KINGS_CATACOMBS, 1);
  player.setStorage(PLAYER_STORAGE.ISLE_OF_KINGS_CATACOMBS_EXIT, 1);
}

IsleOfKings.prototype.canGrantPassage = function(player) {
  return player.storage.getStorage(PLAYER_STORAGE.ISLE_OF_KINGS_CATACOMBS) === 1
    && player.storage.getStorage(PLAYER_STORAGE.ISLE_OF_KINGS_CATACOMBS_EXIT) === 1;
}

IsleOfKings.prototype.hasReturnedFugioDiary = function(player) {
  return (player.storage.getStorage(PLAYER_STORAGE.ISLE_OF_KINGS_FUGIO_DIARY) ?? 0) > 0;
}

IsleOfKings.prototype.returnFugioDiary = function(player) {
  player.setStorage(PLAYER_STORAGE.ISLE_OF_KINGS_FUGIO_DIARY, 2);
}

const ISLE_OF_KINGS = new IsleOfKings();

export { FUGIO_DIARY, ISLE_OF_KINGS, ITEM, PASSAGE, REWARD };
