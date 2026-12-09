import { PLAYER_STORAGE } from "../identifiers.js";

// The thirteen colours the Riddler accepts, and the only ones the mad mage in the prison recognises
const COLOURS = Object.freeze([
  "red", "blue", "black", "white", "orange", "green", "yellow",
  "brown", "violet", "pink", "silver", "gold", "grey"
]);

// What one plus one makes. Which of the four it is, is decided the first time the mad mage teaches
const MATHEMAGICS_NUMBERS = Object.freeze([ 49, 94, 13, 1 ]);

const HUGO = Object.freeze({
  UNKNOWN: 0,
  HEARD_MYTH: 1,
  HEARD_CRUNORS_CARESS: 2,
  FOUND_FOOTNOTE: 3,
  FOUND_STABLE: 4
});

const REWARD = Object.freeze({
  KEY: PLAYER_STORAGE.KAZORDOON_PARADOX_KEY_REWARD,
  PHOENIX_EGG: PLAYER_STORAGE.KAZORDOON_PARADOX_PHOENIX_EGG_REWARD,
  PLATINUM: PLAYER_STORAGE.KAZORDOON_PARADOX_PLATINUM_REWARD,
  TALON: PLAYER_STORAGE.KAZORDOON_PARADOX_TALON_REWARD,
  WOODEN_WAND: PLAYER_STORAGE.KAZORDOON_PARADOX_WOODEN_WAND_REWARD
});

const REWARD_STATE = Object.freeze({
  DESTROYED: 0,
  CLAIMED: 1
});

const KazordoonParadox = function() {

  /*
   * Class KazordoonParadox
   * The two answers the Riddler's seal of madness asks for, which only the mad mage in the minotaur
   * prison can put in a visitor's head
   */

}

KazordoonParadox.prototype.isColour = function(input) {

  /*
   * KazordoonParadox.isColour
   * Returns true when the word is one of the colours this quest knows about
   */

  return COLOURS.includes(input);

}

KazordoonParadox.prototype.getHugoMyth = function(player) {
  return player.storage.getStorage(PLAYER_STORAGE.KAZORDOON_HUGO_MYTH) ?? HUGO.UNKNOWN;
}

KazordoonParadox.prototype.learnHugoMyth = function(player) {

  if(this.getHugoMyth(player) < HUGO.HEARD_MYTH) {
    player.setStorage(PLAYER_STORAGE.KAZORDOON_HUGO_MYTH, HUGO.HEARD_MYTH);
  }

}

KazordoonParadox.prototype.advanceHugoMyth = function(player, expectedStage) {

  if(this.getHugoMyth(player) !== expectedStage) {
    return false;
  }

  player.setStorage(PLAYER_STORAGE.KAZORDOON_HUGO_MYTH, expectedStage + 1);
  return true;

}

KazordoonParadox.prototype.knowsHugoAnswer = function(player) {
  return this.getHugoMyth(player) === HUGO.FOUND_STABLE;
}

KazordoonParadox.prototype.isTestStarted = function(player) {
  return (player.storage.getStorage(PLAYER_STORAGE.KAZORDOON_PARADOX_TEST) ?? 0) === 1;
}

KazordoonParadox.prototype.startTest = function(player) {
  player.setStorage(PLAYER_STORAGE.KAZORDOON_PARADOX_TEST, 1);
}

KazordoonParadox.prototype.resetTest = function(player) {
  player.setStorage(PLAYER_STORAGE.KAZORDOON_PARADOX_TEST, 0);
}

KazordoonParadox.prototype.hasClaimedReward = function(player, reward) {
  return player.storage.getStorage(reward) === REWARD_STATE.CLAIMED;
}

KazordoonParadox.prototype.hasResolvedReward = function(player, reward) {
  return player.storage.getStorage(reward) !== null;
}

KazordoonParadox.prototype.destroyReward = function(player, reward) {
  player.setStorage(reward, REWARD_STATE.DESTROYED);
}

KazordoonParadox.prototype.getColour = function(player) {

  /*
   * KazordoonParadox.getColour
   * Returns the colour the player named to the Riddler, or null while they never named one
   */

  let value = player.storage.getStorage(PLAYER_STORAGE.KAZORDOON_PARADOX_FAVOURITE_COLOUR);

  if(value === null) {
    return null;
  }

  return COLOURS[value - 1];

}

KazordoonParadox.prototype.setColour = function(player, colour) {

  /*
   * KazordoonParadox.setColour
   * Remembers the colour, which the player is then held to everywhere else
   */

  let index = COLOURS.indexOf(colour);

  if(index === -1) {
    return false;
  }

  player.setStorage(PLAYER_STORAGE.KAZORDOON_PARADOX_FAVOURITE_COLOUR, index + 1);
  return true;

}

KazordoonParadox.prototype.knowsMathemagics = function(player) {

  /*
   * KazordoonParadox.knowsMathemagics
   * Returns true when the mad mage already taught this player what one plus one makes
   */

  return this.getNumber(player) !== null;

}

KazordoonParadox.prototype.getNumber = function(player) {

  /*
   * KazordoonParadox.getNumber
   * Returns the number this player was taught, or null while nobody taught them
   */

  let value = player.storage.getStorage(PLAYER_STORAGE.KAZORDOON_PARADOX_MATHEMAGICS_NUMBER);

  if(value === null) {
    return null;
  }

  return MATHEMAGICS_NUMBERS[value - 1] ?? null;

}

KazordoonParadox.prototype.teach = function(player) {

  /*
   * KazordoonParadox.teach
   * Picks one of the four numbers for a player who has none yet: the source rolls it the moment the
   * lesson starts, and the Riddler holds them to it forever after
   */

  let taught = this.getNumber(player);

  if(taught !== null) {
    return taught;
  }

  let index = Math.floor(Math.random() * MATHEMAGICS_NUMBERS.length);
  let number = MATHEMAGICS_NUMBERS[index];
  player.setStorage(PLAYER_STORAGE.KAZORDOON_PARADOX_MATHEMAGICS_NUMBER, index + 1);

  return number;

}

const KAZORDOON_PARADOX = new KazordoonParadox();

export { COLOURS, HUGO, KAZORDOON_PARADOX, REWARD };
