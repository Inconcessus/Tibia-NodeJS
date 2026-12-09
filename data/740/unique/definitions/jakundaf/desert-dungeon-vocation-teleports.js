import CONST from "#const/constants.json" with { "type": "json" };

import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { VOCATION } from "#player/vocation.js";
import { UNIQUE_ID } from "../../identifiers.js";

// Anyone of the wrong vocation is dropped back at the mouth of the dungeon
const REJECT_POSITION = new Position(32652, 32141, 4);

// Each pad admits one vocation; a promoted vocation still counts as its base
const VOCATION_TELEPORTS = new Map([
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_SORCERER_TELEPORT, VOCATION.SORCERER ],
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_DRUID_TELEPORT, VOCATION.DRUID ],
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_PALADIN_TELEPORT, VOCATION.PALADIN ],
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_KNIGHT_TELEPORT, VOCATION.KNIGHT ]
]);

export default function onTeleport(trigger, creature) {

  /*
   * onTeleport
   * Sends the matching vocation on to where the pad points and turns everyone else back
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let uniqueId = trigger.getUniqueId();

  if(!VOCATION_TELEPORTS.has(uniqueId)) {
    return false;
  }

  let required = VOCATION_TELEPORTS.get(uniqueId);

  // Where the pad points is the reward for the right vocation; the rest are sent back
  let destination = trigger.getDestination();

  if(!creature.getVocation().isBaseVocation(required)) {
    destination = REJECT_POSITION;
  }

  if(destination === null) {
    return false;
  }

  if(!gameServer.world.creatureHandler.teleportCreature(creature, destination)) {
    return false;
  }

  gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

  return true;

}
