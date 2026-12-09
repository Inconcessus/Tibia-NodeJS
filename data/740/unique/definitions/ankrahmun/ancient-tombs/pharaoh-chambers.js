import CONST from "#const/constants.json" with { "type": "json" };

import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../../identifiers.js";

/*
 * The forcefield in each pharaoh's chamber. It carries the visitor out of the tomb, which is where
 * the map points it, unless they carry the token that pharaoh left behind and have not yet looted
 * his sarcophagus: then it carries them to the sarcophagus instead and eats the token on the way.
 */
const TOMBS = new Map([
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_MAHRDIS, { token: 2353, reward: PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_HELMET_ORNAMENT_REWARD, sarcophagus: new Position(33174, 32937, 0) } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_MORGUTHIS, { token: 2350, reward: PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_RIGHT_HORN_REWARD, sarcophagus: new Position(33182, 32715, 1) } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_RAHEMOS, { token: 2348, reward: PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_HELMET_PIECE_REWARD, sarcophagus: new Position(33051, 32777, 1) } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_THALAS, { token: 2351, reward: PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_GEM_HOLDER_REWARD, sarcophagus: new Position(33349, 32830, 1) } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_VASHRESAMUN, { token: 2349, reward: PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_LEFT_HORN_REWARD, sarcophagus: new Position(33146, 32666, 0) } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_DIPTHRAH, { token: 2354, reward: PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_DAMAGED_HELMET_REWARD, sarcophagus: new Position(33126, 32592, 0) } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_OMRUC, { token: 2352, reward: PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_HELMET_ADORNMENT_REWARD, sarcophagus: new Position(33178, 33016, 1) } ]
]);

export function teleport(trigger, creature) {

  /*
   * teleport
   * Reads what the visitor carries and picks the far end of the forcefield accordingly
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  if(!TOMBS.has(trigger.getUniqueId())) {
    return false;
  }

  let tomb = TOMBS.get(trigger.getUniqueId());

  // Where the map itself points: out of the tomb, the answer for anyone the sarcophagus does not admit
  let destination = trigger.getDestination();

  // The token, carried anywhere on the visitor, only opens a sarcophagus they have not looted yet
  let opensSarcophagus = creature.equipment.carriesItem(tomb.token) && creature.storage.getStorage(tomb.reward) === null;

  if(opensSarcophagus) {
    destination = tomb.sarcophagus;
  }

  if(destination === null) {
    return false;
  }

  if(!gameServer.world.creatureHandler.teleportCreature(creature, destination)) {
    return false;
  }

  // The token is given up at the door it opens, and only once the door has actually opened
  if(opensSarcophagus) {
    gameServer.world.exchangeSystem.takeCarriedItems(creature, tomb.token, 1);
  }

  gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

  return true;

}
