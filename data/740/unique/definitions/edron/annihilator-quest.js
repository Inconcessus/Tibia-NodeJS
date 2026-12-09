import CONST from "#const/constants.json" with { "type": "json" };

import { MONSTER } from "#data/monsters/definitions.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  PRESENT: 1990,
  ANNIHILATION_BEAR: 2326,
  MAGIC_SWORD: 2400,
  STONECUTTER_AXE: 2431,
  DEMON_ARMOR: 2494
});

const SETUP_POSITIONS = [
  new Position(33222, 31671, 2),
  new Position(33223, 31671, 2),
  new Position(33224, 31671, 2),
  new Position(33225, 31671, 2)
];

const DESTINATION_POSITIONS = [
  new Position(33219, 31659, 2),
  new Position(33220, 31659, 2),
  new Position(33221, 31659, 2),
  new Position(33222, 31659, 2)
];

const DEMON_POSITIONS = [
  new Position(33219, 31657, 2),
  new Position(33221, 31657, 2),
  new Position(33220, 31661, 2),
  new Position(33222, 31661, 2),
  new Position(33223, 31659, 2),
  new Position(33224, 31659, 2)
];

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the one annihilator reward, and works the lever that teleports the team in to the demons
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.EDRON_ANNIHILATOR_DEMON_ARMOR_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_ANNIHILATOR_REWARD,
        { id: ITEM_ID.DEMON_ARMOR }
      );
    case UNIQUE_ID.EDRON_ANNIHILATOR_MAGIC_SWORD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_ANNIHILATOR_REWARD,
        { id: ITEM_ID.MAGIC_SWORD }
      );
    case UNIQUE_ID.EDRON_ANNIHILATOR_STONECUTTER_AXE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_ANNIHILATOR_REWARD,
        { id: ITEM_ID.STONECUTTER_AXE }
      );
    case UNIQUE_ID.EDRON_ANNIHILATOR_BEAR_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_ANNIHILATOR_REWARD,
        {
          id: ITEM_ID.PRESENT,
          items: [ { id: ITEM_ID.ANNIHILATION_BEAR } ]
        }
      );
    case UNIQUE_ID.EDRON_ANNIHILATOR_LEVER:
      break;
    default:
      return false;
  }

  if(item.getId() !== ITEM_ID.SWITCH_OFF) {
    return false;
  }

  let team = new Array();

  for(let position of SETUP_POSITIONS) {
    let member = gameServer.world.getTileFromWorldPosition(position).getPlayer();

    if(member === null) {
      return false;
    }

    team.push(member);
  }

  // Spawn demons
  for(let position of DEMON_POSITIONS) {
    gameServer.world.creatureHandler.spawnMonster(MONSTER.DEMON, position);
  }

  // Teleport
  for(let index = 0; index < team.length; index++) {
    gameServer.world.sendMagicEffect(SETUP_POSITIONS[index], CONST.EFFECT.MAGIC.POFF);
    gameServer.world.creatureHandler.teleportCreature(team[index], DESTINATION_POSITIONS[index]);
    gameServer.world.sendMagicEffect(DESTINATION_POSITIONS[index], CONST.EFFECT.MAGIC.TELEPORT);
  }

  item.transform(ITEM_ID.SWITCH_ON);
  return true;

}

export function leave(trigger, creature) {

  /*
   * leave
   * The reward room's forcefield carries a player out and marks the quest done, sealing the lever room door
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let destination = trigger.getDestination();

  if(destination === null) {
    return false;
  }

  if(!gameServer.world.creatureHandler.teleportCreatureEffect(creature, destination)) {
    return false;
  }

  creature.setStorage(PLAYER_STORAGE.EDRON_ANNIHILATOR_COMPLETED, 1);
  return true;

}
