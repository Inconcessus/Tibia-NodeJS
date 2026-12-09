import CONST from "#const/constants.json" with { "type": "json" };

import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../../identifiers.js";

const SCARAB_COIN = 2159;

/*
 * The coal basins at the mouth of the pharaohs' tombs. A traveller stands on the flame beside the
 * basin and throws a scarab coin into it, and the tomb carries them past its wall. A coin thrown by
 * anyone who is not standing on the flame is swallowed all the same.
 */
const TOMBS = new Map([
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_DIPTHRAH, {
    flame: new Position(33073, 32590, 2),
    destination: new Position(33080, 32588, 2)
  } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_RAHEMOS, {
    flame: new Position(33135, 32683, 3),
    destination: new Position(33130, 32683, 3)
  } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_MORGUTHIS, {
    flame: new Position(33234, 32692, 2),
    destination: new Position(33234, 32687, 2)
  } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_VASHRESAMUN, {
    flame: new Position(33276, 32553, 1),
    destination: new Position(33271, 32553, 1)
  } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_THALAS, {
    flame: new Position(33293, 32742, 2),
    destination: new Position(33299, 32742, 2)
  } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_OMRUC, {
    flame: new Position(33097, 32816, 2),
    destination: new Position(33093, 32824, 2)
  } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_MAHRDIS, {
    flame: new Position(33240, 32856, 2),
    destination: new Position(33246, 32850, 2)
  } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_ARKOTHEP, {
    flame: new Position(33162, 32831, 5),
    destination: new Position(33158, 32832, 5)
  } ]
]);

// The flame inside each tomb: stepping onto it carries the traveller out of the tomb
const EXITS = new Map([
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_DIPTHRAH, new Position(33131, 32566, 7) ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_RAHEMOS, new Position(33133, 32642, 7) ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_MORGUTHIS, new Position(33235, 32705, 7) ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_VASHRESAMUN, new Position(33206, 32577, 7) ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_THALAS, new Position(33280, 32744, 5) ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_OMRUC, new Position(33029, 32868, 7) ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_MAHRDIS, new Position(33255, 32836, 7) ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_ARKOTHEP, new Position(33157, 32834, 8) ]
]);

const getTravellers = function(position) {

  /*
   * getTravellers
   * Returns the players standing on the flame beside a basin
   */

  let tile = gameServer.world.getTileFromWorldPosition(position);

  let travellers = new Array();

  for(let creature of tile.getCreatures()) {
    if(creature instanceof Player) {
      travellers.push(creature);
    }
  }

  return travellers;

}

export function enterExit(trigger, creature) {

  /*
   * enterExit
   * The tomb's exit flame: stepping onto it carries a player out of the tomb
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  if(!EXITS.has(trigger.getUniqueId())) {
    return false;
  }

  gameServer.world.creatureHandler.teleportCreature(creature, EXITS.get(trigger.getUniqueId()));
  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

  return true;

}

export function add(trigger, thing) {

  /*
   * add
   * Takes the sacrifice a tomb asks for. Anything that is not a scarab coin is left lying in the
   * basin, and a coin is swallowed whether or not it buys anyone a journey
   */

  if(!TOMBS.has(trigger.getUniqueId()) || thing.getId() !== SCARAB_COIN) {
    return false;
  }

  let tomb = TOMBS.get(trigger.getUniqueId());

  let travellers = getTravellers(tomb.flame);

  thing.remove();
  gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);

  // The coin is lost on whoever was not standing in the flame when they threw it
  if(travellers.length === 0) {
    return true;
  }

  for(let traveller of travellers) {

    if(!gameServer.world.creatureHandler.teleportCreature(traveller, tomb.destination)) {
      continue;
    }

    gameServer.world.sendMagicEffect(tomb.flame, CONST.EFFECT.MAGIC.TELEPORT);
    gameServer.world.sendMagicEffect(traveller.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

  }

  return true;

}
