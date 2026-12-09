import CONST from "#const/constants.json" with { "type": "json" };
import { Monster } from "./monster.js";
import { SummonBehaviour } from "./summon-behaviour.js";

const Summon = function(id, data) {

  /*
   * Class Summon
   * Wrapper for summoned creatures
   */

  // Inherits from monster
  Monster.call(this, id, data);

  // The handler for its behaviour
  this.behaviourHandler = new SummonBehaviour(this, data.behaviour);

}

Summon.prototype = Object.create(Monster.prototype);
Summon.prototype.constructor = Summon;

Summon.prototype.setOwner = function(owner) {

  /*
   * Summon.setOwner
   * Sets the owner of the summon
   */

  this.behaviourHandler.setOwner(owner);

}

Summon.prototype.getOwner = function() {

  /*
   * Summon.getOwner
   * Returns the creature that summoned this creature
   */

  return this.behaviourHandler.getOwner();

}

Summon.prototype.die = function() {

  /*
   * Summon.die
   * Special handler for when summons die
   */

  // No corpse or experience: just vanish from the world
  gameServer.world.sendMagicEffect(this.getPosition(), CONST.EFFECT.MAGIC.MORTAREA);
  gameServer.world.creatureHandler.removeCreatureFromWorld(this);

  // If summon has summons..
  this.summonHandler.cleanup();

  // Clear all conditions
  this.conditionHandler.clear();

  this.emit("death");

}

export { Summon };
