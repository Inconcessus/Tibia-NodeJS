import { PLAYER_STORAGE } from "../identifiers.js";

const MISSION = Object.freeze({
  FOLDA_MAILBOX: PLAYER_STORAGE.POSTMAN_FOLDA_MAILBOX,
  BRASSACRES_BILL: PLAYER_STORAGE.POSTMAN_BRASSACRES_BILL,
  BONES: PLAYER_STORAGE.POSTMAN_BONES,
  DERMOT_PRESENT: PLAYER_STORAGE.POSTMAN_DERMOT_PRESENT,
  UNIFORMS: PLAYER_STORAGE.POSTMAN_UNIFORMS,
  WALDO_SEARCH: PLAYER_STORAGE.POSTMAN_WALDO_SEARCH,
  WALDO_HORN: PLAYER_STORAGE.POSTMAN_WALDO_HORN,
  SANTA_LETTERS: PLAYER_STORAGE.POSTMAN_SANTA_LETTERS,
  MARKWIN_LETTER: PLAYER_STORAGE.POSTMAN_MARKWIN_LETTER,
  SPECIAL_DELIVERY: PLAYER_STORAGE.POSTMAN_SPECIAL_DELIVERY
});

const MEASUREMENT = Object.freeze({
  BENJAMIN: PLAYER_STORAGE.POSTMAN_BENJAMIN_MEASUREMENTS,
  KROOX: PLAYER_STORAGE.POSTMAN_KROOX_MEASUREMENTS,
  DOVE: PLAYER_STORAGE.POSTMAN_DOVE_MEASUREMENTS,
  LIANE: PLAYER_STORAGE.POSTMAN_LIANE_MEASUREMENTS,
  OLRIK: PLAYER_STORAGE.POSTMAN_OLRIK_MEASUREMENTS,
  CHRYSTAL: PLAYER_STORAGE.POSTMAN_CHRYSTAL_MEASUREMENTS
});

const STAGE = Object.freeze({
  NOT_STARTED: 0,
  STARTED: 1,
  COMPLETE: 2
});

const PASSAGE = Object.freeze({
  NOT_STARTED: 0,
  BLUEBEAR_TO_CARLIN: 1,
  UZON_TO_EDRON: 2,
  SEAHORSE_TO_VENORE: 3,
  BRODROSCH_TO_CORMAYA: 4,
  COMPLETE: 5
});

const BILL = Object.freeze({
  NOT_STARTED: 0,
  ASKED: 1,
  EXPOSED: 2,
  BILLED: 3
});

const BONES = Object.freeze({
  NOT_STARTED: 0,
  STARTED: 1,
  COMPLETE: 21
});

const UNIFORM = Object.freeze({
  NOT_STARTED: 0,
  ASK_HUGO: 1,
  ASK_KEVIN_ABOUT_PATTERN: 2,
  ASK_TALPHION: 3,
  REPORT_TALPHION: 4,
  ASK_ELOISE: 5,
  REPORT_ELOISE: 6,
  TEST_NOODLES: 7,
  REPORT_NOODLES: 8,
  ORDER_FROM_HUGO: 9,
  COMPLETE: 10
});

const MEASUREMENTS = Object.freeze({
  NOT_STARTED: 0,
  STARTED: 1,
  COMPLETE: 7
});

// The titles the guild grants, which is what the source keeps in quest value 250
const RANK = Object.freeze({
  NONE: 0,
  ASSISTANT: 1,
  POSTMAN: 2,
  GRAND_POSTMAN: 3,
  SPECIAL_OPERATIONS: 4,
  ARCHPOSTMAN: 5
});

const Postman = function() {

  /*
   * Class Postman
   * The Postmasters Guild ranks and privileges shared by its NPCs
   */

}

Postman.prototype.getRank = function(player) {

  /*
   * Postman.getRank
   * The rank the guild gave the player: postman, grand postman, and upwards. Nobody is a RANK.NONE
   * member, so the value doubles as whether they are in the guild at all
   */

  let rank = player.storage.getStorage(PLAYER_STORAGE.POSTMAN_RANK);

  if(rank === null) {
    return RANK.NONE;
  }

  return rank;

}

Postman.prototype.isMember = function(player) {

  /*
   * Postman.isMember
   * Returns true when the guild took the player in for good
   */

  return this.getRank(player) > RANK.NONE;

}

Postman.prototype.isArchpostman = function(player) {

  /*
   * Postman.isArchpostman
   * The guild's highest title, which alone earns the run of the royal mailboxes in dangerous areas
   */

  return this.getRank(player) >= RANK.ARCHPOSTMAN;

}

Postman.prototype.hasPassageDiscount = function(player) {

  /*
   * Postman.hasPassageDiscount
   * The captains have an agreement with the guild, but only from grand postman upwards: an ordinary
   * postman pays the same fare as everybody else
   */

  return this.getRank(player) > RANK.POSTMAN;

}

Postman.prototype.getFareDiscount = function(player, fare) {

  /*
   * Postman.getFareDiscount
   * Applies the guild's negotiated discount to an eligible route for grand postmen and higher
   */

  // The reduction the guild negotiated on eligible ship and carpet routes
  const PASSAGE_DISCOUNT = 10;

  if(this.hasPassageDiscount(player)) {
    return fare - PASSAGE_DISCOUNT;
  }

  return fare;

}

Postman.prototype.enroll = function(player, rank = RANK.POSTMAN) {

  /*
   * Postman.enroll
   * Records the rank the guild granted, which is what all of its privileges answer to
   */

  player.setStorage(PLAYER_STORAGE.POSTMAN_RANK, rank);

}

Postman.prototype.getAvailableRank = function(player) {
  return player.storage.getStorage(PLAYER_STORAGE.POSTMAN_AVAILABLE_RANK) ?? RANK.NONE;
}

Postman.prototype.setAvailableRank = function(player, rank) {
  player.setStorage(PLAYER_STORAGE.POSTMAN_AVAILABLE_RANK, rank);
}

Postman.prototype.canAdvance = function(player) {
  return this.getRank(player) < this.getAvailableRank(player);
}

Postman.prototype.getMission = function(player, mission) {
  return player.storage.getStorage(mission) ?? STAGE.NOT_STARTED;
}

Postman.prototype.setMission = function(player, mission, stage) {
  player.setStorage(mission, stage);
}

Postman.prototype.startMission = function(player, mission) {
  this.setMission(player, mission, STAGE.STARTED);
}

Postman.prototype.completeMission = function(player, mission) {
  this.setMission(player, mission, STAGE.COMPLETE);
}

Postman.prototype.hasCompletedAllMissions = function(player) {
  return (player.storage.getStorage(PLAYER_STORAGE.POSTMAN_ALL_MISSIONS) ?? 0) > 0;
}

Postman.prototype.completeAllMissions = function(player) {
  player.setStorage(PLAYER_STORAGE.POSTMAN_ALL_MISSIONS, 1);
}

Postman.prototype.getNoodlesDislike = function(player) {
  return player.storage.getStorage(PLAYER_STORAGE.POSTMAN_NOODLES_DISLIKE) ?? 0;
}

Postman.prototype.setNoodlesDislike = function(player, dislike) {
  player.setStorage(PLAYER_STORAGE.POSTMAN_NOODLES_DISLIKE, dislike);
}

Postman.prototype.getPassage = function(player) {
  return player.storage.getStorage(PLAYER_STORAGE.POSTMAN_PASSAGES) ?? PASSAGE.NOT_STARTED;
}

Postman.prototype.startPassages = function(player) {
  player.setStorage(PLAYER_STORAGE.POSTMAN_PASSAGES, PASSAGE.BLUEBEAR_TO_CARLIN);
}

Postman.prototype.isAwaitingPassage = function(player, passage) {
  return this.getPassage(player) === passage;
}

Postman.prototype.completePassage = function(player, expectedProgress) {

  /*
   * Postman.completePassage
   * Advances the four-route inspection only when its routes are travelled in the source order.
   */

  if(!this.isAwaitingPassage(player, expectedProgress)) {
    return false;
  }

  player.setStorage(PLAYER_STORAGE.POSTMAN_PASSAGES, expectedProgress + 1);

  return true;

}

Postman.prototype.getMeasurements = function(player) {
  return player.storage.getStorage(PLAYER_STORAGE.POSTMAN_MEASUREMENTS) ?? MEASUREMENTS.NOT_STARTED;
}

Postman.prototype.startMeasurements = function(player) {
  player.setStorage(PLAYER_STORAGE.POSTMAN_MEASUREMENTS, MEASUREMENTS.STARTED);
}

Postman.prototype.hasStartedMeasurements = function(player) {
  return this.getMeasurements(player) > MEASUREMENTS.NOT_STARTED;
}

Postman.prototype.hasMeasurement = function(player, measurement) {
  return (player.storage.getStorage(measurement) ?? 0) > 0;
}

Postman.prototype.recordMeasurement = function(player, measurement) {

  if(this.hasMeasurement(player, measurement)) {
    return false;
  }

  player.setStorage(PLAYER_STORAGE.POSTMAN_MEASUREMENTS, this.getMeasurements(player) + 1);
  player.setStorage(measurement, 1);

  return true;

}

Postman.prototype.hasLokurReferral = function(player) {
  return (player.storage.getStorage(PLAYER_STORAGE.POSTMAN_LOKUR_MEASUREMENTS) ?? 0) > 0;
}

Postman.prototype.referToKroox = function(player) {
  player.setStorage(PLAYER_STORAGE.POSTMAN_LOKUR_MEASUREMENTS, 1);
}

const POSTMAN = new Postman();

export { BILL, BONES, MEASUREMENT, MEASUREMENTS, MISSION, PASSAGE, POSTMAN, RANK, STAGE, UNIFORM };
