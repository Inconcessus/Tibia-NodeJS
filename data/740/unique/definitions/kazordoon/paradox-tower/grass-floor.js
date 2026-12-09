import CONST from "#const/constants.json" with { "type": "json" };

import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

const STONE = 1304;
const STAIRS = 1385;

const STAIRS_POSITION = new Position(32478, 31902, 8);

// The mad mage only opens the way up while both patches of his jungle grass still stand
const GRASS_POSITIONS = [
  new Position(32479, 31920, 8),
  new Position(32478, 31920, 8)
];

const hasJungleGrass = function(position) {

  /*
   * hasJungleGrass
   * Returns true while the patch of jungle grass at a position still stands
   */

  const JUNGLE_GRASS = 2782;

  return gameServer.world.getTileFromWorldPosition(position).hasItem(JUNGLE_GRASS);

}

export function enter(trigger, player) {

  /*
   * enter
   * While both jungle patches stand, the stone in the middle of the hall grinds open into stairs
   */

  if(!(player instanceof Player)) {
    return false;
  }

  for(let position of GRASS_POSITIONS) {
    if(!hasJungleGrass(position)) {
      return true;
    }
  }

  let stone = gameServer.world.getTileFromWorldPosition(STAIRS_POSITION).getItem(STONE);

  if(stone === null) {
    return true;
  }

  stone.transform(STAIRS);
  gameServer.world.sendMagicEffect(STAIRS_POSITION, CONST.EFFECT.MAGIC.POFF);

  return true;

}

export function reset(trigger, player) {

  /*
   * reset
   * Stepping on the switch above grinds the stairs shut, rolling the stone back over the way up
   */

  if(!(player instanceof Player)) {
    return false;
  }

  let stairs = gameServer.world.getTileFromWorldPosition(STAIRS_POSITION).getItem(STAIRS);

  if(stairs === null) {
    return true;
  }

  stairs.transform(STONE);
  gameServer.world.sendMagicEffect(STAIRS_POSITION, CONST.EFFECT.MAGIC.POFF);

  return true;

}
