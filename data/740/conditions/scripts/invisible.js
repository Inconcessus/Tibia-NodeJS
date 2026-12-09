import CONST from "#const/constants.json" with { "type": "json" };
export const start = function(creature) {

  // Save a reference to the default outfit
  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

}

export const extend = function(creature, condition) {

  this.reset();

}

export const expire = function(creature) {

  // Reset to the default outfit
  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

}

export const remove = expire;
