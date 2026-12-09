import CONST from "#const/constants.json" with { "type": "json" };

import { MONSTER } from "#data/monsters/definitions.js";
import { BANSHEE_QUEST, SEAL } from "#data/player-storage/quests/banshee.js";
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { Damage, DAMAGE } from "#combat/damage.js";

export function enter(trigger, player) {

  /*
   * enter
   * Sends the player into the hidden seal's chamber and springs its guardians on the first visit
   */

  if(!(player instanceof Player)) {
    return false;
  }

  // Already completed: the flame throws the player back one tile west and burns them
  if(BANSHEE_QUEST.hasPassedSeal(player, SEAL.HIDDEN)) {
    let destination = trigger.getPosition().west();
    gameServer.world.creatureHandler.teleportCreature(player, destination);
    gameServer.world.sendMagicEffect(destination, CONST.EFFECT.MAGIC.DRAWBLOOD);
    gameServer.world.combatHandler.applyDamage(null, player, new Damage(55, DAMAGE.FIRE));
    return false;
  }

  gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  gameServer.world.creatureHandler.teleportCreature(player, new Position(32266, 31849, 0));
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

  // The guardians waiting at the back of the chamber
  gameServer.world.creatureHandler.spawnMonster(MONSTER.GHOST, new Position(32276, 31902, 2));
  gameServer.world.creatureHandler.spawnMonster(MONSTER.GHOST, new Position(32274, 31902, 2));
  gameServer.world.creatureHandler.spawnMonster(MONSTER.DEMON_SKELETON, new Position(32276, 31904, 2));

  BANSHEE_QUEST.passSeal(player, SEAL.HIDDEN);

  return true;

}
