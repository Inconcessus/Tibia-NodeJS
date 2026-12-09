import CONFIG from "#config" with { "type": "json" };
import { Monster } from "../creatures/monster.js";
import { NPC } from "../npc/npc.js";
import { Player } from "../player/player.js";
import { ChunkLayer } from "./chunk-layer.js";

const Chunk = function(id, position) {

  /*
   *
   * Class Chunk
   * Container for a single chunk: an X times Y times Z area that references
   */

  // Save the chunk identifier and its position in the world
  this.id = id;
  this.position = position;

  // Keep all monsters in memory
  this.monsters = new Set();
  this.players = new Set();
  this.npcs = new Set();

  // Reference to neighbouring chunks including itself
  this.neighbours = new Array();

  // Reference to slice of tiles and reserve the required memory
  this.layers = new Array(CONFIG.WORLD.CHUNK.DEPTH).fill(null);

}

Chunk.prototype.getId = function() {

  /*
   * Chunk.getId
   * Returns the chunk identifier 
   */

  return this.id;

}

Chunk.prototype.getCreatures = function* () {

  /*
   * Chunk.getCreatures
   * Yields the players, npcs and monsters as a single iterable
   */

  yield* this.players;
  yield* this.npcs;
  yield* this.monsters;

}

Chunk.prototype.getPosition = function() {

  /*
   * Chunk.getPosition
   * Returns the chunk position
   */

  return this.position;

}

Chunk.prototype.hasSpectators = function() {

  /*
   * Chunk.hasSpectators
   * Returns if a chunk is being spectated
   */

  return this.getSpectators().size > 0;

}

Chunk.prototype.getPlayers = function() {

  /*
   * Chunk.getPlayers
   * Returns the players in the chunk
   */

  return this.players;

}

Chunk.prototype.setNeighbours = function(chunks) { 
    
  /*
   * Chunk.setNeighbours
   * Sets the neighbouring chunks
   */

  return this.neighbours = chunks;
  
}

Chunk.prototype.getNeighbours = function() {

  /*
   * Chunk.getNeighbours
   * Returns the neighbouring chunks
   */

  return this.neighbours;

}

Chunk.prototype.getSpectators = function() {

  /*
   * Chunk.getSpectators
   * Returns all the spectators of a chunk (including neighbours)
   */

  let spectators = new Set();

  for(let neighbour of this.getNeighbours()) {
    for(let player of neighbour.getPlayers()) {
      spectators.add(player);
    }
  }

  return spectators;

}

Chunk.prototype.difference = function(chunk) {

  /*
   * Chunk.difference
   * Returns the chunks that are in the passed chunk but not in this chunk
   */

  // Other neighbours
  let complement = new Set(chunk.getNeighbours());

  // Remove
  for(let chunk of this.getNeighbours()) {
    complement.delete(chunk);
  }

  // We are left with what is different in the new chunk
  return complement;

}

Chunk.prototype.createTile = function(position, id, Class) {

  /*
   * Chunk.createTile
   * Creates a tile within the chunk and returns it
   */

  // Determine the layer to add the tile
  let layer = position.z % CONFIG.WORLD.CHUNK.DEPTH;

  // Layer does not exist: reserve memory for all the tiles
  if(this.layers[layer] === null) {
    this.layers[layer] = new ChunkLayer();
  }

  // Assign the tile to the correct index
  return this.layers[layer].set(position, new Class(id, position));

}

Chunk.prototype.getTileFromWorldPosition = function(position) {

  /*
   * Chunk.getTileFromWorldPosition
   * Returns a tile from the chunk relative to the chunk
   */

  let layer = position.z % CONFIG.WORLD.CHUNK.DEPTH;

  if(this.layers[layer] === null) {
    return null;
  }

  return this.layers[layer].get(position);

}

Chunk.prototype.informSpectators = function(packet) {

  /*
   * Chunk.informSpectators
   * Broadcasts a packet to all the chunk spectators (including neighbours)
   */

  for(let neighbour of this.getNeighbours()) {
    neighbour.internalBroadcast(packet);
  }

}

Chunk.prototype.informSpectatorsFloor = function(floor, packet) {

  /*
   * Chunk.informSpectatorsFloor
   * Broadcasts a packet to all the chunk spectators (including neighbours) on the same floor
   */

  for(let neighbour of this.getNeighbours()) {
    neighbour.internalBroadcastFloor(floor, packet);
  }

}

Chunk.prototype.informSpectatorsBesides = function(position, packet) {

  /*
   * Chunk.informSpectatorsBesides
   * Broadcasts a packet only to the chunk spectators standing besides a position (whisper range)
   */

  for(let neighbour of this.getNeighbours()) {
    for(let player of neighbour.getPlayers()) {
      if(player.getPosition().besides(position)) {
        player.write(packet);
      }
    }
  }

}

Chunk.prototype.removeCreature = function(creature) {

  /*
   * Chunk.removeCreature
   * Removes the creature reference from the chunk
   */

  if(creature instanceof Player) {
    return this.players.delete(creature);
  } else if(creature instanceof Monster) {
    return this.monsters.delete(creature);
  } else if(creature instanceof NPC) {
    return this.npcs.delete(creature);
  }

}

Chunk.prototype.addCreature = function(creature) {

  /*
   * Chunk.addCreature
   * Adds a creature to the correct entity set of the chunk
   */

  if(creature instanceof Player) {
    return this.players.add(creature);
  } else if(creature instanceof Monster) {
    return this.monsters.add(creature);
  } else if(creature instanceof NPC) {
    return this.npcs.add(creature);
  }

}

Chunk.prototype.getLayers = function() {

  /*
   * Chunk.getLayers
   * Returns the layers in the chunk
   */

  return this.layers;

}

Chunk.prototype.internalBroadcast = function(packet) {

  /*
   * Chunk.internalBroadcast
   * Broadcasts a packet to the players within the chunk itself (not neighbours)
   */

  for(let player of this.getPlayers()) {
    player.write(packet);
  }

}

Chunk.prototype.internalBroadcastFloor = function(floor, packet) {

  /*
   * Chunk.internalBroadcastFloor
   * Broadcasts a packet to the players within the chunk itself on a particular floor (not neighbours)
   */

  for(let player of this.getPlayers()) {
    if(player.getPosition().z === floor) {
      player.write(packet);
    }
  }

}

Chunk.prototype.internalBroadcastFloorRange = function(minimum, maximum, packet) {

  /*
   * Chunk.internalBroadcastFloorRange
   * Broadcasts a packet to the players within the chunk itself on floors inside an inclusive range (not neighbours)
   */

  for(let player of this.getPlayers()) {
    let floor = player.getPosition().z;
    if(floor >= minimum && floor <= maximum) {
      player.write(packet);
    }
  }

}

export { Chunk };
