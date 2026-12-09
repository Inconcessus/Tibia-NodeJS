import CONST from "#const/constants.json" with { "type": "json" };

import { BANSHEE_QUEST, SEAL } from "#data/player-storage/quests/banshee.js";
import { UNIQUE_ID } from "#data/unique/identifiers.js";
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { Damage, DAMAGE } from "#combat/damage.js";

const CAMPFIRE_UNLIT = 1421;
const CAMPFIRE_LIT = 1423;

const LEVER_UIDS = [
  UNIQUE_ID.CARLIN_BANSHEE_LOGIC_LEVER_1,
  UNIQUE_ID.CARLIN_BANSHEE_LOGIC_LEVER_2,
  UNIQUE_ID.CARLIN_BANSHEE_LOGIC_LEVER_3,
  UNIQUE_ID.CARLIN_BANSHEE_LOGIC_LEVER_4,
  UNIQUE_ID.CARLIN_BANSHEE_LOGIC_LEVER_5,
  UNIQUE_ID.CARLIN_BANSHEE_LOGIC_LEVER_6
];

const CAMPFIRE_POSITIONS = [
  new Position(32309, 31975, 2),
  new Position(32309, 31976, 2),
  new Position(32311, 31975, 2),
  new Position(32311, 31976, 2),
  new Position(32313, 31975, 2),
  new Position(32313, 31976, 2)
];

const SOLUTION = [
  CAMPFIRE_UNLIT,
  CAMPFIRE_UNLIT,
  CAMPFIRE_UNLIT,
  CAMPFIRE_UNLIT,
  CAMPFIRE_LIT,
  CAMPFIRE_LIT
];

export function useLever(player, item) {

  /*
   * useLever
   * Toggles the campfire that shares the lever's index between lit and unlit
   */

  const SWITCH_OFF = 1945;
  const SWITCH_ON = 1946;

  let index = LEVER_UIDS.indexOf(item.getUniqueId());
  let campfireTile = gameServer.world.getTileFromWorldPosition(CAMPFIRE_POSITIONS[index]);

  if(item.getId() === SWITCH_OFF && campfireTile.hasItem(CAMPFIRE_LIT)) {
    campfireTile.getItem(CAMPFIRE_LIT).transform(CAMPFIRE_UNLIT);
    item.transform(SWITCH_ON);
    return true;
  }

  if(item.getId() === SWITCH_ON && campfireTile.hasItem(CAMPFIRE_UNLIT)) {
    campfireTile.getItem(CAMPFIRE_UNLIT).transform(CAMPFIRE_LIT);
    item.transform(SWITCH_OFF);
    return true;
  }

  return false;

}

export function enter(trigger, player) {

  /*
   * enter
   * Grants the seal when every campfire matches the solution, and burns the player when one is wrong
   */

  const DESTINATION = new Position(32261, 31856, 0);
  const FAIL_DESTINATION = new Position(32311, 31977, 2);

  if(!(player instanceof Player)) {
    return false;
  }

  // Already completed
  if(BANSHEE_QUEST.hasPassedSeal(player, SEAL.LOGIC)) {
    gameServer.world.creatureHandler.teleportCreatureEffect(player, FAIL_DESTINATION);
    return false;
  }

  // Every campfire has to match the solution
  for(let [ index, position ] of CAMPFIRE_POSITIONS.entries()) {

    if(!gameServer.world.getTileFromWorldPosition(position).hasItem(SOLUTION[index])) {
      gameServer.world.combatHandler.applyDamage(null, player, new Damage(250, DAMAGE.FIRE));
      gameServer.world.creatureHandler.teleportCreatureEffect(player, FAIL_DESTINATION);
      return false;
    }

  }

  if(!gameServer.world.creatureHandler.teleportCreature(player, DESTINATION)) {
    return false;
  }

  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  BANSHEE_QUEST.passSeal(player, SEAL.LOGIC);

  return true;

}
