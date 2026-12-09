import CONST from "#const/constants.json" with { "type": "json" };

import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

const ALTARS = [
  new Position(32563, 31957, 14),
  new Position(32565, 31957, 14),
  new Position(32567, 31957, 14),
  new Position(32569, 31957, 14)
];

const getAltarSkull = function(position) {

  /*
   * getAltarSkull
   * Returns the skull lying on one sacrifical stone, or null while that stone is still bare
   */

  const SKULL = 2229;

  return gameServer.world.getTileFromWorldPosition(position).getItem(SKULL);

}

const getSacrifice = function() {

  /*
   * getSacrifice
   * Returns the four skulls the crossing asks for, or null while a single stone is missing one
   */

  let skulls = new Array();

  for(let position of ALTARS) {

    let skull = getAltarSkull(position);

    if(skull === null) {
      return null;
    }

    skulls.push(skull);

  }

  return skulls;

}

export function enter(trigger, player) {

  /*
   * enter
   * Carries whoever laid a skull on each of the four sacrifical stones, taking the four in payment
   */

  const POISON_FIELD = 1496;
  const TOWER_POSITION = new Position(32479, 31923, 8);

  if(!(player instanceof Player)) {
    return false;
  }

  let skulls = getSacrifice();

  if(skulls === null) {
    return false;
  }

  // The sacrifice is only eaten once the crossing has actually carried somebody
  if(!gameServer.world.creatureHandler.teleportCreatureEffect(player, TOWER_POSITION)) {
    return false;
  }

  // Each stone keeps a pool of poison where its skull was. The stones block, so lay the field
  // directly: createField refuses an occupied tile
  for(let skull of skulls) {
    let tile = skull.getParent();
    gameServer.world.sendMagicEffect(skull.getPosition(), CONST.EFFECT.MAGIC.HITAREA);
    skull.remove();
    tile.addMagicField(gameServer.database.createThing(POISON_FIELD));
  }

  gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.POFF);

  return true;

}
