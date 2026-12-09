import CONFIG from "#config" with { "type": "json" };
import { NPC } from "../npc/npc.js";
import { WorldParser } from "../world/world-parser.js";
import { Spawn } from "../world/spawn.js";
import { ThingPrototype } from "../items/thing-prototype.js";
import { ThingPrototypeParser } from "../items/item-parser.js";
import { HouseTile } from "../systems/house-tile.js";
import { Bed } from "../items/bed.js";
import { Door } from "../items/door.js";
import { SpellParser } from "../combat/spell-parser.js";
import { OutfitCatalog } from "../player/outfit-catalog.js";

// Data files (.js)
import conditions from "#data/conditions/conditions.js";
import monsters from "#data/monsters/monsters.js";
import events from "#data/clock/definitions.js";
import npcs from "#data/npc/catalog.js";
import doors from "#data/doors/doors.js";
import prototypeActions from "#data/prototype-actions/definitions.js";
import unique from "#data/unique/definitions.js";
import raids from "#data/raids/definitions.js";

// JSON data files
import items from "#data/items/definitions.json" with {"type": "json"};
import spawns from "#data/spawns/spawns.json" with {"type": "json"};

const GameDatabase = function() {

  /*
   * Class GameDatabase
   * Container for the database that maintains all the server data
   */

  // Parser for the world file
  this.worldParser = new WorldParser();

  // Loader for items
  this.itemParser = new ThingPrototypeParser(items);

  // Auxilliary information (js / json)
  this.monsters = monsters;

  // Loader for the universal spell effects, the player casting catalog, and the rune casting catalog
  this.spellParser = new SpellParser()

  // Catalog of the available player outfits
  this.outfitCatalog = new OutfitCatalog();

  this.npcs = npcs;
  this.doors = doors;
  this.conditions = conditions;
  this.uniqueActions = unique;

}

GameDatabase.prototype.initialize = function() {

  /*
   * GameDatabase.initialize
   * Initializes the database and loads information
   */

  // Gameworld
  this.worldParser.load(CONFIG.WORLD.WORLD_FILE);

  // Clock events are attached as callbacks
  this.attachClockEvents(events);

  // Same as prototype events
  this.attachPrototypeEvents(prototypeActions);

  // NPCs if they are enabled
  if(CONFIG.WORLD.NPCS.ENABLED) {
    this.loadNPCSpawns();
  }

  // Spawns if they are enabled
  if(CONFIG.WORLD.SPAWNS.ENABLED) {
    this.loadSpawns(spawns);
  }

  // Raids if they are enabled
  if(CONFIG.WORLD.RAIDS.ENABLED) {
    this.loadRaids(raids);
  }

}

GameDatabase.prototype.attachPrototypeEvents = function(prototypeActions) {

  /*
   * GameDatabase.attachPrototypeEvents
   * Attaches the configured prototype events that apply to all items of a certain type
   */

  // Read the definition
  for(let definition of prototypeActions) {

    // The range of item identifiers to apply it to
    let range = new Array();

    // Single, multiple, or range
    if(definition.id) {
      range = [ definition.id ];
    } else if(definition.ids) {
      range = definition.ids;
    } else if(definition.from && definition.to) {
      range = Array.prototype.range(definition.from, definition.to);
    }

    // Attach for __addPrototypeEventListener
    for(let id of range) {

      let prototype = this.getThingPrototype(id);

      if(prototype === null) {
        continue;
      }

      // Attempt to load custom script
      prototype.on(definition.on, definition.callback);

    }

  }

}

GameDatabase.prototype.getUnique = function(uid) {

  /*
   * GameDatabase.getUnique
   * Returns the unique actions of an identifier, always as an array so a thing may answer more
   * than one event (e.g. a mailbox that is both fixed with a crowbar and used to post mail)
   */

  if(uid === null) {
    return null;
  }

  if(!this.uniqueActions.has(uid)) {
    return null;
  }

  let actions = this.uniqueActions.get(uid);

  if(Array.isArray(actions)) {
    return actions;
  }

  return [actions];

}

GameDatabase.prototype.attachClockEvents = function(events) {

  /*
   * GameDatabase.attachClockEvents
   * Loads and attaches timed events to the world clock
   */

  for(let definition of events) {

    // If not enabled
    if(!definition.enabled) {
      continue;
    }

    gameServer.world.clock.on("tick", definition.script);

  }

}

GameDatabase.prototype.getDoor = function(id) {
  
  /*
   * GameDatabase.getDoor
   * Returns the door definition with the identifier or null when it is not configured
   */

  if(!this.doors.has(id)) {
    return null;
  }

  return this.doors.get(id);
  
}

GameDatabase.prototype.getCondition = function(name) {

  /*
   * GameDatabase.getCondition
   * Returns the condition emitters with the name or null when it is not configured
   */

  if(!this.conditions.has(name)) {
    return null;
  }

  return this.conditions.get(name);

}

GameDatabase.prototype.swapThing = function(thing, id) {

  /*
   * GameDatabase.swapThing
   * Swaps a thing for its counterpart with another identifier
   */

  return this.itemParser.swapThing(thing, id);

}

GameDatabase.prototype.createThing = function(id) {

  /*
   * GameDatabase.createThing
   * Creates a new thing from a particular identifier
   */

  return this.itemParser.createThing(id);

}

GameDatabase.prototype.fromJSON = function(item) {

  /*
   * GameDatabase.fromJSON
   * Parses a thing from a database JSON definition
   */

  return this.itemParser.fromJSON(item);

}

GameDatabase.prototype.getMonster = function(id) {

  /*
   * GameDatabase.getMonster
   * Returns the monsters that belongs to a particular identifier
   */

  if(!this.monsters.has(id)) {
    return null;
  }

  return this.monsters.get(id);

}

GameDatabase.prototype.getRune = function(id) {

  /*
   * GameDatabase.getRune
   * Delegates to the spell parser: returns the rune callback (casting rules) for the rune item identifier or null
   */

  return this.spellParser.getRune(id);

}

GameDatabase.prototype.getSpellFromWords = function(words) {

  /*
   * GameDatabase.getSpellFromWords
   * Delegates to the spell parser: returns the player spell that is cast by saying the passed words or null
   */

  return this.spellParser.getSpellFromWords(words);

}

GameDatabase.prototype.getPlayerSpell = function(sid) {

  /*
   * GameDatabase.getPlayerSpell
   * Delegates to the spell parser: returns the player spell (casting rules) or null when players cannot cast it
   */

  return this.spellParser.getPlayerSpell(sid);

}

GameDatabase.prototype.getSpell = function(sid) {

  /*
   * GameDatabase.getSpell
   * Delegates to the spell parser: returns the universal spell effect for the identifier or null
   */

  return this.spellParser.getSpell(sid);

}

GameDatabase.prototype.getOutfitCatalog = function() {

  /*
   * GameDatabase.getOutfitCatalog
   * Returns the catalog of the available player outfits
   */

  return this.outfitCatalog;

}

GameDatabase.prototype.getThingPrototype = function(id) {

  /*
   * GameDatabase.getThingPrototype
   * Returns the prototype of a thing with an identifier
   */

  // The item does not exist
  if(!this.itemParser.prototypes.has(id)) {
    return null;
  }

  return this.itemParser.prototypes.get(id);

}

GameDatabase.prototype.getClientId = function(id) {

  /*
   * GameDatabase.getClientId
   * Maps the server to client identifier
   */

  if(id === 0) {
    return 0;
  }

  let proto = this.getThingPrototype(id);

  if(proto === null) {
    return 0;
  }

  return proto.id;

}

GameDatabase.prototype.addHouseItems = function(tiles) {

  /*
   * GameDatabase.addHouseItems
   * Adds the configured house items to the tiles of the gameworld
   */

  for(let tile of tiles) {

    let worldTile = gameServer.world.getTileFromWorldPosition(tile.position);

    if(worldTile === null) {
      continue;
    }

    // Must be a house tile
    if(!(worldTile instanceof HouseTile)) {
      continue;
    }

    // Serialize
    for(let item of tile.items) {
      worldTile.pushThing(this.fromJSON(item));
    }

    // Restore the door state: its open/closed id on the door item, its access list on the tile
    if(tile.door) {

      // Leases saved before the access list stored just the door id
      let doorId = tile.door.id;
      let doorAccess = tile.door.access;

      if(doorId === undefined) {
        doorId = tile.door;
        doorAccess = null;
      }

      for(let item of worldTile.items) {
        if(item instanceof Door) {
          // The map definition is authoritative for permanently locked doors: a previously saved
          // house state must never restore one as its open counterpart.
          if(item.isPermanentlyLocked()) {
            continue;
          }

          if(item.id !== doorId) {
            item.replace(this.createThing(doorId));
          }
        }
      }

      worldTile.setDoorAccess(doorAccess);
    }

    // The tile has a bed
    if(tile.bed) {
      for(let item of worldTile.items) {
        if(item instanceof Bed) {
          if(tile.bed.sleeper !== null) {
            let thing = this.createThing(tile.bed.id);
            thing.setSleeper(tile.bed.sleeper);
            item.replace(thing);
          }
        }
      }
    }

  }

}

GameDatabase.prototype.loadSpawns = function(spawns) {

  /*
   * GameDatabase.loadSpawns
   * Loads all the configured spawns and associated monsters
   */

  // Read and add all the spawns
  for(let spawn of spawns) {

    if(!spawn.enabled) {
      continue;
    }

    gameServer.world.spawnHandler.addSpawn(new Spawn(spawn));

  }

}

GameDatabase.prototype.loadRaids = function(raids) {

  /*
   * GameDatabase.loadRaids
   * Registers the configured raids and arms the raid scheduler
   */

  for(let [id, data] of raids) {
    gameServer.world.raidHandler.addRaid(id, data);
  }

  gameServer.world.raidHandler.initialize();

}

GameDatabase.prototype.loadNPCSpawns = function() {

  /*
   * GameDatabase.loadNPCSpawns
   * Loads the NPC configuration from the data files
  */

  // Read and add all the NPCs to the gameworld
  for(let npc of this.npcs.values()) {

    if(!npc.enabled) {
      continue;
    }

    gameServer.world.creatureHandler.spawnNPC(npc, npc.position);

  }

}

GameDatabase.prototype.getNPC = function(id) {

  /*
   * GameDatabase.getNPC
   * Returns the NPC catalog record
   */
  
  if(!this.npcs.has(id)) {
    return null;
  }

  return this.npcs.get(id);

}

GameDatabase.prototype.createClass = function(id) {

  /*
   * GameDatabase.createClass
   * Creates the appropriate class entity for a particular identifier
   */

  return this.itemParser.createClass(id);

}

export { GameDatabase };
