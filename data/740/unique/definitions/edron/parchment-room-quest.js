import CONST from "#const/constants.json" with { "type": "json" };
import { MONSTER } from "#data/monsters/definitions.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

import { Position } from "#core/position.js";

const ITEM_ID = Object.freeze({
  PARCHMENT: 1948,
  TRAP_PARCHMENT: 1953,
  BAG: 1987,
  GOLDEN_KEY: 2091,
  TALON: 2151,
  STEALTH_RING: 2165,
  SKULL: 2229,
  BONE: 2230
});

export function use(player, item) {

  /*
   * use
   * Hands out the parchment room coffin reward: a bag with the golden key and the trove around it
   */

  const COFFIN_KEY_ACTION_ID = 6010;

  switch(item.getUniqueId()) {
    case UNIQUE_ID.EDRON_PARCHMENT_ROOM_KEY_6010_COFFIN_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_PARCHMENT_ROOM_KEY_6010_COFFIN_REWARD,
        {
          id: ITEM_ID.BAG,
          items: [
            { id: ITEM_ID.GOLDEN_KEY, actionId: COFFIN_KEY_ACTION_ID },
            { id: ITEM_ID.BONE },
            { id: ITEM_ID.STEALTH_RING },
            { id: ITEM_ID.TALON, count: 2 },
            { id: ITEM_ID.SKULL }
          ]
        }
      );
    default:
      return false;
  }

}

export function remove(trigger, thing) {

  /*
   * remove
   * Taking the trap parchment off the pedestal springs the demon ambush, once
   */

  const DEMON_POSITIONS = new Array(
    new Position(33061, 31622, 0),
    new Position(33065, 31622, 0),
    new Position(33065, 31627, 0),
    new Position(33061, 31627, 0)
  );

  if(thing.getId() !== ITEM_ID.TRAP_PARCHMENT) {
    return false;
  }

  gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.HITBYFIRE);

  for(let position of DEMON_POSITIONS) {
    gameServer.world.creatureHandler.spawnMonster(MONSTER.DEMON, position);
  }

  // The trap springs once
  trigger.setUniqueId(null);

  return true;

}
