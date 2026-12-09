import CONST from "#const/constants.json" with { "type": "json" };

import { BANSHEE_QUEST, SEAL } from "#data/player-storage/quests/banshee.js";
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { Damage, DAMAGE } from "#combat/damage.js";

// Visitors still walking the true path: armed on the first tile, dropped by any wrong tile
const onPath = new WeakMap();

export function enterFirstTile(tile, player) {

  /*
   * enterFirstTile
   * Starts a run: from here the visitor keeps their footing until they stray
   */

  if(!(player instanceof Player)) {
    return false;
  }

  onPath.set(player, true);
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);

  return true;

}

export function enterCorrectTile(tile, player) {

  /*
   * enterCorrectTile
   * A correct step glows green and leaves the run untouched
   */

  if(!(player instanceof Player)) {
    return false;
  }

  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);

  return true;

}

export function enterRejectingTile(tile, player) {

  /*
   * enterRejectingTile
   * A wrong step forgets the run: the visitor has to return to the first tile
   */

  if(!(player instanceof Player)) {
    return false;
  }

  onPath.delete(player);
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);

  return true;

}

export function enterFlame(tile, player) {

  /*
   * enterFlame
   * Carries a visitor who kept to the true path to the reward, and turns everyone else away
   */

  const DESTINATION = new Position(32268, 31856, 0);
  const REJECTION_DESTINATION = new Position(32191, 31938, 1);

  if(!(player instanceof Player)) {
    return false;
  }

  // Already completed: the flame no longer opens, it just sends the visitor back out
  if(BANSHEE_QUEST.hasPassedSeal(player, SEAL.TRUE_PATH)) {
    gameServer.world.creatureHandler.teleportCreature(player, REJECTION_DESTINATION);
    gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
    return false;
  }

  // A visitor who strayed from the correct tiles is cast out and burned
  if(!onPath.has(player)) {
    gameServer.world.creatureHandler.teleportCreature(player, REJECTION_DESTINATION);
    gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);
    gameServer.world.combatHandler.applyDamage(null, player, new Damage(55, DAMAGE.FIRE));
    return false;
  }

  if(!gameServer.world.creatureHandler.teleportCreature(player, DESTINATION)) {
    return false;
  }

  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  BANSHEE_QUEST.passSeal(player, SEAL.TRUE_PATH);
  onPath.delete(player);

  return true;

}
