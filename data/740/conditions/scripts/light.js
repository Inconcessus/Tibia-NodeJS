import CONST from "#const/constants.json" with { "type": "json" };
import { CreaturePropertyPacket } from "#network/protocol.js";

export const start = function(creature) {

  // Save a reference to the default outfit
  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
  creature.setLight(this.getTicks(), 0);
  creature.informSpectators(new CreaturePropertyPacket(creature.getId(), CONST.PROPERTY.LIGHT, creature.getLight()));

}

export const extend = function(creature, condition) {

  /*
   * Function onExtend
   * Callback fired on condition are extended
   */

  this.reset();
  this.setTicks(condition.getTicks());

  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
  creature.setLight(this.getTicks(), 0);
  creature.informSpectators(new CreaturePropertyPacket(creature.getId(), CONST.PROPERTY.LIGHT, creature.getLight()));

}

export const expire = function(creature) {

  /*
   * Function onExpire
   * Callback fired on condition expire
   */

  creature.setLight(0, 0);
  creature.informSpectators(new CreaturePropertyPacket(creature.getId(), CONST.PROPERTY.LIGHT, creature.getLight()));

}

export const tick = function(creature) {

  /*
   * Function onTick
   * Callback fired every condition tick
   */

  creature.setLight(this.getTicks(), 0);
  creature.informSpectators(new CreaturePropertyPacket(creature.getId(), CONST.PROPERTY.LIGHT, creature.getLight()));

}

// Cancellation restores the same state as natural expiry
export const remove = expire;
