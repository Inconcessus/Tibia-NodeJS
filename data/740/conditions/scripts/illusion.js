import CONST from "#const/constants.json" with { "type": "json" };
import { Outfit } from "#player/outfit.js";
import { OutfitPacket } from "#network/protocol.js";

export const start = function(creature) {

  /*
   * start
   * Callback fired on condition start
   */

  let outfit = this.getProperty("outfit");

  // Save a reference to the default outfit
  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  creature.informSpectators(new OutfitPacket(creature.getId(), outfit));

}

export const extend = function(creature, condition) {

  /*
   * extend
   * Callback fired on condition extend
   */

  this.reset();

  // Overwrite the existing properties in the condition
  this.setProperties(condition.getProperties());

  let outfit = this.getProperty("outfit");

  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  creature.informSpectators(new OutfitPacket(creature.getId(), outfit));

}

export const expire = function(creature) {

  /*
   * expire
   * Callback fired on condition expire
   */

  // Reset to the default outfit
  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  creature.informSpectators(new OutfitPacket(creature.getId(), creature.getOutfit()));

}

export const remove = expire;
