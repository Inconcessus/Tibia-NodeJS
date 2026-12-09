import CONST from "#const/constants.json" with { "type": "json" };

import { BANSHEE_QUEST, SEAL } from "#data/player-storage/quests/banshee.js";
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { Damage, DAMAGE } from "#combat/damage.js";

// The white and black pearl and the pedestals they have to rest on
const PEARL_OFFERINGS = new Array(
  { "position": new Position(32173, 31871, 0), "itemId": 2143 },
  { "position": new Position(32180, 31871, 0), "itemId": 2144 }
);

export function enterFlame(trigger, player) {

  /*
   * enterFlame
   * Grants the seal and carries the player through the flame
   */

  if(!(player instanceof Player)) {
    return false;
  }

  // Already completed: the flame throws the player back one tile south and poisons them
  if(BANSHEE_QUEST.hasPassedSeal(player, SEAL.PLAGUE)) {
    let destination = trigger.getPosition().south();
    gameServer.world.creatureHandler.teleportCreature(player, destination);
    gameServer.world.sendMagicEffect(destination, CONST.EFFECT.MAGIC.DRAWBLOOD);
    gameServer.world.combatHandler.applyDamage(null, player, new Damage(155, DAMAGE.POISON));
    return false;
  }

  gameServer.world.creatureHandler.teleportCreature(player, new Position(32272, 31849, 0));
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  BANSHEE_QUEST.passSeal(player, SEAL.PLAGUE);

  return true;

}

export function enterPearlTile(trigger, player) {

  /*
   * enterPearlTile
   * Consumes both pearls to open the way forward, or burns a player who tries it with one missing
   */

  if(!(player instanceof Player)) {
    return false;
  }

  let pedestals = new Array();

  // Every pearl has to be lying on its pedestal
  for(let offering of PEARL_OFFERINGS) {

    let tile = gameServer.world.getTileFromWorldPosition(offering.position);

    if(!tile.hasItem(offering.itemId)) {
      continue;
    }

    pedestals.push({ tile, offering });

  }

  // Both must be present
  if(pedestals.length < 2) {
    gameServer.world.combatHandler.applyDamage(null, player, new Damage(100, DAMAGE.FIRE));
    gameServer.world.creatureHandler.teleportCreature(player, player.getPosition().addVector(0, 2, 0));
    return false;
  }

  gameServer.world.creatureHandler.teleportCreature(player, player.getPosition().addVector(0, -6, 0));

  for(let { tile, offering } of pedestals) {
    tile.removeItem(offering.itemId, 1);
    gameServer.world.sendMagicEffect(offering.position, CONST.EFFECT.MAGIC.MAGIC_RED);
  }

  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

  return true;

}
