import { Actions, ACTION } from "../core/actions.js";
import { Geometry } from "../core/geometry.js";
import { Player } from "../player/player.js";
import { MonsterBehaviour, BEHAVIOUR } from "./monster-behaviour.js";

const SummonBehaviour = function(summon, behaviour) {

  /*
   * Class SummonBehaviour
   * Container for summon behaviour and choices: implements different types of summon behaviour
   */

  // Inherit monster behaviour
  MonsterBehaviour.call(this, summon, behaviour);

  // Save a reference to the owner
  this.owner = null;

}

SummonBehaviour.prototype = Object.create(MonsterBehaviour.prototype);
SummonBehaviour.prototype.constructor = SummonBehaviour;

SummonBehaviour.prototype.handleActionTarget = function() { 

  /*
   * SummonBehaviour.handleActionTarget
   * Callback fired when action is to target: take it from the owner
   */

  // Get target from owner
  let target = this.owner.getTarget();

  // If owner does not have a target
  if(target === null) {
    return this.setTarget(null);
  }

  // Refuse to attack self
  if(target === this.monster) {
    return this.setTarget(null);
  }

  // The target is not visible
  if(!this.monster.canSee(target.getPosition())) {
    return this.setTarget(null);
  }

  this.setTarget(target);

  return 20;

}

SummonBehaviour.prototype.canCastSpells = function() {

  /*
   * SummonBehaviour.canCastSpells
   * Returns true if the summon may cast its spells this tick
   */

  // A summon fights what its owner fights: with nothing targeted it stays idle instead of
  // casting the spells that need no target of their own (e.g., a haste on itself)
  if(!this.hasTarget()) {
    return false;
  }

  return MonsterBehaviour.prototype.canCastSpells.call(this);

}

SummonBehaviour.prototype.setOwner = function(owner) {

  /*
   * SummonBehaviour.setOwner
   * Sets the owner of the summon
   */

  this.owner = owner;

}

SummonBehaviour.prototype.getOwner = function() {

  /*
   * SummonBehaviour.getOwner
   * Returns the owner of the summon
   */

  return this.owner;

}

SummonBehaviour.prototype.getNextMoveTile = function() {

  /*
   * SummonBehaviour.getNextMoveTile
   * Returns the next move action for the summon based on its behaviour
   */

  // If owner is in the protection zone
  if((this.owner instanceof Player) && this.owner.isInProtectionZone()) {
    return this.monster.getWanderTile();
  }

  let target = this.getTarget();
  let summonPos = this.monster.getPosition();
  let ownerPos = this.owner.getPosition();

  if(target !== null) {

    if(this.type === BEHAVIOUR.RANGED) {
      return this.handleRangedMove(summonPos, target.getPosition());
    } else {
      return MonsterBehaviour.prototype.getNextMoveTile.call(this);
    }

  }

  // Step away if besides owner
  if(Geometry.chebyshev(summonPos, ownerPos) <= 1) {
    return this.fleeFrom(ownerPos);
  }

  // Do not block in vertical or horizontal lines
  if(Geometry.chebyshev(summonPos, ownerPos) <= 2) {

    // Side step horizontal
    if(summonPos.x === ownerPos.x) {
      let tiles = new Array(summonPos.east(), summonPos.west());
      while(tiles.length) {
        let tile = gameServer.world.getTileFromWorldPosition(tiles.popRandom());
        if(!this.monster.isTileOccupied(tile)) {
          return tile;
        }
      }
    }
    
    // Side step vertical
    if(summonPos.y === ownerPos.y) {
      let tiles = new Array(summonPos.north(), summonPos.south());
      while(tiles.length) {
        let tile = gameServer.world.getTileFromWorldPosition(tiles.popRandom());
        if(!this.monster.isTileOccupied(tile)) {
          return tile;
        }
      }
    }

    return null;

  }

  // Move towards owner
  return this.getTileTowardsTarget(ownerPos, 2);

}

export { SummonBehaviour };
