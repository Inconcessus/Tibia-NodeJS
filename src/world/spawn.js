import { Position } from "../core/position.js";

const Spawn = function(data) {

  /*
   * Class Spawn
   * Wrapper for a creature spawn
   */

  // Identifier of the monster to spawn
  this.id = data.id;
  this.position = new Position(data.position.x, data.position.y, data.position.z);
  this.duration = data.duration;

}

Spawn.prototype.getId = function() {

  /*
   * Spawn.getId
   * Returns the identifier of the creature to spawn
   */

  return this.id;

}

Spawn.prototype.getPosition = function() {

  /*
   * Spawn.getPosition
   * Returns the spawn position of the creature
   */

  return this.position;

}

Spawn.prototype.getDuration = function() {

  /*
   * Spawn.getDuration
   * Returns the respawn duration for the creature
   */

  return this.duration;

}

export { Spawn };
