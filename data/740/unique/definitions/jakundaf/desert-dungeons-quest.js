import CONST from "#const/constants.json" with { "type": "json" };
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Position } from "#core/position.js";
import { VOCATION } from "#player/vocation.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  GREEN_BAG: 1991,
  PLATINUM_COIN: 2152,
  MAGIC_LIGHT_WAND: 2162,
  SPELLBOOK: 2175,
  ANKH: 2193,
  PROTECTION_AMULET: 2200,
  RING_OF_HEALING: 2214,
  SWORD: 2376,
  CROSSBOW: 2455,
  APPLE: 2674
});

const RITUAL = Object.freeze([
  Object.freeze({
    vocation: VOCATION.SORCERER,
    itemId: ITEM_ID.SPELLBOOK,
    playerPosition: new Position(32677, 32089, 7),
    destinationPosition: new Position(32671, 32069, 7),
    itemPosition: new Position(32679, 32089, 7)
  }),
  Object.freeze({
    vocation: VOCATION.DRUID,
    itemId: ITEM_ID.APPLE,
    playerPosition: new Position(32669, 32089, 7),
    destinationPosition: new Position(32672, 32069, 7),
    itemPosition: new Position(32667, 32089, 7)
  }),
  Object.freeze({
    vocation: VOCATION.PALADIN,
    itemId: ITEM_ID.CROSSBOW,
    playerPosition: new Position(32673, 32085, 7),
    destinationPosition: new Position(32671, 32070, 7),
    itemPosition: new Position(32673, 32083, 7)
  }),
  Object.freeze({
    vocation: VOCATION.KNIGHT,
    itemId: ITEM_ID.SWORD,
    playerPosition: new Position(32673, 32093, 7),
    destinationPosition: new Position(32672, 32070, 7),
    itemPosition: new Position(32673, 32094, 7)
  })
]);

export default function onUse(player, item) {

  switch(item.getUniqueId()) {
    case UNIQUE_ID.JAKUNDAF_DESERT_DUNGEONS_PLATINUM_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.JAKUNDAF_DESERT_DUNGEONS_PLATINUM_REWARD, { id: ITEM_ID.PLATINUM_COIN, count: 100 });
    case UNIQUE_ID.JAKUNDAF_DESERT_DUNGEONS_GREEN_BAG_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.JAKUNDAF_DESERT_DUNGEONS_GREEN_BAG_REWARD,
        { id: ITEM_ID.GREEN_BAG, items: [ { id: ITEM_ID.PROTECTION_AMULET }, { id: ITEM_ID.RING_OF_HEALING }, { id: ITEM_ID.MAGIC_LIGHT_WAND }, { id: ITEM_ID.ANKH } ] }
      );
    case UNIQUE_ID.JAKUNDAF_DESERT_DUNGEONS_LEVER:
      break;
    default:
      return false;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON) {
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  if(item.getId() !== ITEM_ID.SWITCH_OFF) {
    return false;
  }

  let participants = new Array();

  for(let configuration of RITUAL) {

    let playerTile = gameServer.world.getTileFromWorldPosition(configuration.playerPosition);
    let itemTile = gameServer.world.getTileFromWorldPosition(configuration.itemPosition);
    let destinationTile = gameServer.world.getTileFromWorldPosition(configuration.destinationPosition);

    let participant = playerTile.getPlayer();

    if(participant === null) {
      return false;
    }

    if(participant.getVocation().getBaseVocation() !== configuration.vocation) {
      return false;
    }

    if(!itemTile.hasItem(configuration.itemId)) {
      return false;
    }

    if(participant.isMoving()) {
      return false;
    }

    if(gameServer.world.lattice.findDestination(participant, destinationTile) === null) {
      return false;
    }

    participants.push({ participant, itemTile, configuration });

  }

  for(let { itemTile, configuration } of participants) {
    if(!itemTile.removeItem(configuration.itemId, 1)) {
      return false;
    }
  }

  for(let { configuration } of participants) {
    gameServer.world.sendMagicEffect(configuration.playerPosition, CONST.EFFECT.MAGIC.POFF);
  }

  for(let { participant, configuration } of participants) {
    if(!gameServer.world.creatureHandler.teleportCreature(participant, configuration.destinationPosition)) {
      return false;
    }
  }

  for(let { configuration } of participants) {
    gameServer.world.sendMagicEffect(configuration.destinationPosition, CONST.EFFECT.MAGIC.TELEPORT);
  }

  item.transform(ITEM_ID.SWITCH_ON);
  return true;

}
