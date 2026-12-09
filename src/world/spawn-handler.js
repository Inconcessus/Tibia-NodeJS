import CONFIG from "#config" with { "type": "json" };
const SpawnHandler = function(world) {

  /*
   * Class SpawnHandler
   * Wrapper for spawning monsters
   */

  this.world = world;

}

SpawnHandler.prototype.addSpawn = function(spawn) {

  /*
   * SpawnHandler.addSpawn
   * Adds a spawn to the world
   */

  let monster = this.world.creatureHandler.spawnMonster(spawn.getId(), spawn.getPosition());

  if(monster === null) {
    return;
  }

  // Reference the spawn for the monster so when it dies it can callback
  monster.on("death", this.scheduleSpawn.bind(this, spawn));

}

SpawnHandler.prototype.scheduleSpawn = function(spawn) {

  /*
   * SpawnHandler.scheduleSpawn
   * Arms the respawn timer for a spawn after its creature dies
   */

  this.world.eventQueue.addEventSeconds(this.attemptSpawn.bind(this, spawn), this.getRespawnDuration(spawn));

}

SpawnHandler.prototype.attemptSpawn = function(spawn) {

  /*
   * SpawnHandler.attemptSpawn
   * Adds the spawn unless a spectator blocks the chunk, in which case it is deferred
   */

  // Get the chunk
  let chunk = this.world.getChunkFromWorldPosition(spawn.getPosition());

  if(chunk === null) {
    return;
  }

  // A spectated chunk defers only the spawn itself to a later time (spawn blocking)
  if(CONFIG.WORLD.SPAWNS.PLAYER_BLOCK && chunk.hasSpectators()) {
    return this.world.eventQueue.addEventSeconds(this.attemptSpawn.bind(this, spawn), CONFIG.WORLD.SPAWNS.DEFER_DURATION_SECONDS);
  }

  this.addSpawn(spawn);

}

SpawnHandler.prototype.getRespawnDuration = function(spawn) {

  /*
   * SpawnHandler.getRespawnDuration
   * Returns the respawn duration of a spawn in seconds divided by the configured speed factor
   */

  let factor = CONFIG.WORLD.SPAWNS.RESPAWN_SPEED_FACTOR;

  // A missing or nonsensical factor leaves the configured duration alone
  if(!(factor > 0)) {
    return spawn.getDuration();
  }

  return spawn.getDuration() / factor;

}

export { SpawnHandler };
