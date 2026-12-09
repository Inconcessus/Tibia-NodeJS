const TargetHandler = function() {

  /*
   * Class TargetHandler
   * The creature that something is currently aimed at, kept by identifier so that a target which
   * left the world resolves to nobody instead of being held on to. Identifiers are never reused,
   * so a stale one can never come back as a different creature
   */

  this.targetId = null;

}

TargetHandler.prototype.getTarget = function() {

  /*
   * TargetHandler.getTarget
   * Returns the targeted creature, or null when there is none or it is no longer in the world
   */

  if(this.targetId === null) {
    return null;
  }

  return gameServer.world.creatureHandler.getCreatureFromId(this.targetId);

}

TargetHandler.prototype.hasTarget = function() {

  /*
   * TargetHandler.hasTarget
   * Returns true when a creature that is still in the world is targeted
   */

  return this.getTarget() !== null;

}

TargetHandler.prototype.isTarget = function(creature) {

  /*
   * TargetHandler.isTarget
   * Returns true when the creature is the one being aimed at. This compares what was aimed at and
   * not what it resolves to: a target that left the world is still not the same as aiming at nobody,
   * so whoever holds this handler still gets to hear that the aim changed
   */

  if(creature === null) {
    return this.targetId === null;
  }

  return this.targetId === creature.getId();

}

TargetHandler.prototype.setTarget = function(creature) {

  /*
   * TargetHandler.setTarget
   * Aims at a creature, or at nobody when passed null
   */

  if(creature === null) {
    this.targetId = null;
    return;
  }

  this.targetId = creature.getId();

}

export { TargetHandler };
