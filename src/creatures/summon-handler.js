const SummonHandler = function(creature) {

  /*
   * Class SummonHandler
   * Handler for summons
   */

  this.creature = creature;
  this.summons = new Set();

}

SummonHandler.prototype.canAddSummon = function() {

  /*
   * SummonHandler.canAddSummon
   * Returns true if the creature can add a summon, up to the monster's own summon limit
   */

  return this.summons.size < this.creature.getMaxSummons();

}

SummonHandler.prototype.checkSummons = function() {

  /*
   * SummonHandler.checkSummons
   * Checks whether summons are close enough or kill
   */

  let parentChunk = gameServer.world.getChunkFromWorldPosition(this.creature.getPosition());

  for(let summon of this.getSummons()) {

    let childChunk = gameServer.world.getChunkFromWorldPosition(summon.getPosition());

    if(!parentChunk.neighbours.includes(childChunk)) {
      summon.die();
    }

  }

}

SummonHandler.prototype.addSummon = function(summon) {

  /*
   * SummonHandler.addSummon
   * Adds a summon to the creature and removes it again when it dies
   */

  summon.setOwner(this.creature);
  this.summons.add(summon);

  // When death remove it from the handler
  summon.on("death", this.removeSummon.bind(this, summon));

}

SummonHandler.prototype.removeSummon = function(summon) {

  /*
   * SummonHandler.removeSummon
   * Removes a summon from the handler
   */

  this.summons.delete(summon);

}

SummonHandler.prototype.cleanup = function() {

  /*
   * SummonHandler.cleanup
   * Removes all summons
   */

  // Kill all summons
  for(let summon of this.getSummons()) {
    summon.die();
  }

}

SummonHandler.prototype.getSummons = function() {

  /*
   * SummonHandler.getSummons
   * Returns the summons
   */

  return this.summons;

}

export { SummonHandler };
