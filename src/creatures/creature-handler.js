import CONST from "#const/constants.json" with { "type": "json" };
import { Player } from "../player/player.js";
import { Monster } from "./monster.js";
import { NPC } from "../npc/npc.js";
import { Summon } from "./summon.js";

import { 
  CreatureForgetPacket,
  CreatureStatePacket,
  CreatureTeleportPacket,
  CreatureMovePacket,
  ChunkPacket
} from "../network/protocol.js";

const CreatureHandler = function() {

  /*
   * Class CreatureHandler
   * The world handler for all creatures
   */

  // Lookup by identifier
  this.creatureMap = new Map();

}

CreatureHandler.prototype.isCreatureActive = function(creature) {

  /*
   * CreatureHandler.isCreatureActive
   * Returns true if the creature is active in the world
   */

  return this.creatureMap.has(creature.getId());

}

CreatureHandler.prototype.getCreatureFromId = function(id) {

  /*
   * CreatureHandler.getCreatureFromId
   * Returns a creature from the creature map by its identifier
   */

  // A creature with this identifier does not exist
  if(!this.creatureMap.has(id)) {
    return null;
  }
  
  return this.creatureMap.get(id);

}

CreatureHandler.prototype.removeCreatureFromWorld = function(creature) {

  /*
   * CreatureHandler.removeCreatureFromWorld
   * Removes a creature from the world
   */

  // Does not exist
  if(!this.isCreatureActive(creature)) {
    return;
  }

  // Check the chunk
  let chunk = gameServer.world.getChunkFromWorldPosition(creature.getPosition());

  if(chunk === null) {
    return;
  }

  // Check the tile
  let tile = chunk.getTileFromWorldPosition(creature.getPosition());

  if(tile === null) {
    return;
  }

  // Delete the creature from the map
  this.deregisterCreature(creature);

  // Update chunks
  chunk.removeCreature(creature);
  tile.removeCreature(creature);

  this.informChunkChange(creature, chunk, null);

  // Emit events
  tile.emitExit(creature);

  // Cleanup remaining actions
  creature.cleanup();

}

CreatureHandler.prototype.deregisterCreature = function(creature) {

  /*
   * CreatureHandler.deregisterCreature
   * Removes a creature from the map of active creatures
   */

  this.creatureMap.delete(creature.getId());

}

CreatureHandler.prototype.registerCreature = function(creature) {

  /*
   * CreatureHandler.registerCreature
   * Adds a creature to the map so it can be found by its identifier
   */

  this.creatureMap.set(creature.getId(), creature);

}

CreatureHandler.prototype.addCreatureToWorld = function(creature, position) {
  
  /*
   * CreatureHandler.addCreatureToWorld
   * Adds a nonexisting creature to the respective position
   */
  
  // The creature already exists
  if(this.isCreatureActive(creature)) {
    return false;
  }

  // Get the chunk and tile to add the creature to
  let chunk = gameServer.world.getChunkFromWorldPosition(position);

  // Somehow the chunk or tile does not exist
  if(chunk === null) {
    return false;
  }

  let tile = chunk.getTileFromWorldPosition(position);

  if(tile === null) {
    return false;
  }

  // Add the creature to the lookup map
  this.registerCreature(creature);

  // Update the position on the creature
  creature.setPosition(position);

  // Add it to the chunk and tile respectively
  chunk.addCreature(creature);
  tile.addCreature(creature);

  // Change from null chunk to the chunk
  this.informChunkChange(creature, null, chunk);

  // Emit the tile event: a creature that logs in came from nowhere
  tile.emitEnter(creature);

  // A field only touches somebody the tile did not send away again
  if(tile.getCreatures().has(creature)) {
    tile.applyFields(creature);
  }

  return true;
  
} 

CreatureHandler.prototype.spawnNPC = function(record, position) {

  /*
   * CreatureHandler.spawnNPC
   * Spawns an NPC to the world from a record with its definition and script
   */

  if(record === null) {
    return;
  }

  return this.spawnCreature(new NPC(record.definition, record.script), position);

}

CreatureHandler.prototype.spawnMonster = function(cid, position) {

  /*
   * CreatureHandler.spawnMonster
   * Spawns a monster to the world from monster data
   */

  let data = gameServer.database.getMonster(cid);

  if(data === null) {
    return null;
  }

  return this.spawnCreature(new Monster(cid, data), position);

}

CreatureHandler.prototype.summonCreature = function(owner, id, position = owner.getPosition()) {

  /*
   * CreatureHandler.summonCreature
   * Allows the owner to summon a creature with id, by default besides the owner itself
   */

  // A summon fights for its owner but never raises summons of its own: otherwise
  // a single slime seeds an ever-growing colony as each summon summons more
  if(owner instanceof Summon) {
    return;
  }

  // Get the monster data
  let monsterData = gameServer.database.getMonster(id);

  if(monsterData === null) {
    return;
  }

  // Can we add the summon
  if(!owner.summonHandler.canAddSummon()) {
    return gameServer.world.sendMagicEffect(owner.getPosition(), CONST.EFFECT.MAGIC.POFF);
  }

  return this.createSummon(owner, id, position);

}

CreatureHandler.prototype.createSummon = function(owner, id, position) {

  /*
   * CreatureHandler.createSummon
   * Puts a summon of the owner into the world without asking whether the owner has room for it
   */

  let monsterData = gameServer.database.getMonster(id);

  if(monsterData === null) {
    return;
  }

  // Wrap monster data in summon
  let summon = new Summon(id, monsterData);

  // Attempt to add to the gameworld
  if(!this.spawnCreature(summon, position)) {
    return gameServer.world.sendMagicEffect(owner.getPosition(), CONST.EFFECT.MAGIC.POFF);
  }

  // Success
  gameServer.world.sendMagicEffect(summon.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  owner.summonHandler.addSummon(summon);

  return true;

}

CreatureHandler.prototype.spawnCreature = function(creature, position) {

  /*
   * CreatureHandler.spawnCreature
   * Spawns a creature to the world from the configured spawn data
   */

  // Find an available tile for the creature
  let tile = gameServer.world.findAvailableTile(creature, position);

  // Impossible to add the creature
  if(tile === null) {
    return null;
  }

  // Add the creature to the world at the position
  if(!this.addCreatureToWorld(creature, tile.getPosition())) {
    return null;
  }

  creature.setSpawnPosition(tile.getPosition());
  gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

  // Return a reference
  return creature;

}

CreatureHandler.prototype.informChunkChange = function(creature, oldChunk, newChunk) {

  /*
   * CreatureHandler.informChunkChange
   * Handles informing of old and new chunks
   */

  // No change in chunk was detected or both null: do nothing
  if(oldChunk === newChunk) {
    return;
  }

  let forgetPacket = new CreatureForgetPacket(creature.getId());

  // Only old neighbours
  if(newChunk === null) {
    for(let chunk of oldChunk.neighbours) {
      chunk.internalBroadcast(forgetPacket);
    }
    return;
  }

  let statePacket = new CreatureStatePacket(creature);

  // Only new neighbours
  if(oldChunk === null) {
    for(let chunk of newChunk.neighbours) {
      chunk.internalBroadcast(statePacket);
    }
    return;
  }

  // Set comparison
  let enterChunks = oldChunk.difference(newChunk);
  let exitChunks = newChunk.difference(oldChunk);

  for(let chunk of enterChunks) {
    chunk.internalBroadcast(statePacket);
  }

  for(let chunk of exitChunks) {
    chunk.internalBroadcast(forgetPacket)
  }

  // If a player changes chunk send information
  if(!(creature instanceof Player)) {
    return;
  }

  // Otherwise write chunk packets
  for(let chunk of enterChunks) {

    creature.write(new ChunkPacket(chunk));

    for(let chunkCreature of chunk.getCreatures()) {
      creature.write(new CreatureStatePacket(chunkCreature));
    }

  }

}

CreatureHandler.prototype.updateCreaturePosition = function(creature, position) {

  /*
   * CreatureHandler.updateCreaturePosition
   * Important function that updates the players position in the world
   */

  // Get the new chunk at the new position
  let oldChunk = gameServer.world.getChunkFromWorldPosition(creature.getPosition());
  let newChunk = gameServer.world.getChunkFromWorldPosition(position);

  if(oldChunk === null || newChunk === null) {
    return;
  }

  let oldTile = oldChunk.getTileFromWorldPosition(creature.getPosition());
  let newTile = newChunk.getTileFromWorldPosition(position);

  if(oldTile === null || newTile === null) {
    return;
  }

  oldTile.removeCreature(creature);
  oldChunk.removeCreature(creature);

  creature.facePosition(position);
  creature.setPosition(position);

  // Set the new tile and chunk
  newChunk.addCreature(creature);
  newTile.addCreature(creature);

  // Commit the chunk change only if the chunks are different
  if(oldChunk !== newChunk) {
    this.informChunkChange(creature, oldChunk, newChunk);
  }

  // After moving players must check some things
  if(creature instanceof Player) {
    return creature.updateTile(newTile);
  }

}

CreatureHandler.prototype.teleportCreature = function(creature, position) {

  /*
   * CreatureHandler.teleportCreature
   * Teleports a creature to a particular world position
   */

  // A teleport overrides movement: a player caught mid-step has their pending walk cancelled instead
  // of the teleport silently failing, so a script can always relocate a walking player
  if(creature instanceof Player && creature.isMoving()) {
    creature.movementHandler.cleanup();
  }

  let tile = gameServer.world.getTileFromWorldPosition(position);
  let oldTile = gameServer.world.getTileFromWorldPosition(creature.getPosition());

  // Not possible
  if(tile === null) {
    return false;
  }

  // Find the final destination after following floor changes and ordinary teleporters
  let destination = gameServer.world.lattice.findDestination(creature, tile);

  if(destination === null) {
    return false;
  }

  // Informs everyone
  this.updateCreaturePosition(creature, destination.getPosition());

  // Inform destination spectators of teleport
  destination.informSpectators(new CreatureTeleportPacket(creature, destination));

  // Stepping onto a teleporter flashes both ends of the jump
  if(tile !== destination && tile.getTeleporter() !== null) {
    gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
    gameServer.world.sendMagicEffect(destination.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  }

  // The creature may end up where it already stood
  let moved = destination !== oldTile;

  if(moved) {
    oldTile.emitExit(creature);
  }

  // Only the entrance and the final exit of a chained route are announced
  if(tile !== destination) {
    tile.emitEnter(creature);

    if(!destination.getCreatures().has(creature)) {
      return true;
    }
  }

  if(moved) {
    destination.emitEnter(creature);

    if(!destination.getCreatures().has(creature)) {
      return true;
    }

    let teleporter = destination.getScriptedTeleporter();

    if(teleporter !== null) {
      teleporter.emit("teleport", teleporter, creature);
    }

    if(destination.getCreatures().has(creature)) {
      destination.applyFields(creature);
    }
  }

  // Success
  return true;

}

CreatureHandler.prototype.teleportCreatureEffect = function(creature, position) {

  /*
   * CreatureHandler.teleportCreatureEffect
   * Teleports a creature and marks both ends of the jump with an effect
   */

  let from = creature.getPosition();

  if(!this.teleportCreature(creature, position)) {
    return false;
  }

  gameServer.world.sendMagicEffect(from, CONST.EFFECT.MAGIC.TELEPORT);
  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

  return true;

}

CreatureHandler.prototype.moveCreature = function(creature, position) {

  /*
   * CreatureHandler.moveCreature
   * Moves a creature from one position to a new position
   */

  // Get the tile the creature wants to move to
  let tile = gameServer.world.getTileFromWorldPosition(position);
  let oldTile = gameServer.world.getTileFromWorldPosition(creature.getPosition());

  if(tile === null) {
    return false;
  }

  if(tile.getId() === 0) {
    return false;
  }

  // Stop if the tile is occupied for this creature: the walk is refused and the client resynced
  if(creature.isTileOccupied(tile)) {
    this.teleportCreature(creature, creature.getPosition());
    return false;
  }

  // A teleporter with a unique action answers for itself: the creature steps onto it and stands there
  let teleporter = tile.getScriptedTeleporter();

  // Get the destination tile: this may be different from the requested position
  if(teleporter === null && tile.hasDestination()) {
    return this.teleportCreature(creature, position);
  }

  // Build the move packet before the position update
  let movePacket = new CreatureMovePacket(creature, tile);

  // Set the creature position
  this.updateCreaturePosition(creature, position);

  // Write packet to all spectators
  creature.informSpectators(movePacket);

  // The tile that is left hears of it before the tile that is arrived at
  oldTile.emitExit(creature);
  tile.emitEnter(creature);

  if(!tile.getCreatures().has(creature)) {
    return true;
  }

  if(teleporter !== null) {
    teleporter.emit("teleport", teleporter, creature);
  }

  if(tile.getCreatures().has(creature)) {
    tile.applyFields(creature);
  }

  return true;

}

export { CreatureHandler };
