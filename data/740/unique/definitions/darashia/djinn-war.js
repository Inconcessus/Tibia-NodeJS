import CONST from "#const/constants.json" with { "type": "json" };

import { UNIQUE_ID } from "../../identifiers.js";
import { DJINN_WAR, LAMP, MISSION, TEAR } from "#data/player-storage/quests/djinn-war.js";

const ITEM_ID = Object.freeze({ GEMMED_LAMP: 2344, PLACED_LAMP: 2356, TEAR_OF_DARAMAN: 2346 });

// Each sleeping lamp takes Fa'hradin's lamp on behalf of the side that wants its lord gone, set down beside it
const CHAMBERS = new Map([
  [ UNIQUE_ID.DJINN_WAR_MALOR_CHAMBER, {
    mission: MISSION.MARID_LAMP,
    direction: CONST.DIRECTION.SOUTH
  } ],
  [ UNIQUE_ID.DJINN_WAR_GABEL_CHAMBER, {
    mission: MISSION.EFREET_LAMP,
    direction: CONST.DIRECTION.EAST
  } ]
]);

export function useFountain(player, item) {

  /*
   * useFountain
   * Either basin of the Ashta'daramai fountain drops one tear of Daraman beside it for whoever steals it for Alesar
   */

  if(DJINN_WAR.getMission(player, MISSION.EFREET_TEAR) !== TEAR.SEARCHING) {
    return false;
  }

  let tear = gameServer.database.createThing(ITEM_ID.TEAR_OF_DARAMAN);

  if(!gameServer.world.addThing(item.getPosition().west(), tear)) {
    tear.cleanup();
    return false;
  }

  DJINN_WAR.setMission(player, MISSION.EFREET_TEAR, TEAR.FOUND);
  gameServer.world.sendMagicEffect(item.getPosition(), CONST.EFFECT.MAGIC.LOSEENERGY);

  return true;

}

export function useChamber(player, item) {

  /*
   * useChamber
   * Swaps the carried lamp for one set down beside the enemy lord's sleeping lamp
   */

  let chamber = CHAMBERS.get(item.getUniqueId());

  if(DJINN_WAR.getMission(player, chamber.mission) !== LAMP.SEARCHING) {
    return false;
  }

  if(!gameServer.world.exchangeSystem.takeCarriedItems(player, ITEM_ID.GEMMED_LAMP, 1)) {
    return false;
  }

  gameServer.world.sendMagicEffect(item.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);
  gameServer.world.addThing(item.getPosition().getPositionFromDirection(chamber.direction), gameServer.database.createThing(ITEM_ID.PLACED_LAMP));
  DJINN_WAR.setMission(player, chamber.mission, LAMP.PLACED);

  return true;

}
