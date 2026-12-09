import CONST from "#const/constants.json" with { "type": "json" };

import { MONSTER } from "#data/monsters/definitions.js";
import { BANSHEE_QUEST, SEAL } from "#data/player-storage/quests/banshee.js";
import { UNIQUE_ID } from "#data/unique/identifiers.js";
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { Damage, DAMAGE } from "#combat/damage.js";

const SWITCH_OFF = 1945;
const SWITCH_ON = 1946;
const COAL_BASIN_LIT = 1484;
const COAL_BASIN_UNLIT = 1485;

const LEVER_UIDS = [
  UNIQUE_ID.CARLIN_BANSHEE_DEMONRAGE_LEVER_2,
  UNIQUE_ID.CARLIN_BANSHEE_DEMONRAGE_LEVER_4,
  UNIQUE_ID.CARLIN_BANSHEE_DEMONRAGE_LEVER_3,
  UNIQUE_ID.CARLIN_BANSHEE_DEMONRAGE_LEVER_1,
  UNIQUE_ID.CARLIN_BANSHEE_DEMONRAGE_LEVER_5
];

const SWITCH_POSITIONS = [
  new Position(32220, 31846, 0),
  new Position(32220, 31845, 0),
  new Position(32220, 31844, 0),
  new Position(32220, 31843, 0),
  new Position(32220, 31842, 0)
];

const BASIN_POSITIONS = [
  new Position(32214, 31850, 0),
  new Position(32215, 31850, 0),
  new Position(32216, 31850, 0)
];

const EFFECT_POSITIONS = new Array(
  [
    new Position(32217, 31845, 1), new Position(32218, 31845, 1),
    new Position(32219, 31845, 1), new Position(32220, 31845, 1),
    new Position(32217, 31843, 1), new Position(32218, 31842, 1),
    new Position(32219, 31841, 1)
  ],
  [
    new Position(32217, 31844, 1), new Position(32218, 31844, 1),
    new Position(32219, 31843, 1), new Position(32220, 31845, 1),
    new Position(32219, 31845, 1)
  ],
  [
    new Position(32217, 31842, 1), new Position(32219, 31843, 1),
    new Position(32219, 31845, 1), new Position(32218, 31844, 1),
    new Position(32217, 31844, 1), new Position(32217, 31845, 1)
  ],
  [
    new Position(32217, 31845, 1), new Position(32218, 31846, 1),
    new Position(32218, 31844, 1), new Position(32219, 31845, 1),
    new Position(32220, 31846, 1)
  ],
  [
    new Position(32219, 31841, 1), new Position(32219, 31842, 1),
    new Position(32219, 31846, 1), new Position(32217, 31843, 1),
    new Position(32217, 31844, 1), new Position(32217, 31845, 1),
    new Position(32218, 31843, 1), new Position(32218, 31845, 1)
  ]
);

let sequence = 0;

export function useLever(player, item) {

  /*
   * useLever
   * Advances the lever sequence, burning anyone who pulls out of order and lighting the basins last
   */

  let effectPosition = item.getPosition();

  // Pulled out of order: the whole sequence has to be started again
  if(item.getUniqueId() !== LEVER_UIDS[sequence]) {
    gameServer.world.combatHandler.applyDamage(null, player, new Damage(170, DAMAGE.FIRE));
    gameServer.world.sendMagicEffect(effectPosition, CONST.EFFECT.MAGIC.ENERGYHIT);
    return true;
  }

  item.transform(SWITCH_OFF);
  gameServer.world.sendMagicEffect(effectPosition, CONST.EFFECT.MAGIC.MAGIC_BLUE);

  for(let position of EFFECT_POSITIONS[sequence]) {
    gameServer.world.sendMagicEffect(position, CONST.EFFECT.MAGIC.ENERGYHIT);
  }

  sequence++;

  if(sequence !== LEVER_UIDS.length) {
    return true;
  }

  // The last lever lights the basins
  for(let position of BASIN_POSITIONS) {

    let basin = gameServer.world.getTileFromWorldPosition(position).getItem(COAL_BASIN_UNLIT);

    if(basin !== null) {
      basin.transform(COAL_BASIN_LIT);
    }

  }

  return true;

}

export function enterFlame(trigger, player) {

  /*
   * enterFlame
   * Grants the seal once every lever is pulled in order, and puts the room back the way it was found
   */

  const DESTINATION = new Position(32271, 31857, 0);
  const FAIL_DESTINATION = new Position(32215, 31848, 0);

  if(!(player instanceof Player)) {
    return false;
  }

  // Already completed
  if(BANSHEE_QUEST.hasPassedSeal(player, SEAL.DEMONRAGE)) {
    gameServer.world.creatureHandler.teleportCreatureEffect(player, FAIL_DESTINATION);
    return false;
  }

  // The levers were never finished
  if(sequence !== LEVER_UIDS.length) {
    gameServer.world.creatureHandler.teleportCreatureEffect(player, FAIL_DESTINATION);
    gameServer.world.combatHandler.applyDamage(null, player, new Damage(55, DAMAGE.FIRE));
    return false;
  }

  gameServer.world.creatureHandler.teleportCreature(player, DESTINATION);
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  BANSHEE_QUEST.passSeal(player, SEAL.DEMONRAGE);
  sequence = 0;

  // Put the basins back out
  for(let position of BASIN_POSITIONS) {

    let basin = gameServer.world.getTileFromWorldPosition(position).getItem(COAL_BASIN_LIT);

    if(basin !== null) {
      basin.transform(COAL_BASIN_UNLIT);
    }

  }

  // Reset the levers
  for(let position of SWITCH_POSITIONS) {

    let lever = gameServer.world.getTileFromWorldPosition(position).getItem(SWITCH_OFF);

    if(lever !== null) {
      lever.transform(SWITCH_ON);
    }

  }

  return true;

}

export function enterWarlockTile(trigger, player) {

  /*
   * enterWarlockTile
   * Summons the warlock ambush the first time a player crosses the tile
   */

  if(!(player instanceof Player)) {
    return false;
  }

  // Already completed
  if(BANSHEE_QUEST.hasSummonedDemonrageWarlocks(player)) {
    return true;
  }

  BANSHEE_QUEST.markDemonrageWarlocksSummoned(player);
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);
  gameServer.world.creatureHandler.spawnMonster(MONSTER.WARLOCK, new Position(32215, 31835, 0));
  gameServer.world.creatureHandler.spawnMonster(MONSTER.WARLOCK, new Position(32215, 31840, 0));

  return true;

}
