import CONST from "#const/constants.json" with { "type": "json" };

import { BANSHEE_QUEST, SEAL } from "#data/player-storage/quests/banshee.js";
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { Damage, DAMAGE } from "#combat/damage.js";

const POOL = 2016;

const EFFECT_POSITIONS = [
  new Position(32242, 31893, 1),
  new Position(32243, 31893, 1),
  new Position(32242, 31891, 1),
  new Position(32243, 31891, 1)
];

export function enter(trigger, player) {

  /*
   * enter
   * Grants the seal to a visitor who has spilled blood on the altar, and burns the rest
   */

  const OFFERING_POSITION = new Position(32243, 31892, 1);
  const DESTINATION = new Position(32261, 31849, 0);
  const FAIL_DESTINATION = new Position(32249, 31892, 1);

  if(!(player instanceof Player)) {
    return false;
  }

  // Already completed
  if(BANSHEE_QUEST.hasPassedSeal(player, SEAL.SACRIFICE)) {
    gameServer.world.creatureHandler.teleportCreatureEffect(player, FAIL_DESTINATION);
    return false;
  }

  // Blood has to have been spilled on the altar
  let blood = null;

  for(let item of gameServer.world.getTileFromWorldPosition(OFFERING_POSITION).getItems()) {
    if(item.getId() === POOL && item.getFluidType() === CONST.FLUID.BLOOD) {
      blood = item;
      break;
    }
  }

  if(blood === null) {
    gameServer.world.combatHandler.applyDamage(null, player, new Damage(55, DAMAGE.FIRE));
    gameServer.world.creatureHandler.teleportCreatureEffect(player, FAIL_DESTINATION);
    return false;
  }

  blood.remove();

  if(!gameServer.world.creatureHandler.teleportCreature(player, DESTINATION)) {
    return false;
  }

  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  BANSHEE_QUEST.passSeal(player, SEAL.SACRIFICE);

  return true;

}

export function add(trigger, thing) {

  /*
   * add
   * Draws the blood effect on the altar when blood is poured or dropped onto it
   */

  const FLUID_CONTAINER = 2006;

  // A splash carries its liquid in the fluid-type slot, not the stack count
  if(thing.getFluidType() !== CONST.FLUID.BLOOD) {
    return false;
  }

  // A dropped vial of blood becomes a splash on the floor: the replacement draws itself
  if(thing.getId() === FLUID_CONTAINER) {
    let pool = gameServer.database.createThing(POOL);
    pool.setFluidType(CONST.FLUID.BLOOD);
    return thing.replace(pool) !== null;
  }

  if(thing.getId() !== POOL) {
    return false;
  }

  for(let position of EFFECT_POSITIONS) {
    gameServer.world.sendMagicEffect(position, CONST.EFFECT.MAGIC.DRAWBLOOD);
  }

  return true;

}
