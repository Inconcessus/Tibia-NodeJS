import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { Item } from "../items/item.js";
import { Geometry } from "../core/geometry.js";
import { Thing } from "../items/thing.js";
import { Corpse } from "../items/corpse.js";
import { Mailbox } from "../items/mailbox.js";
import { Trashholder } from "../items/trashholder.js";
import { MagicField } from "../items/magic-field.js";
import { Teleporter } from "../items/teleporter.js";
import { Player } from "../player/player.js";
import { Monster } from "../creatures/monster.js";
import { PathfinderNode } from "./pathfinder-node.js";
import { OTBBitFlag, TileFlag } from "../core/bitflag.js";
import { TilePacket } from "../network/protocol.js";
import { Splash } from "../items/fluid-splash.js";

const Tile = function(id, position) {

  /*
   * Class Tile
   * Container for a single world tile
   */

  // Tiles also inherit from thing
  Thing.call(this, id);

  // Reference the position
  this.position = position;

}

Tile.prototype = Object.create(Thing.prototype);
Tile.prototype.constructor = Tile;

Tile.prototype.isAccessibleBy = function(player) {

  /*
   * Tile.isAccessibleBy
   * Returns true if the player is allowed on or in the thing: only house tiles restrict access
   */

  return true;

}

Tile.prototype.canOpenDoor = function(player) {

  /*
   * Tile.canOpenDoor
   * Returns true if the player may work a door on the tile: only house tiles restrict this
   */

  return true;

}

Tile.prototype.getCorpse = function() {

  /*
   * Tile.getCorpse
   * Returns the topmost corpse lying on the tile, or null when nothing died here
   */

  let items = this.getItems();

  // The most recent corpse lies on top of any that came before it
  for(let index = items.length - 1; index >= 0; index--) {
    if(items[index] instanceof Corpse) {
      return items[index];
    }
  }

  return null;

}

Tile.prototype.getClass = function(Class) {

  for(let item of this.getItems()) {
    if(item instanceof Class) {
      return item;
    }
  }

  return null;

}

Tile.prototype.getMailbox = function() {

  /*
   * Tile.getMailbox
   * Return the mailbox if present
   */

  return this.getClass(Mailbox);

}

Tile.prototype.applyFields = function(creature) {

  /*
   * Tile.applyFields
   * Applies (magic) fields to the creature
   */

  for(let item of this.getItems()) {

    if(!(item instanceof MagicField)) {
      continue;
    }

    return item.applyTo(creature);

  } 
      
}  

Tile.prototype.getMonster = function() {

  /*
   * Tile.getMonster
   * Returns a monster on the field
   */

  for(let creature of this.getCreatures()) {
    if(creature instanceof Monster) {
      return creature;
    }
  }

  return null;

}

Tile.prototype.getPlayer = function() {

  /*
   * Tile.getPlayer
   * Returns the first encountered player on the tile
   */

  for(let creature of this.getCreatures()) {
    if(creature instanceof Player) {
      return creature;
    }
  }

  return null;

}

Tile.prototype.getNeighbours = function() {

  /*
   * Tile.getNeighbours
   * Returns the adjacent tiles of the tile including itself 
   */

  // Does not exist
  if(this.neighbours === undefined) {
    return new Array(this);
  }

  return this.neighbours;

}

Tile.prototype.getCreatures = function() {

  /*
   * Tile.getCreatures
   * Returns the creatures property as Set from the tile
   */

  // Get a new set
  if(this.creatures === undefined) {
    return new Set();
  }

  return this.creatures;

}

Tile.prototype.getAdjacentPlayers = function() {

  /*
   * Tile.getAdjacentPlayers
   * Returns all players on or adjacent to the tile
   */

  let players = new Set();

  for(let neighbour of this.getNeighbours()) {
    for(let creature of neighbour.getCreatures()) {
      if(creature instanceof Player) {
        players.add(creature);
      }
    }
  }

  return players;

}

Tile.prototype.teleportContentsBy = function(x, y, z) {

  /*
   * Tile.teleportContentsBy
   * Teleports every creature and item on the tile to the tile at the given relative offset, e.g. to
   * carry whatever rests on a bridge to safety when its planks are removed
   */

  let destination = gameServer.world.getTileFromWorldPosition(this.getPosition().addVector(x, y, z));

  if(destination === null) {
    return;
  }

  // Carry the creatures across first so nothing is left standing over the gap
  for(let creature of Array.from(this.getCreatures())) {
    gameServer.world.creatureHandler.teleportCreature(creature, destination.getPosition());
  }

  // Then hand every item over: removeThing takes the whole thing and returns it to re-add
  for(let item of Array.from(this.getItems())) {
    destination.addThing(this.removeThing(item));
  }

}

Tile.prototype.getFriction = function() {

  /*
   * Tile.getFriction
   * Returns the ground friction of the tile
   */

  return this.getAttribute("friction");

}

Tile.prototype.addCreature = function(creature) {

  /*
   * Tile.addCreature
   * Adds the reference of a creature to the tile
   */

  if(this.creatures === undefined) {
    this.creatures = new Set();
  }

  this.creatures.add(creature);

}

Tile.prototype.emitEnter = function(creature) {

  /*
   * Tile.emitEnter
   * Announces that a creature came to stand on the tile
   */

  this.emit("enter", this, creature);

}

Tile.prototype.emitExit = function(creature) {

  /*
   * Tile.emitExit
   * Announces that a creature left the tile
   */

  this.emit("exit", this, creature);

}

Tile.prototype.getItems = function() {

  /*
   * Tile.getItems
   * Returns the items on the tile or an empty array when it has none
   */

  if(this.items === undefined) {
    return new Array();
  }

  return this.items;

}

Tile.prototype.getItem = function(id) {

  /*
   * Tile.getItem
   * Returns the first item with the requested server identifier or null when it is absent
   */

  for(let item of this.getItems()) {
    if(item.getId() === id) {
      return item;
    }
  }

  return null;

}

Tile.prototype.hasItem = function(id) {

  /*
   * Tile.hasItem
   * Returns true when the tile contains an item with the requested server identifier
   */

  return this.getItem(id) !== null;

}

Tile.prototype.addItem = function(id, count = 1) {

  /*
   * Tile.addItem
   * Creates an item by server identifier and adds it to this tile
   */

  let thing = gameServer.database.createThing(id);

  if(thing === null) {
    return false;
  }

  if(count > 1) {
    thing.setCount(count);
  }

  if(!this.addThing(thing)) {
    thing.cleanup();
    return false;
  }

  return true;

}

Tile.prototype.removeItem = function(id, count = null) {

  /*
   * Tile.removeItem
   * Removes and destroys an item with the requested server identifier
   */

  let thing = this.getItem(id);

  if(thing === null) {
    return false;
  }

  let removed = this.removeThing(thing, count ?? thing.getCount());

  if(removed === null) {
    return false;
  }

  removed.cleanup();
  return true;

}

Tile.prototype.moveItemTo = function(id, tile) {

  /*
   * Tile.moveItemTo
   * Moves the first item with the requested server identifier to another tile
   */

  let thing = this.getItem(id);

  if(thing === null || tile === null) {
    return false;
  }

  let removed = this.removeThing(thing);

  if(removed === null) {
    return false;
  }

  if(tile.addThing(removed)) {
    return true;
  }

  this.addThing(removed);
  return false;

}

Tile.prototype.hasMagicField = function() {

  /*
   * Tile.hasMagicField
   * Returns true if one of the items on the tile is a magic field
   */

  // Go over all items
  for(let item of this.getItems()) {
    if(item instanceof MagicField) {
      return true;
    }
  }

  return false;

}

Tile.prototype.getMagicField = function() {

  /*
   * Tile.getMagicField
   * Returns the magic field on the tile or null when there is none
   */

  for(let item of this.getItems()) {
    if(item instanceof MagicField) {
      return item;
    }
  }

  return null;

}

Tile.prototype.addMagicField = function(thing) {

  /*
   * Tile.addMagicField
   * Adds a magic field to the tile, overwriting any existing field that permits it
   */

  if(!(thing instanceof MagicField)) {
    return false;
  }

  // A permanent field (a campfire, a searing fire) resists being overwritten by a freshly laid one
  let field = this.getMagicField();
  if(field !== null && !field.isReplaceable()) {
    return false;
  }

  // Go over all items
  for(let [ index, item ] of this.getItems().entries()) {
    if(item instanceof MagicField) {
      this.remove(index).cleanup();
    }
  }

  // Add it
  this.add(thing);

  // Apply an independent condition to every creature already standing in the field
  for(let creature of this.getCreatures()) {
    thing.applyTo(creature);
  }

  return true;

}

Tile.prototype.addSplash = function(thing) {

  /*
   * Tile.addSplash
   * Adds a fluid splash to the tile underneath everything else that lies there
   */

  let items = this.getItems();

  // A splash pours over the one that is already here: the replacement announces itself
  if(items.length > 0 && items[0] instanceof Splash) {
    return items[0].replace(thing) !== null;
  }

  // A splash lies underneath everything else that is already on the tile
  this.createItems().unshift(thing);

  return this.finishAdd(thing);

}

Tile.prototype.getPushableItems = function() {

  let items = new Array();

  for(let item of this.getItems()) {

    if(!item.isMoveable()) {
      continue;
    }

    // Unique things are never shoved aside
    if(item.hasUniqueId()) {
      continue;
    }

    if(!item.isBlockPathfind() && !item.isBlockSolid()) {
      continue;
    }

    items.push(item);

  }

  return items;

}

Tile.prototype.pushItems = function() {

  /*
   * Tile.pushItems
   * Pushes items to a random available adjacent tile
   */

  let items = this.getPushableItems();

  if(items.length === 0) {
    return;
  }

  let neighbours = Array.from(this.getNeighbours());

  while(neighbours.length > 0) {

    let tile = neighbours.popRandom();

    if(tile === this || tile.isOccupiedAny() || tile.hasDestination()) {
      continue;
    }

    // Move all pushable items
    for(let item of items) {
      tile.addThing(this.removeThing(item));
    }

    return this.refresh();

  }

  // Fallthrough
  for(let item of items) {
    this.removeThing(item);
  }

  gameServer.world.sendMagicEffect(this.getPosition(), CONST.EFFECT.MAGIC.POFF);

}

Tile.prototype.pushCreatures = function(pusher, fromTile) {

  /*
   * Tile.pushCreatures
   * Clears the arrival tile of the creatures the pusher walks over: its own summons yield however
   * heavy they are, other monsters only when they are light enough. Both are shoved to a free tile
   * and are destroyed only when there is nowhere left to put them
   */

  // Snapshot first: displacing a creature mutates the tile creature set
  for(let creature of Array.from(this.getCreatures())) {

    if(pusher.canDisplace(creature)) {
      this.shoveCreature(creature, fromTile);
    }

  }

}

Tile.prototype.shoveCreature = function(creature, fromTile) {

  /*
   * Tile.shoveCreature
   * Relocates a creature to a random free cardinal neighbour, killing it when it is boxed in.
   * Diagonals are never used and the tile the pusher came from is excluded so the pair never swaps
   */

  let positions = this.getPosition().getCardinals();

  while(positions.length > 0) {

    let tile = gameServer.world.getTileFromWorldPosition(positions.popRandom());

    if(tile === fromTile || creature.isTileOccupied(tile)) {
      continue;
    }

    // Being shoved costs the creature a step: lock its own movement so it cannot walk off at once
    creature.lockMovement(creature.getStepDuration(tile));

    return gameServer.world.creatureHandler.moveCreature(creature, tile.getPosition());

  }

  // Nowhere to go: the creature is crushed
  this.crushCreature(creature);

}

Tile.prototype.crushCreature = function(creature) {

  /*
   * Tile.crushCreature
   * Kills a creature standing on the tile, leaving a splash of its blood behind
   */

  gameServer.world.sendMagicEffect(creature.getPosition(), creature.getBloodType());
  creature.die();

}

Tile.prototype.addThing = function(thing, index) {

  /*
   * Tile.addThing
   * Decaying items however, may need to be inserted with the appropriate index
   */

  // Nothing is never laid on a tile: a null in the stack breaks every reader of it
  if(thing === null) {
    return false;
  }

  // Get a reference to the previous top item
  let currentThing = this.peekIndex();

  if(currentThing instanceof Item) {

    if(currentThing.isStackableWith(thing)) {
      return this.addStackable(currentThing, thing);
    }

  }

  return this.add(thing);

}

Tile.prototype.internalAddThing = function(thing) {

  /*
   * Tile.internalAddThing
   * Internal function to push a thing on the tile without any checks
   */

  this.createItems().push(thing);
  thing.setParent(this);

}

Tile.prototype.add = function(thing) {

  /*
   * Tile.add
   * Private function to push an item to the container
   */

  // A splash lies at the bottom regardless of who adds it
  if(thing instanceof Splash) {
    return this.addSplash(thing);
  }

  this.createItems().push(thing);

  return this.finishAdd(thing);

}

Tile.prototype.createItems = function() {

  /*
   * Tile.createItems
   * Returns the item array to write to and creates it when the tile does not have one yet
   */

  if(this.items === undefined) {
    this.items = new Array();
  }

  return this.items;

}

Tile.prototype.finishAdd = function(thing) {

  /*
   * Tile.finishAdd
   * Adopts a thing that was just placed on the stack and informs the spectators
   */

  thing.setParent(this);

  this.refresh();
  this.emit("add", this, thing);

  return true;

}

Tile.prototype.hasElevation = function() {

  /*
   * Tile.hasElevation
   * Returns true if the tile has sufficient elevation to bring the player to another level
   */


  return this.getItems().filter(item => item.hasHeight()).length >= 3;

}

Tile.prototype.hasSupportingSurface = function() {

  /*
   * Tile.hasSupportingSurface
   * Returns true when every solid item on an otherwise walkable tile has height and can therefore
   * support non-solid items, such as a counter or table.
   */

  if(this.isBlockSolid()) {
    return false;
  }

  let blockers = this.getItems().filter(item => item.isBlockSolid());

  return blockers.length > 0 && blockers.every(item => item.hasHeight());

}

Tile.prototype.hasDestination = function() {

  /*
   * Tile.hasDestination
   * Returns true when the tile leads elsewhere at all, for anyone
   */

  // Could be a teleporter or floor change (stair?)
  if(this.getFloorChange() !== null) {
    return true;
  }

  if(!this.hasItems()) {
    return false;
  }

  return this.getTeleporterDestination() !== null;

}

Tile.prototype.removeThing = function(thing, count) {

  /*
   * Tile.removeThing
   * Removes a number of a particular thing from the tile and returns what was actually taken
   */

  let index = this.getItems().indexOf(thing);

  if(index === -1) {
    return null;
  }

  // A named thing is taken where it lies: removeIndex always takes the top of the stack instead
  let removed = this.takeIndex(index, count);

  this.refresh();

  return removed;

}

Tile.prototype.takeIndex = function(index, count) {

  /*
   * Tile.takeIndex
   * Takes a count from the thing lying at an exact index, splitting a stack that is taken in part
   */

  let thing = this.getItems()[index];

  // A thing that does not stack is taken whole, and so is a stack that is not taken in part
  if(!thing.isStackable() || !(count < thing.getCount())) {
    return this.remove(index);
  }

  thing.setCount(thing.getCount() - count);

  // Part of a stack leaves the tile too: what is taken is announced like any other departure
  let removed = gameServer.database.createThing(thing.getId()).setCount(count);

  this.emit("remove", this, removed);

  return removed;

}

Tile.prototype.replaceThing = function(currentThing, newThing) {

  /*
   * Tile.replaceThing
   * Replaces the thing with another thing (may be null)
   */

  // Attempt to find a reference to the current item
  let index = this.getItems().indexOf(currentThing);

  if(index === -1) {
    return null;
  }

  this.internalReplace(index, newThing).cleanup();

  // Write changes
  this.informSpectators(new TilePacket(this));

  return newThing;

}

Tile.prototype.internalReplace = function(index, newThing) {

  /*
   * Tile.internalReplace
   * Internal function replace an item with another in the container
   */

  // Nothing new, remove
  if(newThing === null) {
    return this.remove(index);
  }

  // Update the parent of the new item
  newThing.setParent(this);

  // Replace it
  let thing = this.items.splice(index, 1, newThing).pop();
  thing.setParent(null);

  // A replacement is one thing leaving and another arriving in its place
  this.emit("remove", this, thing);
  this.emit("add", this, newThing);

  return thing;

}

Tile.prototype.replace = function(id) {

  /*
   * Tile.replace
   * Implements the replace function for a tile: slightly different than for other things
   */

  // Simply update the identifier of the tile
  this.id = id;

  // We have to refresh pathfinding for the tile
  gameServer.world.lattice.enablePathfinding(this, true);

  // A pending decay belonged to the previous identifier
  if(this.scheduledDecayEvent) {
    this.scheduledDecayEvent.cancel();
  }

  // If the new identifier is said to be decaying (e.g., pickholes)
  if(this.isDecaying()) {
    this.scheduledDecayEvent = this.scheduleDecay();
  }

  this.informSpectators(new TilePacket(this));

}

Tile.prototype.isTopParent = function() {

  /*
   * Tile.isTopParent
   * Returns true because a tile is always the top of the parent chain
   */

  return true;

}

Tile.prototype.getParent = function() {

  /*
   * Tile.getParent
   * Returns the parent of a particular thing
   */

  return null;

}

Tile.prototype.writeWeight = function() {

  /*
   * Tile.writeWeight
   * Ignores a weight change because a tile exposes no weight-derived state
   */

}

Tile.prototype.getScore = function() {
  
  /*
   * Tile.getScore
   * Returns the A* score of the pathfinding node on the tile
   */

  // Currently implemented as a constant
  return this.pathfinderNode.getScore();
  
}

Tile.prototype.getPosition = function() {

  /*
   * Tile.getPosition
   * Returns the position of the tile
   */

  return this.position;

}

Tile.prototype.getWeight = function(current) {

  /*
   * Tile.getWeight
   * Returns the A* cost of walking on a tile
   */

  // A diagonal step takes twice as long to walk as a straight one: but only take it when it is REALLY needed
  if(Geometry.isDiagonal(this.getPosition(), current.getPosition())) {
    return 3 * this.getFriction();
  }

  // Currently implemented as a constant
  return this.getFriction(); 

}

Tile.prototype.getNumberItems = function() {

  /*
   * Tile.getNumberItems
   * Returns the number of items on the tile
   */

  return this.getItems().length;

}

Tile.prototype.getFloorChange = function() {

  /*
   * Tile.getFloorChange
   * Returns where the floor has a change event or null
   */

  // Tiles with null identifier do not have a floor change
  if(this.id === 0) {
    return null;
  }

  // May be in the flags
  if(this.hasFlag(OTBBitFlag.prototype.flags.FLAG_FLOORCHANGEDOWN)) {
    return "down"
  }

  if(this.hasAttribute("floorchange")) {
    return this.getAttribute("floorchange");
  }

  // Check all the items too
  for(let item of this.getItems()) {

    if(item.hasFlag(OTBBitFlag.prototype.flags.FLAG_FLOORCHANGEDOWN)) {
      return "down"
    } else if(item.hasFlag(OTBBitFlag.prototype.flags.FLAG_FLOORCHANGENORTH)) {
      return "north"
    } else if(item.hasFlag(OTBBitFlag.prototype.flags.FLAG_FLOORCHANGEEAST)) {
      return "east"
    } else if(item.hasFlag(OTBBitFlag.prototype.flags.FLAG_FLOORCHANGESOUTH)) {
      return "south"
    } else if(item.hasFlag(OTBBitFlag.prototype.flags.FLAG_FLOORCHANGEWEST)) {
      return "west"
    } 

  }

  return null;

}

Tile.prototype.enablePathfinding = function() {

  /*
   * Tile.enablePathfinding
   * Creates a new A* pathfinding node on the tile
   */

  this.pathfinderNode = new PathfinderNode();

}

Tile.prototype.disablePathfinding = function() {

  /*
   * Tile.disablePathfinding
   * Clears A* pathfinding parameters and resets it
   */

  delete this.pathfinderNode;

}

Tile.prototype.getZoneFlags = function() {

  /*
   * Tile.getZoneFlags
   * Returns the configured zone flags of the tile
   */

  if(this.tilezoneFlags === undefined) {
    return 0;
  }

  return this.tilezoneFlags.flag;

}

Tile.prototype.setZoneFlags = function(flags) {

  /*
   * Tile.setZoneFlags
   * Sets the configured flags
   */

  // Create
  this.tilezoneFlags = new TileFlag(flags); 

}

Tile.prototype.isNoLogoutZone = function() {

  /*
   * Tile.isNoLogoutZone
   * Returns true when the tile is a no logout zone
   */

  return this.tilezoneFlags !== undefined && this.tilezoneFlags.get(TileFlag.prototype.flags.TILESTATE_NOLOGOUT);

}

Tile.prototype.isProtectionZone = function() {

  /*
   * Tile.isProtectionZone
   * Returns true when the tile is a protection zone and cannot be entered by monsters
   */

  return this.tilezoneFlags !== undefined && this.tilezoneFlags.get(TileFlag.prototype.flags.TILESTATE_PROTECTIONZONE);

}

Tile.prototype.isBlockPathfind = function() {

  /*
   * Tile.isBlockPathfind
   * Returns true if the tile or one of its items blocks pathfinding
   */

  if(this.id === 0) {
    return true;
  }

  if(Thing.prototype.isBlockPathfind.call(this)) {
    return true;
  }

  for(let item of this.getItems()) {
    if(item.isBlockPathfind()) {
      return true;
    }
  }

  return false;

}

Tile.prototype.isBlockSolid = function() {

  /*
   * Tile.isBlockSolid
   * Returns true if the tile blocks solids
   */

  // Id of zero means nothing is there
  if(this.id === 0) {
    return true;
  }

  // Otherwise check the block solid flag
  return this.hasFlag(OTBBitFlag.prototype.flags.FLAG_BLOCK_SOLID);

}

Tile.prototype.isOccupiedAny = function() {

  /*
   * Tile.isOccupiedAny
   * Returns true if the tile is blocked by either an item or a character
   */

  if(this.isOccupied()) {
    return true;
  }

  if(this.isOccupiedCharacters()) {
    return true;
  }

  return false;

}

Tile.prototype.isOccupied = function() {

  /*
   * Tile.isOccupied
   * Returns true if the tile is somehow occupied
   */


  // The tile items contain a block solid (e.g., a wall) or an object creature stands on it
  return this.isBlockSolid() || this.isBlockSolidItems() || this.isOccupiedObjects();

}

Tile.prototype.isOccupiedObjects = function() {

  /*
   * Tile.isOccupiedObjects
   * Returns true if a creature that acts as a fixed object (e.g., a flamethrower) stands on the tile
   */

  for(let creature of this.getCreatures()) {
    if(creature.isObject()) {
      return true;
    }
  }

  return false;

}

Tile.prototype.hasItems = function() {

  /*
   * Tile.hasItems
   * Returns true if the tile has at least one item
   */

  return this.getItems().length > 0;

}


Tile.prototype.isOccupiedCharacters = function() {

  /*
   * Tile.isOccupiedCharacters
   * Returns true if the tile is occupied by any item (e.g., prevents closing a door)
   */

  return this.getCreatures().size > 0;

}

Tile.prototype.getTrashEffect = function() {

  /*
   * Tile.getTrashEffect
   * Returns the effect of destroying an item on the tile, or null when there is none to show
   */

  // Definitely not a trashholder
  if(this.id === 0) {
    return null;
  }

  // Check the tile prototype itself like lava or water
  if(this.getAttribute("type") === "trashholder") {
    return Trashholder.prototype.getTrashEffect.call(this);
  }

  for(let item of this.getItems()) {
    if(item instanceof Trashholder) {
      return item.getTrashEffect();
    }
  }

}

Tile.prototype.isTrashholder = function() {

  /*
   * Tile.isTrashholder
   * Returns true if the tile is a trashholder
   */

  // Definitely not a trashholder
  if(this.id === 0) {
    return false;
  }

  // Check the tile prototype itself like lava or water
  if(this.getAttribute("type") === "trashholder") {
    return true;
  }

  // Check the items
  for(let item of this.getItems()) {
    if(item instanceof Trashholder) {
      return true;
    }
  }

  return false;

}

Tile.prototype.getTopItem = function() {

  /*
   * Tile.getTopItem
   * Returns the item at the top of the stack
   */

  return this.peekIndex();

}

Tile.prototype.peekIndex = function() {

  /*
   * Tile.peekIndex
   * Peeks at the item at the specified index
   */

  let items = this.getItems();

  if(items.length === 0) {
    return this;
  }

  return items[items.length - 1];

}

Tile.prototype.getAddRefusal = function(thing, index) {

  /*
   * Tile.getAddRefusal
   * Returns why the thing may not come to rest on the tile, or null when it may
   */

  // Solid furniture with height is a surface: small, non-solid items may come to rest on it.
  if(this.isOccupied() && !this.hasSupportingSurface()) {
    return "You cannot add this item here.";
  }

  // A solid item needs a tile that nothing else stands on
  if(thing.isBlockSolid() && this.isOccupiedAny()) {
    return "You cannot add this item here.";
  }

  return null;

}

Tile.prototype.getMaximumAddCount = function(thing, index) {

  /*
   * Tile.getMaximumAddCount
   * Returns the maximum count of a thing that can come to rest on the tile
   */

  // A refused add takes nothing at all: this is the only way the count becomes zero
  if(this.getAddRefusal(thing, index) !== null) {
    return 0;
  }

  return CONFIG.WORLD.MAXIMUM_STACK_COUNT;

}

Tile.prototype.canAddThing = function(thing, index) {

  /*
   * Tile.canAddThing
   * Returns true if the thing can be added at the index
   */

  return true;

}

Tile.prototype.getChunk = function() {

  /*
   * Tile.getChunk
   * Returns the chunk that a tile is located in
   */

  return gameServer.world.getChunkFromWorldPosition(this.position);

}

Tile.prototype.refresh = function() {

  /*
   * Tile.refresh
   * Informs the spectators of the updated tile and drops the item reference when it is empty
   */

  this.informSpectators(new TilePacket(this));

  // No more items we can drop the reference
  if(this.getItems().length === 0) {
    delete this.items;
  }

}

Tile.prototype.informSpectators = function(packet) {

  /*
   * Tile.informSpectators
   * Informs all spectators of the tile change
   */

  return this.getChunk().informSpectators(packet);

}

Tile.prototype.removeCreature = function(creature) {

  /*
   * Tile.removeCreature
   * Removes the reference of a creature from the tile
   */

  this.creatures.delete(creature);

  if(this.creatures.size === 0) {
    delete this.creatures;
  }

}

Tile.prototype.getCreature = function() {

  /*
   * Tile.getCreature
   * Returns a single creature from the tile with given priorities
   */

  let creatures = this.getCreatures();

  // No creatures
  if(creatures.size === 0) {
    return null;
  }

  return creatures.values().next().value;

}

Tile.prototype.getTeleporter = function() {

  /*
   * Tile.getTeleporter
   * Returns the teleporter lying on the tile or null when it has none
   */

  for(let item of this.getItems()) {
    if(item instanceof Teleporter) {
      return item;
    }
  }

  return null;

}

Tile.prototype.getScriptedTeleporter = function() {

  /*
   * Tile.getScriptedTeleporter
   * Returns the teleporter that answers for itself through a unique action
   */

  let teleporter = this.getTeleporter();

  // Nothing
  if(teleporter === null || !teleporter.hasUniqueId()) {
    return null;
  }

  return teleporter;

}

Tile.prototype.getTeleporterDestination = function() {

  /*
   * Tile.getTeleporterDestination
   * Returns where the teleporter on the tile leads, or null when there is none
   */

  let teleporter = this.getTeleporter();

  if(teleporter === null) {
    return null;
  }

  return teleporter.getDestination();

}

Tile.prototype.getDestination = function() {

  /*
   * Tile.getDestination
   * Handles a floor change event by stepping on a floor change tile
   */

  let destination = null;

  // Perhaps a teleporter?
  if(this.hasItems()) {
    destination = this.getTeleporterDestination();
  }
      
  // Destination was found through teleporter
  if(destination !== null) {
    return destination;
  } 

  // A floor change on the item
  let change = this.getFloorChange();

  // Teleport to the appropriate tile
  switch(change) {
    case "north": return this.position.north().up();
    case "west": return this.position.west().up();
    case "east": return this.position.east().up();
    case "south": return this.position.south().up();
    case "down": return this.getInverseFloorChange();
  }

  return null;

}

Tile.prototype.getInverseFloorChange = function() {

  /*
   * Tile.getInverseFloorChange
   * When a tile is specified to move you down, let us see downstairs in what direction we need to move
   */

  // Get the tile below the current floor change
  let tile = gameServer.world.getTileFromWorldPosition(this.position.down());

  // There is no available tile
  if(tile === null) {
    return null;
  }
  
  // Map to the appropriate (reserved) direction
  switch(tile.getFloorChange()) {
    case "north": return tile.position.south();
    case "west": return tile.position.east();
    case "east":return tile.position.west();
    case "south": return tile.position.north();
    default: return tile.position;
  }   
    
}

Tile.prototype.scheduleDecay = function() {

  /*
   * Tile.scheduleDecay
   * Schedules a decay event for the tile
   */

  // Get the decaying properties
  let { decayTo, duration } = this.getDecayProperties();

  // Schedule the event
  return gameServer.world.eventQueue.addEventMilliseconds(this.replace.bind(this, decayTo), duration);

}

Tile.prototype.addStackable = function(currentThing, thing) {

  /*
   * Tile.addStackable
   * Adds a stackable item to another stackable item of the same type
   */

  // If we add both counts
  let expected = currentThing.count + thing.count;
  
  // Fits within the maximum stack count: update the count of the current item
  if(expected <= CONFIG.WORLD.MAXIMUM_STACK_COUNT) {
    currentThing.setCount(expected);
    this.emit("add", this, currentThing);
    return true;
  }
  
  // Stack whatever is there to the maximum and calculate the overflow
  currentThing.setCount(CONFIG.WORLD.MAXIMUM_STACK_COUNT);
  this.emit("add", this, currentThing);

  let overflow = expected - CONFIG.WORLD.MAXIMUM_STACK_COUNT;

  // Create a new thing with the overflow amount
  return this.add(gameServer.database.createThing(thing.id).setCount(overflow));

}

Tile.prototype.removeIndex = function(index, count) {

  /*
   * Tile.removeIndex
   * Removes an item count from the requested index
   */

  let thing = this.peekIndex();

  if(thing === null) {
    return null;
  }

  // The thing is not stackable: remove the currently peeked at thing but return a reference to the item
  if(!thing.isStackable()) {
    return this.pop();
  }

  // Different handling for stackable items
  return this.removeStackable(thing, count);

}

Tile.prototype.isBlockSolidItems = function() {

  /*
   * Tile.isBlockSolidItems
   * Returns true if the items on the tile are block solid
   */

  for(let item of this.getItems()) {
    if(item.isBlockSolid()) {
      return true;
    }
  }

  return false;


}

Tile.prototype.isBlockMagicEffect = function() {

  /*
   * Tile.isBlockMagicEffect
   * Returns true if a magic effect cannot land on this tile
   */

  // Solid ground such as water and lava may receive effects, but solid items and anything that
  // stops projectiles may not
  return this.isBlockSolidItems() || this.isBlockProjectile();

}

Tile.prototype.removeStackable = function(currentThing, count) {

  /*
   * Tile.removeStackable
   * Removes an item by an identifier and ammount
   */

  // Total or more requested than available
  if(count >= currentThing.count) {
    return this.pop();
  }

  // Reduce the existing stack
  currentThing.setCount(currentThing.count - count);

  // Create the overflow stack: what is taken off the stack still leaves the tile
  let removed = gameServer.database.createThing(currentThing.id).setCount(count);

  this.emit("remove", this, removed);

  return removed;

}

Tile.prototype.pop = function() {

  /*
   * Tile.pop
   * Removes and returns the top item of the tile
   */

  return this.remove(this.getItems().length - 1);

}

Tile.prototype.remove = function(index) {

  /*
   * Tile.remove
   * Internal function force remove an item from the container
   */

  let thing = this.getItems().splice(index, 1).pop();
  thing.setParent(null);

  // Announced once the thing is gone: a listener sees the tile as it is left behind
  this.emit("remove", this, thing);

  return thing;

}

Tile.prototype.pushThing = function(thing) {

  /*
   * Tile.pushThing
   * Pushes a thing to the tile without any checks
   */

  this.add(thing);

}

Tile.prototype.isBlockProjectile = function() {

  /*
   * Tile.isBlockProjectile
   * Returns true when the ground or anything standing on it stops a projectile
   */

  // Nothing is there at all, and nothing is what it stops
  if(this.id === 0) {
    return false;
  }

  // Rock and walls are drawn as the ground itself and stop a projectile on their own
  if(this.hasFlag(OTBBitFlag.prototype.flags.FLAG_BLOCK_PROJECTILE)) {
    return true;
  }

  // Go over all items to see if any block the projectile
  for(let item of this.getItems()) {
    if(item.isBlockProjectile()) {
      return true;
    }
  }

  return false;

}

Tile.prototype.blocksThrowThrough = function() {

  /*
   * Tile.blocksThrowThrough
   * Returns whether a thrown item is stopped as it passes through this floor between levels: any solid
   * ground stops it, and empty air stops it only when an item resting there blocks the way
   */

  // A floor is solid and cannot be thrown through
  if(this.id !== 0) {
    return true;
  }

  // Empty air lets a throw pass, but isBlockProjectile ignores items on a groundless tile so an item
  // that does block the way is checked for here directly
  for(let item of this.getItems()) {
    if(item.isBlockProjectile()) {
      return true;
    }
  }

  return false;

}

export { Tile };
