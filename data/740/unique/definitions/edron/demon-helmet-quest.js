import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  PRESSURE_WALL: 1050,
  BARRIER: 1355,
  TELEPORTER: 1387,
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  DEMON_HELMET: 2493,
  DEMON_SHIELD: 2520,
  STEEL_BOOTS: 2645
});

const BARRIER_POSITION = new Position(33314, 31592, 0);
const TELEPORTER_POSITION = new Position(33316, 31591, 0);
const DESTINATION_POSITION = new Position(33321, 31591, 1);
const PRESSURE_WALL_POSITIONS = Array.from(
  { length: 3 },
  (_, index) => new Position(33210 + index, 31630, 2)
);

const activeWallTriggers = new Set();

function hasPlayer(trigger) {

  /*
   * hasPlayer
   * True while any player still stands on the trigger tile
   */

  return Array.from(trigger.getCreatures()).some(creature => creature instanceof Player);

}

function restorePressureWallsWhenClear(trigger, creature) {

  /*
   * restorePressureWallsWhenClear
   * Puts the pressure walls back once no trigger tile holds a player any more
   */

  if(hasPlayer(trigger)) {
    trigger.once("exit", restorePressureWallsWhenClear);
    return;
  }

  activeWallTriggers.delete(trigger);

  if(Array.from(activeWallTriggers).some(hasPlayer)) {
    return;
  }

  // Movement removes the creature from its old tile before emitting exit. If it moved directly
  // onto the second pressure tile, its enter event follows immediately and the walls stay open.
  if(creature instanceof Player) {
    let destination = gameServer.world.getTileFromWorldPosition(creature.getPosition());

    if(destination.getUniqueId() === UNIQUE_ID.EDRON_DEMON_HELMET_WALL_TRIGGER) {
      return;
    }
  }

  for(let position of PRESSURE_WALL_POSITIONS) {
    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(!tile.hasItem(ITEM_ID.PRESSURE_WALL)) {
      tile.addItem(ITEM_ID.PRESSURE_WALL);
    }
  }

}

export function enterWallTrigger(trigger, creature) {

  /*
   * enterWallTrigger
   * Opens the pressure walls while a player stands on the trigger, rolling back a partial open
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let wallTiles = PRESSURE_WALL_POSITIONS.map(position => gameServer.world.getTileFromWorldPosition(position));
  let removedTiles = new Array();

  for(let tile of wallTiles) {
    if(!tile.hasItem(ITEM_ID.PRESSURE_WALL)) {
      continue;
    }

    if(tile.removeItem(ITEM_ID.PRESSURE_WALL)) {
      removedTiles.push(tile);
      continue;
    }

    for(let removedTile of removedTiles) {
      removedTile.addItem(ITEM_ID.PRESSURE_WALL);
    }

    return false;
  }

  if(!activeWallTriggers.has(trigger)) {
    activeWallTriggers.add(trigger);
    trigger.once("exit", restorePressureWallsWhenClear);
  }

  return true;

}

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the demon helmet rewards, and works the lever that swaps the barrier for a teleporter
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.EDRON_DEMON_HELMET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_DEMON_HELMET_REWARD,
        { id: ITEM_ID.DEMON_HELMET }
      );
    case UNIQUE_ID.EDRON_DEMON_SHIELD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_DEMON_SHIELD_REWARD,
        { id: ITEM_ID.DEMON_SHIELD }
      );
    case UNIQUE_ID.EDRON_STEEL_BOOTS_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_STEEL_BOOTS_REWARD,
        { id: ITEM_ID.STEEL_BOOTS }
      );
    case UNIQUE_ID.EDRON_DEMON_HELMET_LEVER:
      break;
    default:
      return false;
  }

  let barrierTile = gameServer.world.getTileFromWorldPosition(BARRIER_POSITION);
  let teleporterTile = gameServer.world.getTileFromWorldPosition(TELEPORTER_POSITION);
  let hasBarrier = barrierTile.hasItem(ITEM_ID.BARRIER);
  let hasTeleporter = teleporterTile.hasItem(ITEM_ID.TELEPORTER);

  if(item.getId() === ITEM_ID.SWITCH_OFF && hasBarrier && !hasTeleporter) {
    let teleporter = gameServer.database.createThing(ITEM_ID.TELEPORTER);
    teleporter.setDestination(DESTINATION_POSITION);

    if(!teleporterTile.addThing(teleporter)) {
      teleporter.cleanup();
      return false;
    }

    barrierTile.removeItem(ITEM_ID.BARRIER);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && !hasBarrier && hasTeleporter) {
    if(!barrierTile.addItem(ITEM_ID.BARRIER)) {
      return false;
    }

    teleporterTile.removeItem(ITEM_ID.TELEPORTER);
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}
