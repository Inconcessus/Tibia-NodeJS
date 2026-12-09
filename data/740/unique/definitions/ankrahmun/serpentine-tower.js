import CONST from "#const/constants.json" with { "type": "json" };
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  SANDSTONE_WALL: 1100,
  MAGIC_WALL: 1497
});

const MAGIC_WALL_POSITIONS = [
  new Position(33148, 32867, 6),
  new Position(33149, 32867, 6),
  new Position(33149, 32868, 6),
  new Position(33148, 32868, 6)
];

export function useTorch(player, item) {

  /*
   * useTorch
   * The first touch of the torch burns away the sandstone wall sealing the tower; afterwards the
   * wall is already gone, so the torch only sputters and nothing more happens
   */

  let effectPosition = new Position(33151, 32862, 8);
  let tile = gameServer.world.getTileFromWorldPosition(new Position(33151, 32866, 7));

  if(!tile.removeItem(ITEM_ID.SANDSTONE_WALL)) {
    gameServer.world.sendMagicEffect(effectPosition, CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  gameServer.world.sendMagicEffect(effectPosition, CONST.EFFECT.MAGIC.MAGIC_RED);

  return true;

}

export function useLever(player, item) {

  /*
   * useLever
   * Raises the four magic walls guarding the stair or lets them fall again, in step with the switch
   */

  let tiles = MAGIC_WALL_POSITIONS.map(position => gameServer.world.getTileFromWorldPosition(position));

  if(item.getId() === ITEM_ID.SWITCH_OFF) {
    for(let tile of tiles) {
      tile.removeItem(ITEM_ID.MAGIC_WALL);
    }
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON) {
    for(let tile of tiles) {
      if(!tile.hasItem(ITEM_ID.MAGIC_WALL)) {
        tile.addItem(ITEM_ID.MAGIC_WALL);
      }
    }
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}

export function usePearl(player, item) {

  /*
   * usePearl
   * The tower's treasure: a single white pearl, taken once
   */

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.ANKRAHMUN_SERPENTINE_TOWER_PEARL,
    { id: 2143 }
  );

}

export function teleport(trigger, creature) {

  /*
   * teleport
   * The tower teleporter carries a player on to the tower once the pot marks the way open; anyone
   * else, and anyone arriving before the pot is set, is turned aside to the neighbouring tile
   */

  let potTile = gameServer.world.getTileFromWorldPosition(new Position(33145, 32862, 8));

  let destination = new Position(33145, 32863, 8);

  if(creature instanceof Player && potTile.hasItem(2562)) {
    destination = new Position(33151, 32864, 8);
  }

  let from = trigger.getPosition();

  if(!gameServer.world.creatureHandler.teleportCreature(creature, destination)) {
    return false;
  }

  gameServer.world.sendMagicEffect(from, CONST.EFFECT.MAGIC.MAGIC_GREEN);
  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);

  return true;

}
