import { Creature } from "./creature.js";
import { Skills } from "./skills.js";
import { Equipment } from "./equipment.js";
import { Friendlist } from "../chat/friendlist.js";
import { ContainerSystem } from "./container-system.js";
import { TargetPacket, MovementPacket } from "../network/protocol.js";
import { Container } from "./container.js";

const Player = function(data) {

  /*
   * Class Player
   * Container for the gameclient player character
   */

  // Inherit from creature
  Creature.call(this, data);

  // Extra player properties
  this.mana = data.mana;
  this.manaMax = data.manaMax;
  this.capacityMax = data.capacityMax;
  this.capacity = data.capacity;
  this.speed = data.speed;

  // Players have equipment and skills filled in by other packets
  this.equipment = new Equipment();
  this.skills = new Skills();
  this.friendlist = new Friendlist();
  this.containerSystem = new ContainerSystem();
  this.availableOutfits = new Array();
  this.availableMounts = new Array();
  this.showName = true;

  this.__followTarget = null;
  this.__target = null;

}

Player.prototype = Object.create(Creature.prototype);
Player.prototype.constructor = Player;

Player.prototype.setCapacity = function(value) {

  /*
   * Player.setCapacity
   * Sets the capacity value of the player
   */

  gameClient.interface.setBar("capacity-bar", Math.floor(value / 100), this.capacityMax / 100);

}

Player.prototype.setCapacityMax = function(value) {

  /*
   * Player.setCapacityMax
   * Sets the maximum capacity of the player
   */

  return this.capacityMax = value;

}

Player.prototype.setAvailableOutfits = function(outfits) {

  /*
   * Player.setAvailableOutfits
   * Sets the available outfits of the player
   */

  this.availableOutfits = outfits;

}

Player.prototype.getStepDuration = function(tile) {

  /*
   * Player.getStepDuration
   * See: https://tibia.fandom.com/wiki/Speed_Breakpoints
   */

  const A = 857.36;
  const B = 261.29;
  const C = -4795.009;

  let calculatedStepSpeed = Math.max(1, Math.round(A * Math.log(0.5 * this.getSpeed() + B) + C));

  if(this.getPosition().isDiagonal(tile.getPosition())) {
    calculatedStepSpeed *= 0.5;
  }

  return Math.ceil(Math.floor(1000 * tile.getFriction() / calculatedStepSpeed) / gameClient.eventQueue.getTickInterval());

}

Player.prototype.getTile = function() {

  /*
   * Player.getTile
   * Returns the tile that the player is currently on
   */

  return gameClient.world.getTileFromWorldPosition(this.getPosition());

}

Player.prototype.isUnderground = function() {

  /*
   * Player.isUnderground
   * Returns true if the player is below the surface
   */

  return gameClient.player.getPosition().z <= 7;

}

Player.prototype.backport = function() {

  /*
   * Player.backport
   * Teleports the player back to the position it moved from
   */

  gameClient.networkManager.packetHandler.handleEntityTeleport({
    "id": gameClient.player.id,
    "position": gameClient.player.movementSystem.previousPosition,
    "duration": 1
  });

}

Player.prototype.setMana = function(value) {

  /*
   * Player.setMana
   * Sets the mana and updates the mana bar in the DOM
   */

  Creature.prototype.setMana.call(this, value);
  gameClient.interface.setBar("mana-bar", this.getMana(), this.getManaMax());

}

Player.prototype.setManaMax = function(value) {

  /*
   * Player.setManaMax
   * Sets the maximum mana and updates the mana bar in the DOM
   */

  Creature.prototype.setManaMax.call(this, value);
  gameClient.interface.setBar("mana-bar", this.getMana(), this.getManaMax());

}

Player.prototype.setHealth = function(value) {

  /*
   * Player.setHealth
   * Sets the health and updates the health bar in the DOM
   */

  // Delegate
  Creature.prototype.setHealth.call(this, value);

  gameClient.interface.setBar("health-bar", this.getHealth(), this.getHealthMax());

}

Player.prototype.setHealthMax = function(value) {

  /*
   * Player.setHealthMax
   * Sets the maximum health and updates the health bar in the DOM
   */

  Creature.prototype.setHealthMax.call(this, value);
  gameClient.interface.setBar("health-bar", this.getHealth(), this.getHealthMax());

}

Player.prototype.setMovementBuffer = function(key) {

  /*
   * Player.setMovementBuffer
   * Functions to overwrite the private movement buffer state variable
   */

  this.__movementBuffer = key;

}

Player.prototype.isCreatureTarget = function(creature) {

  /*
   * Player.isCreatureTarget
   * Returns true is the creature is the current target
   */

  return this.__target === creature;

}

Player.prototype.isInProtectionZone = function() {

  /*
   * Player.isInProtectionZone
   * Returns true if the player stands in a protection zone
   */

  return this.getTile().isProtectionZone();

}

Player.prototype.setTarget = function(creature) {

  /*
   * Player.setTarget
   * Sets target
   */

  this.__target = creature;

}

Player.prototype.cancelTarget = function() {

  /*
   * Player.cancelTarget
   * Clears the current target and tells the server to stop attacking
   */

  // A chase has nothing left to trail once its target is cleared
  if(this.isCreatureFollow(this.__target)) {
    this.setFollowTarget(null);
  }

  this.setTarget(null);
  gameClient.send(new TargetPacket(0));

}

Player.prototype.stopFollow = function() {

  /*
   * Player.stopFollow
   * Hands movement back to the player: drops any follow (a chase or a hand-picked one), and calls off
   * chase mode only when walking away from an actual fight, leaving it armed while idly wandering
   */

  this.setFollowTarget(null);

  // Only a target underway makes manual walking an interrupted chase; with none, chase stays armed
  if(this.hasTarget()) {
    gameClient.interface.chaseToggle.disable();
  }

}

Player.prototype.reconcileChase = function() {

  /*
   * Player.reconcileChase
   * Applies the chase setting after it is toggled: chasing trails the creature under attack, and
   * turning it off drops that trail while leaving a hand-picked follow alone
   */

  // Chasing off: only give up a follow that was trailing the attack target
  if(!gameClient.interface.chaseToggle.isEnabled()) {
    if(this.isCreatureFollow(this.__target)) {
      this.setFollowTarget(null);
    }
    return;
  }

  // Chasing on: trail the creature currently under attack, if any
  if(this.__target !== null) {
    this.setFollowTarget(this.__target);
  }

}

Player.prototype.updateFollow = function() {

  /*
   * Player.updateFollow
   * Client-side follow: pathfind toward a tile adjacent to the followed creature and autowalk one step
   * closer. This drives the client pathfinder only, so the server is never told the player is following.
   */

  // Nothing to follow
  if(this.__followTarget === null) {
    return;
  }

  let pathfinder = this.movementSystem.pathfinder;
  let targetPosition = this.__followTarget.getPosition();

  // The target climbed to another floor: abandon the follow instead of trailing across floors
  if(this.getPosition().z !== targetPosition.z) {
    return this.setFollowTarget(null);
  }

  // Already adjacent: no step to take, so drop any residual path but keep trailing
  if(this.getPosition().besides(targetPosition)) {
    return pathfinder.setPathfindCache(null);
  }

  let start = gameClient.world.getTileFromWorldPosition(this.getPosition());
  let end = gameClient.world.getTileFromWorldPosition(targetPosition);

  // The target tile is not loaded (out of view): there is nothing to path to
  if(start === null || end === null) {
    return;
  }

  // Path to a tile beside the target; an empty path means it is unreachable right now, so just wait
  let path = pathfinder.search(start, end, 1);

  if(path.length === 0) {
    return;
  }

  pathfinder.setPathfindCache(path);

}

Player.prototype.targetMonster = function(monsters) {

  /*
   * Player.targetMonster
   * Targets the top creature from a monster set
   */

  // Get the next monster from the set
  let monster = monsters.values().next().value;

  // You cannot target yourself
  if(this === monster) {
    return;
  }

  // Only monsters can be attacked
  if(!(monster instanceof Creature)) {
    return gameClient.interface.notificationManager.setCancelMessage("You cannot attack this creature.");
  }

  this.setTarget(monster);

  // Write packet to server
  gameClient.send(new TargetPacket(monster.getId()));

  // With chase enabled, trail the creature that was just attacked
  if(gameClient.interface.chaseToggle.isEnabled()) {
    this.setFollowTarget(monster);
  }

}

Player.prototype.isCreatureFollow = function(creature) {

  /*
   * Player.isCreatureFollow
   * Returns true if the creature is the one currently being followed
   */

  return this.__followTarget === creature;

}

Player.prototype.getFollowTarget = function() {

  /*
   * Player.getFollowTarget
   * Returns the creature currently being followed
   */

  return this.__followTarget;

}

Player.prototype.setFollowTarget = function(creature) {

  /*
   * Player.setFollowTarget
   * Sets the followed creature and starts (or stops) trailing it with the client pathfinder
   */

  this.__followTarget = creature;

  // Nothing to follow: give up the autowalk the follow was driving
  if(creature === null) {
    return this.movementSystem.pathfinder.setPathfindCache(null);
  }

  this.updateFollow();

}

Player.prototype.followCreature = function(creatures) {

  /*
   * Player.followCreature
   * Follows the top creature from a set with the client pathfinder; toggles the follow off if already
   * following it
   */

  if(creatures.size === 0) {
    return;
  }

  // Get the next creature from the set
  let creature = creatures.values().next().value;

  // You cannot follow yourself
  if(this === creature) {
    return;
  }

  // Already following this creature: stop trailing it
  if(this.isCreatureFollow(creature)) {
    // Dropping the follow on the creature under attack ends the chase, so the toggle stops lying
    if(this.isCreatureTarget(creature)) {
      gameClient.interface.chaseToggle.disable();
    }
    return this.setFollowTarget(null);
  }

  this.setFollowTarget(creature);

}

Player.prototype.setPreWalk = function(position) {

  /*
   * Player.setPreWalk
   * Pre-walks the player before the position is validated by the server
   */
  
  // Get pre-walk tile: pass current position
  let tile = gameClient.world.isClientMoveAvailable(this.getPosition(), position);

  // Do a client side check on the movement to block requests to the server
  if(tile === null) {
    return false;
  }
  
  // Wait for server confirmation
  this.movementSystem.setServerConfirmation(false);
      
  // Different floors: no pre-walk and wait for server to respond
  if(tile.getPosition().z !== gameClient.player.getPosition().z) {
    return true;
  }

  // Step duration
  let duration = this.getStepDuration(tile);

  // Delegate to the internal handler
  return gameClient.world.handleCreatureMove(this.getId(), tile.getPosition(), duration);
    
}

Player.prototype.handleMoveDirection = function(direction) {

  /*
   * Player.handleMoveDirection
   * Handles walking in to a particular direction and returns whether the step was taken
   */

  let position = this.getPosition().addDirection(direction);

  // Always attempt a pre-walk on the client-side instead of waiting for server
  if(!this.setPreWalk(position)) {
    gameClient.interface.setCancelMessage("You cannot walk here.");
    return false;
  }

  // Write the packet
  gameClient.send(new MovementPacket(direction));

  return true;

}
export { Player };
