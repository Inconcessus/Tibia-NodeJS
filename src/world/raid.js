import CONST from "#const/constants.json" with { "type": "json" };
import { Position } from "../core/position.js";

const Raid = function(id, data) {

  /*
   * Class Raid
   * A scheduled event that spawns a set of temporary monsters across the world
   */

  this.id = id;
  this.name = data.name;

  // Average number of seconds between occurrences of this raid
  this.interval = data.interval;

  // Waves that each fire at their own delay, spawning their groups of monsters
  this.waves = data.waves;

}

Raid.prototype.getInterval = function() {

  /*
   * Raid.getInterval
   * Returns the average interval between occurrences in milliseconds
   */

  return this.interval;

}

Raid.prototype.execute = function() {

  /*
   * Raid.execute
   * Fires the raid by scheduling each wave at its own delay from now
   */

  for(let wave of this.waves) {
    gameServer.world.eventQueue.addEventSeconds(this.executeWave.bind(this, wave), wave.delay);
  }

}

Raid.prototype.executeWave = function(wave) {

  /*
   * Raid.executeWave
   * Announces the wave once and spawns each of its monster groups
   */

  if(wave.message) {
    gameServer.world.broadcastMessage(wave.message, CONST.COLOR.WHITE);
  }

  for(let spawn of wave.spawns) {
    this.executeSpawn(spawn);
  }

}

Raid.prototype.executeSpawn = function(spawn) {

  /*
   * Raid.executeSpawn
   * Scatters a group of between min and max monsters over the spread around its position
   */

  let center = new Position(spawn.position.x, spawn.position.y, spawn.position.z);
  let amount = Number.prototype.random(spawn.min, spawn.max);

  for(let i = 0; i < amount; i++) {
    this.spawnOne(spawn, center);
  }

}

Raid.prototype.spawnOne = function(spawn, center) {

  /*
   * Raid.spawnOne
   * Spawns a single raid monster at a random tile within the spread of the center
   */

  let position = center.addVector(
    Number.prototype.random(-spawn.spread, spawn.spread),
    Number.prototype.random(-spawn.spread, spawn.spread),
    0
  );

  // The chosen tile may be off the map or occupied for the monster: skip it
  let monster = gameServer.world.creatureHandler.spawnMonster(spawn.monster, position);

  if(monster === null) {
    return;
  }

  // Raid-specific extra loot the monster carries on top of its species loot
  if(spawn.loot) {
    monster.addLoot(spawn.loot);
  }

  // A raid monster that is not killed vanishes again once its lifetime elapses
  if(spawn.lifetime) {
    gameServer.world.eventQueue.addEventSeconds(this.despawn.bind(this, monster), spawn.lifetime);
  }

}

Raid.prototype.despawn = function(monster) {

  /*
   * Raid.despawn
   * Removes a timed-out raid monster from the world, unless it was already killed
   */

  if(!gameServer.world.creatureHandler.isCreatureActive(monster)) {
    return;
  }

  gameServer.world.sendMagicEffect(monster.getPosition(), CONST.EFFECT.MAGIC.POFF);
  gameServer.world.creatureHandler.removeCreatureFromWorld(monster);

}

export { Raid };
