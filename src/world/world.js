import CONFIG from "#config" with { "type": "json" };
import CONST from "#const/constants.json" with { "type": "json" };

import { ChannelManager } from "../communication/channel-manager.js";
import { Geometry } from "../core/geometry.js";
import { CombatHandler } from "../combat/combat-handler.js";
import { CreatureHandler } from "../creatures/creature-handler.js";
import { EventQueue } from "../core/event-queue.js";
import { Lattice } from "./lattice.js";
import { WorldClock } from "./world-clock.js";
import { SpawnHandler } from "./spawn-handler.js";
import { RaidHandler } from "./raid-handler.js";
import { MagicField } from "../items/magic-field.js";
import { Player } from "../player/player.js";
import { PlayerHandler } from "../player/player-handler.js";
import { GuildSystem } from "../systems/guild-system.js";
import { HouseSystem } from "../systems/house-system.js";
import { Storage } from "../core/storage.js";
import { TradeSystem } from "../systems/trade-system.js";
import { ExchangeSystem } from "../systems/exchange-system.js";
import { MailSystem } from "../communication/mail-system.js";
import { MoveSystem } from "../systems/move-system.js";
import { QuestSystem } from "../systems/quest-system.js";
import { Position } from "../core/position.js";

import {
  ServerMessagePacket,
  EffectMagicPacket,
  EffectDistancePacket
} from "../network/protocol.js";

const World = function(worldSize) {

  /*
   * Class World
   * Container for the entire game world
   */

  // The world lattice that references chunks and tiles
  this.lattice = new Lattice(worldSize);

  // Conversation channels (e.g., default, trade, world)
  this.channelManager = new ChannelManager();

  // Home system: items are loaded later
  this.houseSystem = new HouseSystem();

  // Permanent world storage
  this.storageSystem = new Storage(gameServer.sqliteDatabase.loadStorage());

  // And guilds
  this.guildSystem = new GuildSystem(gameServer.sqliteDatabase.loadGuilds());

  // Add a binary priority queue for all the game events
  this.eventQueue = new EventQueue();

  // World time
  this.clock = new WorldClock();

  // The handler for creatures
  this.creatureHandler = new CreatureHandler();

  // The handler for players
  this.playerHandler = new PlayerHandler(this);

  // The handler for combat
  this.combatHandler = new CombatHandler();

  // The handler for spawns
  this.spawnHandler = new SpawnHandler(this);

  // The handler for scheduled raids
  this.raidHandler = new RaidHandler(this);

  // System for player trades
  this.tradeSystem = new TradeSystem();

  // System for item and currency exchanges with NPCs
  this.exchangeSystem = new ExchangeSystem();

  // System that addresses, stamps and delivers mail
  this.mailSystem = new MailSystem();

  // System that moves things between tiles, containers and equipment
  this.moveSystem = new MoveSystem();

  // System that creates and delivers one-time quest rewards
  this.questSystem = new QuestSystem();

  // Delegate and expose these functions
  this.getSpectatingChunks = this.lattice.getSpectatingChunks.bind(this.lattice);
  this.findAvailableTile = this.lattice.findAvailableTile.bind(this.lattice);
  this.getTileFromWorldPosition = this.lattice.getTileFromWorldPosition.bind(this.lattice);
  this.withinBounds = this.lattice.withinBounds.bind(this.lattice);
  this.getChunkFromWorldPosition = this.lattice.getChunkFromWorldPosition.bind(this.lattice);
  this.findPath = this.lattice.findPath.bind(this.lattice);

}

World.prototype.getAffectedArea = function(source, target, area, size) {

  /*
   * World.getAffectedArea
   * Evaluates the `area` shape (an Area.* function)
   */

  let affected = new Array();

  let sourcePosition = source.getPosition();
  let targetPosition = target.getPosition();

  // A self-centered cast starts on the caster; only a cast aimed elsewhere needs a clear path to it
  if(!sourcePosition.equals(targetPosition) && !this.hasLineOfEffectBetweenPositions(sourcePosition, targetPosition)) {
    return affected;
  }

  for(let position of area(source, target, size)) {

    let tile = this.getTileFromWorldPosition(position);

    if(tile === null) {
      continue;
    }

    // Every area spreads from its target: self casts use the source itself as their target
    if(!this.hasLineOfEffectBetweenPositions(targetPosition, tile.getPosition())) {
      continue;
    }

    affected.push(position);

  }

  return affected;

}

World.prototype.getHarmfulArea = function(source, target, area, size) {

  /*
   * World.getHarmfulArea
   * Returns the affected area of an offensive spell: the reachable tiles with the protected ones left
   * out, so a spell never damages, nor even shows, on a protection zone. Benign area spells keep using
   * getAffectedArea, because healing legitimately reaches into a protection zone
   */

  return this.getAffectedArea(source, target, area, size).filter(position => {
    let tile = this.getTileFromWorldPosition(position);
    return tile !== null && !tile.isProtectionZone();
  });

}

World.prototype.tick = function() {

  /*
   * World.tick
   * Called every server frame (20x per second)
   */

  // World clock
  this.clock.tick();

  // Handle all the events scheduled in the internal event queue
  this.eventQueue.tick();

  // Snapshot every creature in the player-activated chunks before any of them think
  let creatures = this.getActiveCreatures(this.playerHandler.getConnectedPlayers());

  for(let creature of creatures) {
    if(this.creatureHandler.isCreatureActive(creature)) {
      this.thinkCreature(creature);
    }
  }

}

World.prototype.thinkCreature = function(creature) {

  /*
   * World.thinkCreature
   * Lets a single creature think
   */

  // For safety
  try {
    creature.think();
  } catch(error) {
    this.removeFailedCreature(creature, error);
  }

}

World.prototype.removeFailedCreature = function(creature, error) {

  /*
   * World.removeFailedCreature
   * Takes a creature that could not think out of the world and says why
   */

  console.error(error);

  // A player leaves through the player path so that their character is still saved
  if(creature instanceof Player) {
    return this.removePlayer(creature);
  }

  this.creatureHandler.removeCreatureFromWorld(creature);

}

World.prototype.getActiveCreatures = function(players) {

  /*
   * World.getActiveCreatures
   * Returns the set of active creatures
   */

  // Snapshot every creature in the player-activated chunks before any of them think: a creature
  let creatures = new Set();

  for(let chunk of this.lattice.getActiveChunks(players)) {
    for(let creature of chunk.getCreatures()) {
      creatures.add(creature);
    }
  }

  return creatures;

}

World.prototype.getCreaturesInArea = function(fromPosition, toPosition) {

  /*
   * World.getCreaturesInArea
   * Returns every creature within an inclusive rectangular area on one floor
   */

  let creatures = new Set();

  if(fromPosition.z !== toPosition.z) {
    return creatures;
  }

  let fromX = Math.min(fromPosition.x, toPosition.x);
  let toX = Math.max(fromPosition.x, toPosition.x);
  let fromY = Math.min(fromPosition.y, toPosition.y);
  let toY = Math.max(fromPosition.y, toPosition.y);

  for(let x = fromX; x <= toX; x++) {
    for(let y = fromY; y <= toY; y++) {
      let tile = this.getTileFromWorldPosition(new Position(x, y, fromPosition.z));

      for(let creature of tile?.getCreatures() ?? []) {
        creatures.add(creature);
      }
    }
  }

  return creatures;

}

World.prototype.getHouse = function(houseId) {

  /*
   * World.getHouse
   * Returns the house from a specific identifier
   */

  return this.houseSystem.getHouse(houseId);

}

World.prototype.addThing = function(position, thing) {

  /*
   * World.addThing
   * Adds an existing thing to the tile at a specific position
   */
  
  let tile = this.getTileFromWorldPosition(position);
  
  if(tile === null) {
    return false;
  }
  
  if(thing === null) {
    return false;
  }
  
  // Magic field
  if(thing instanceof MagicField) {
    return tile.addMagicField(thing);
  }
  
  tile.addThing(thing);
  tile.refresh();
  return true;

}

World.prototype.createThing = function(position, id, count = 1) {

  /*
   * World.createThing
   * Creates a new thing from an identifier and adds it to the tile at a position
   */

  let tile = this.getTileFromWorldPosition(position);

  if(tile === null) {
    return false;
  }
  
  // Cannot add the thing because it is occupied
  if(tile.isOccupied()) {
    return false;
  }

  // Create the thing
  let thing = gameServer.database.createThing(id);

  if(thing === null) {
    return false;
  }

  // A fluid carries its type here, where a stackable carries its quantity
  thing.setSubtype(count);

  // Magic fields
  if(thing instanceof MagicField) {
    return tile.addMagicField(thing);
  }

  tile.addThing(thing);
  tile.refresh();
  return true;

}

World.prototype.createField = function(position, id, source = null) {

  /*
   * World.createField
   * Lays a magic field at the position and records its creator before it can affect any creature already
   * standing there. Refuses protection zones, occupied tiles, invalid identifiers and out-of-bounds positions
   */

  let tile = this.getTileFromWorldPosition(position);

  if(tile === null || tile.isProtectionZone() || tile.isOccupied()) {
    return false;
  }

  let field = gameServer.database.createThing(id);

  if(!(field instanceof MagicField)) {
    if(field !== null) {
      field.cleanup();
    }
    return false;
  }

  field.setSource(source);

  return tile.addMagicField(field);

}

World.prototype.createFieldArea = function(source, target, geometry, size, id) {

  /*
   * World.createFieldArea
   * Lays a field over the offensive area and returns how many tiles actually took one
   */

  let placed = 0;

  for(let position of this.getHarmfulArea(source, target, geometry, size)) {
    if(this.createField(position, id, source)) {
      placed++;
    }
  }

  return placed;

}

World.prototype.informSpectatorsPositionFloor = function(position, packet) {

  /*
   * World.informSpectatorsPositionFloor
   * Broadcasts a packet to all observers on the same floor as the given position
   */

  let chunk = this.getChunkFromWorldPosition(position);

  if(chunk === null) {
    return;
  }

  chunk.informSpectatorsFloor(position.z, packet);

}

World.prototype.informSpectatorsPosition = function(position, packet) {

  /*
   * World.informSpectatorsPosition
   * Broadcasts a packet to all observers at the given position
   */

  let chunk = this.getChunkFromWorldPosition(position);

  if(chunk === null) {
    return;
  }

  chunk.informSpectators(packet);

}

World.prototype.informSpectatorsPositionBesides = function(position, packet) {

  /*
   * World.informSpectatorsPositionBesides
   * Broadcasts a packet only to observers standing besides the given position (whisper range)
   */

  let chunk = this.getChunkFromWorldPosition(position);

  if(chunk === null) {
    return;
  }

  chunk.informSpectatorsBesides(position, packet);

}

World.prototype.addSplash = function(id, position, type) {

  /*
   * World.addSplash
   * Creates a splash item at the bottom
   */

  // The count of a splash is the fluid: a creature that does not bleed leaves nothing behind
  if(type === CONST.FLUID.NONE) {
    return;
  }

  // Create the splash and make it the right count (color)
  let splash = gameServer.database.createThing(id);

  if(splash === null) {
    return;
  }

  // Set the type of the fluid
  splash.setFluidType(type);

  let tile = this.getTileFromWorldPosition(position);
  
  if(tile === null) {
    return splash.cleanup();
  }
  
  tile.addSplash(splash);

}

World.prototype.sendDistanceEffect = function(fromPosition, toPosition, type) {

  /*
   * World.sendDistanceEffect
   * Sends a distance effect between two positions on the same floor
   */

  // Invalid
  if(!this.withinBounds(fromPosition) || !this.withinBounds(toPosition)) {
    return;
  }

  // Cannot send from one floor to another
  if(!fromPosition.isSameFloor(toPosition)) {
    return;
  }

  let packet = new EffectDistancePacket(fromPosition, toPosition, type);

  // Send the animation in both positions to make sure it is never missed
  this.informSpectatorsPosition(toPosition, packet);
  this.informSpectatorsPosition(fromPosition, packet);

}

World.prototype.sendMagicEffect = function(position, type) {

  /*
   * World.sendMagicEffect
   * Sends a magic effect to the world at a position
   */

  // Invalid
  if(!this.withinBounds(position)) {
    return;
  }

  this.informSpectatorsPosition(position, new EffectMagicPacket(position, type));

}

World.prototype.broadcastMessage = function(message, color) {

  /*
   * World.broadcastMessage
   * Broadcasts a message to all the connected players in an optional colour (red by default)
   */

  this.broadcastPacket(new ServerMessagePacket(message, color));

}

World.prototype.broadcastPacket = function(packet) {

  /*
   * World.broadcastPacket
   * Broadcasts a packet to all the connected players
   */

  for(let player of this.playerHandler.getConnectedPlayers()) {
    player.write(packet);
  }

}

World.prototype.getDataDetails = function() {

  /*
   * World.getDataDetails
   * Returns statistics of the world
   */

  return new Object({
    "time": this.clock.getTimeString()
  });
 
}

World.prototype.disconnectPlayers = function() {

  /*
   * World.disconnectPlayers
   * Disconnects all the connected players
   */

  // Copy the iterator
  let players = Array.from(this.playerHandler.getConnectedPlayers());

  // Characters were already persisted by the atomic shutdown snapshot: this is pure teardown
  for(let player of players) {

    // Disconnect all remaining sockets
    player.socketHandler.disconnect();

    // Delete from the world
    this.playerHandler.removePlayerFromWorld(player);

  }

  console.log(`Disconnected ${players.length} players.`);

}

World.prototype.scheduleRemovePlayer = function(player) {

  /*
   * World.scheduleRemovePlayer
   * Either immediately removes the player or schedules an event in the future
   */

  // If the player is not in combat we can immediately remove the player
  if(!player.isInCombat() || gameServer.isClosed()) {
    return this.removePlayer(player);
  }

  // Otherwise schedule a logout event when the combat lock drops
  player.logoutEvent = this.eventQueue.addEvent(
    this.removePlayer.bind(this, player),
    player.combatLock.getRemainingFrames()
  );

}

World.prototype.hasLineOfSight = function(source, target) {

  /*
   * World.hasLineOfSight
   * Returns true if the other passed position is in the line of sight
   */

  let two = target.getPosition();

  // Bound the ray before Bresenham interpolation.
  if(!source.canSee(two)) {
    return false;
  }

  return this.hasLineOfSightBetweenPositions(source.getPosition(), two);

}

World.prototype.canThrowTo = function(source, target) {

  /*
   * World.canThrowTo
   * Returns whether the source may throw an item onto the target tile. The reach is the client
   * viewport; sight is clear on the same floor, one floor up, or straight down a shaft above the target
   */

  let from = source.getPosition();
  let to = target.getPosition();

  // The target must lie within the viewport the client draws around the thrower
  if(Math.abs(from.x - to.x) >= 9 || Math.abs(from.y - to.y) >= 7) {
    return false;
  }

  // On the thrower's own floor the line is either clear or arced a floor up over the obstacle
  if(from.z === to.z) {
    return this.hasThrowSightSameFloor(from, to);
  }

  // A throw never crosses between the surface and the underground
  if(Math.floor(from.z / CONFIG.WORLD.CHUNK.DEPTH) !== Math.floor(to.z / CONFIG.WORLD.CHUNK.DEPTH)) {
    return false;
  }

  // Upward reaches one floor: lifted through the open ceiling, then thrown across the floor it lands on
  if(to.z > from.z) {

    if(to.z - from.z > 1) {
      return false;
    }

    return this.isFloorOpen(from.addVector(0, 0, 1)) && this.hasThrowSightOnFloor(from, to, to.z);

  }

  // Downward drops the shaft above the target: it must be open, and the line cleared on the thrower's floor
  for(let z = to.z + 1; z <= from.z; z++) {

    if(!this.isFloorOpen(new Position(to.x, to.y, z))) {
      return false;
    }

  }

  return this.hasThrowSightOnFloor(from, to, from.z);

}

World.prototype.hasThrowSightSameFloor = function(from, to) {

  /*
   * World.hasThrowSightSameFloor
   * Same-floor throw sight: a clear line, or one arced a floor up when the obstacle is on the ground,
   * which needs the ceiling above both ends open and a clear line on the floor above
   */

  if(this.hasThrowSightOnFloor(from, to, from.z)) {
    return true;
  }

  return this.isFloorOpen(from.addVector(0, 0, 1)) &&
         this.isFloorOpen(to.addVector(0, 0, 1)) &&
         this.hasThrowSightOnFloor(from, to, from.z + 1);

}

World.prototype.hasThrowSightOnFloor = function(from, to, z) {

  /*
   * World.hasThrowSightOnFloor
   * Returns whether a projectile line between the two columns is clear on a single given floor
   */

  return this.hasLineOfSightBetweenPositions(from.addVector(0, 0, z - from.z), to.addVector(0, 0, z - to.z));

}

World.prototype.isFloorOpen = function(position) {

  /*
   * World.isFloorOpen
   * Returns whether a throw can pass through this floor: an unloaded or empty tile is open, and a solid
   * floor or a blocking item stops it
   */

  let tile = this.getTileFromWorldPosition(position);

  return tile === null || !tile.blocksThrowThrough();

}

World.prototype.hasLineOfEffect = function(source, target) {

  /*
   * World.hasLineOfEffect
   * Returns true if a magic effect can travel from the source and land on the target
   */

  if(!this.hasLineOfSight(source, target)) {
    return false;
  }

  let tile = this.getTileFromWorldPosition(target.getPosition());

  return tile !== null && !tile.isBlockMagicEffect();

}

World.prototype.hasLineOfSightBetweenPositions = function(one, two) {

  /*
   * World.hasLineOfSightBetweenPositions
   * Returns true if there is an unobstructed projectile path between two positions
   */

  // Always true if the positions are adjacent
  if(one.besides(two)) {
    return true;
  }

  // The positions must be on the same floor
  if(one.z !== two.z) {
    return false;
  }

  // Interpolate the positions
  for(let position of Geometry.bresenham(one, two)) {

    let tile = this.getTileFromWorldPosition(position);

    if(tile === null) {
      continue;
    }

    // Found a tile that blocks projectiles
    if(tile.isBlockProjectile()) {
      return false;
    }

  }

  // No collision were detected
  return true;

}

World.prototype.hasLineOfEffectBetweenPositions = function(one, two) {

  /*
   * World.hasLineOfEffectBetweenPositions
   * Returns true if a magic effect can travel between and land on the two positions
   */

  if(!this.hasLineOfSightBetweenPositions(one, two)) {
    return false;
  }

  let tile = this.getTileFromWorldPosition(two);

  return tile !== null && !tile.isBlockMagicEffect();

}

World.prototype.removePlayer = function(player, disconnectOptions = null) {

  /*
   * World.removePlayer
   * Removes a player from the game world and stored its informaton in the database
   */

  // Bounce if the player no longer exists
  if(!this.playerHandler.isOnline(player.getName())) {
    return;
  }

  // Disconnect all sockets spectating the player
  player.socketHandler.disconnect(disconnectOptions);

  // Save the character information to the database
  gameServer.sqliteDatabase.saveCharacter(player);

  // Delete from the world
  this.playerHandler.removePlayerFromWorld(player);

}

export { World };
