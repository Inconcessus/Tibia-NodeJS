import { PLAYER_STORAGE } from "../identifiers.js";

const FACTION = Object.freeze({
  MARID: 2,
  EFREET: 3
});

const STANDING = Object.freeze({
  NONE: 0,
  KNOWS_GREETING: 1
});

const MISSION = Object.freeze({
  MARID_COOKBOOK: PLAYER_STORAGE.DJINN_WAR_MARID_COOKBOOK,
  MARID_SPY_REPORT: PLAYER_STORAGE.DJINN_WAR_MARID_SPY_REPORT,
  RATA_MARI_REPORT: PLAYER_STORAGE.DJINN_WAR_RATA_MARI_REPORT,
  MARID_LAMP: PLAYER_STORAGE.DJINN_WAR_MARID_LAMP,
  ORC_KING_LAMP: PLAYER_STORAGE.DJINN_WAR_ORC_KING_LAMP,
  BAA_LEAL_CONTACT: PLAYER_STORAGE.DJINN_WAR_BAA_LEAL_CONTACT,
  EFREET_THIEF: PLAYER_STORAGE.DJINN_WAR_EFREET_THIEF,
  EFREET_TEAR: PLAYER_STORAGE.DJINN_WAR_EFREET_TEAR,
  EFREET_LAMP: PLAYER_STORAGE.DJINN_WAR_EFREET_LAMP
});

const SIMPLE_STAGE = Object.freeze({
  NOT_STARTED: 0,
  STARTED: 1,
  COMPLETE: 2
});

const THIEF = Object.freeze({
  NOT_STARTED: 0,
  SEARCHING: 1,
  FOUND: 2,
  COMPLETE: 3
});

const TEAR = Object.freeze({
  NOT_STARTED: 0,
  SEARCHING: 1,
  FOUND: 2,
  COMPLETE: 3
});

const LAMP = Object.freeze({
  NOT_STARTED: 0,
  SEARCHING: 1,
  PLACED: 2,
  COMPLETE: 3
});

const DjinnWar = function() {

  /*
   * Class DjinnWar
   * The allegiance the two djinn factions
   */

}

DjinnWar.prototype.getStanding = function(player) {

  /*
   * DjinnWar.getStanding
   * Returns how far the player got with the djinn: nothing, the word of greeting or a sworn faction
   */

  return player.storage.getStorage(PLAYER_STORAGE.DJINN_WAR_STANDING) ?? STANDING.NONE;

}

DjinnWar.prototype.learnGreeting = function(player) {

  /*
   * DjinnWar.learnGreeting
   * Records that the player knows the word of greeting, unless they already swore to a faction
   */

  if(this.getStanding(player) < FACTION.MARID) {
    player.setStorage(PLAYER_STORAGE.DJINN_WAR_STANDING, STANDING.KNOWS_GREETING);
  }

}

DjinnWar.prototype.getFaction = function(player) {

  /*
   * DjinnWar.getFaction
   * Returns the faction the player swore to, or null while they still serve nobody
   */

  let standing = this.getStanding(player);

  return standing === FACTION.MARID || standing === FACTION.EFREET ? standing : null;

}

DjinnWar.prototype.getMission = function(player, mission) {

  /*
   * DjinnWar.getMission
   * Returns the stage of a mission, zero when it never started
   */

  return player.storage.getStorage(mission) ?? 0;

}

DjinnWar.prototype.setMission = function(player, mission, stage) {

  /*
   * DjinnWar.setMission
   * Moves a mission to a stage
   */

  player.setStorage(mission, stage);

}

DjinnWar.prototype.getLampMission = function(faction) {

  /*
   * DjinnWar.getLampMission
   * Returns the final lamp mission of a faction
   */

  return faction === FACTION.MARID ? MISSION.MARID_LAMP : MISSION.EFREET_LAMP;

}

DjinnWar.prototype.hasLampMission = function(player, faction) {

  /*
   * DjinnWar.hasLampMission
   * Returns true when the faction sent the player to smuggle Fa'hradin's lamp into the enemy lord's chambers
   */

  return this.serves(player, faction) && this.getMission(player, this.getLampMission(faction)) >= LAMP.SEARCHING;

}

DjinnWar.prototype.isSeekingLamp = function(player) {

  /*
   * DjinnWar.isSeekingLamp
   * Returns true while either faction has sent the player after Fa'hradin's lamp
   */

  return this.getMission(player, MISSION.MARID_LAMP) === LAMP.SEARCHING
    || this.getMission(player, MISSION.EFREET_LAMP) === LAMP.SEARCHING;

}

DjinnWar.prototype.hasOrcKingLamp = function(player) {

  /*
   * DjinnWar.hasOrcKingLamp
   * Returns true once the Orc King handed the player his lamp
   */

  return this.getMission(player, MISSION.ORC_KING_LAMP) > SIMPLE_STAGE.NOT_STARTED;

}

DjinnWar.prototype.claimOrcKingLamp = function(player) {

  /*
   * DjinnWar.claimOrcKingLamp
   * Records that the Orc King handed the player his lamp
   */

  this.setMission(player, MISSION.ORC_KING_LAMP, SIMPLE_STAGE.STARTED);

}

DjinnWar.prototype.serves = function(player, faction) {

  /*
   * DjinnWar.serves
   * Returns true when the player swore to this faction
   */

  return this.getFaction(player) === faction;

}

DjinnWar.prototype.servesEnemy = function(player, faction) {

  /*
   * DjinnWar.servesEnemy
   * Returns true when the player already swore to the other side
   */

  let sworn = this.getFaction(player);

  if(sworn === null) {
    return false;
  }

  return sworn !== faction;

}

DjinnWar.prototype.join = function(player, faction) {

  /*
   * DjinnWar.join
   * Swears the player to a faction and puts them at the start of its errands
   */

  player.setStorage(PLAYER_STORAGE.DJINN_WAR_STANDING, faction);

}

DjinnWar.prototype.isTrusted = function(player, faction) {

  /*
   * DjinnWar.isTrusted
   * Returns true when the faction has paid the player and opened its stores to them
   */

  return this.getMission(player, this.getLampMission(faction)) === LAMP.COMPLETE;

}

const DJINN_WAR = new DjinnWar();

export { DJINN_WAR, FACTION, LAMP, MISSION, SIMPLE_STAGE, STANDING, TEAR, THIEF };
