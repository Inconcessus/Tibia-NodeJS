import { ThingPrototype } from "./thing-prototype.js";
import { Container } from "./container.js";
import { Corpse } from "./corpse.js";
import { Door } from "./door.js";
import { ExpertiseDoor } from "./door-expertise.js";
import { UnwantedDoor } from "./door-unwanted.js";
import { FluidContainer } from "./fluid-container.js";
import { Item } from "./item.js";
import { Key } from "./key.js";
import { Readable } from "./readable.js";
import { Writable } from "./writable.js";
import { Rune } from "./rune.js";
import { Splash } from "./fluid-splash.js";
import { Teleporter } from "./teleporter.js";
import { Depot } from "./depot.js";
import { Trashholder } from "./trashholder.js";
import { Mailbox } from "./mailbox.js";
import { MagicField } from "./magic-field.js";
import { Bed } from "./bed.js";
import { Ammunition } from "./ammunition.js";
import { Weapon } from "./weapon.js";
import { DistanceWeapon } from "./weapon-distance.js";
import { Shield } from "./shield.js";
import { Wand } from "./wand.js";
import { Hangable } from "./hangable.js";

const ThingPrototypeParser = function(things) {

  /*
   * Class ThingPrototypeParser
   * Parses item definitions to thing prototypes
   */

  this.prototypes = new Map();

  // Add to a map id -> prototype
  for(let [ id, value ] of Object.entries(things)) {
    this.prototypes.set(Number(id), new ThingPrototype(value));
  }

}

ThingPrototypeParser.prototype.swapThing = function(thing, id) {

  /*
   * ThingPrototypeParser.swapThing
   * Swaps thing with another identifier 
   */

  if(thing === null) {
    return null;
  }

  // Create the new thing
  let newThing = this.createClass(id);

  if(newThing === null) {
    return null;
  }

  // A stackable needs its count before anything writes it to a packet, exactly as a created one
  if(newThing.isStackable()) {
    newThing.setCount(1);
  }

  // Copy over the remainig duration
  let duration = thing.getRemainingDuration();
  if(duration !== null) {
    newThing.setDuration(duration);
  }

  // Schedule the decay event
  if(newThing.isDecaying()) {
    newThing.scheduleDecay();
  }

  // Copy over the action identifier
  if(thing.hasActionId()) {
    newThing.setActionId(thing.getActionId());
  }

  // Copy over the unique identifier: this also subscribes the configured unique action
  if(thing.hasUniqueId()) {
    newThing.setUniqueId(thing.getUniqueId());
  }

  // Cleanup the removed thing
  thing.cleanup();

  return newThing;

}

ThingPrototypeParser.prototype.getThingPrototype = function(id) {
  
  /*
   * ThingPrototypeParser.getThingPrototype
   * Returns the prototype of a thing with an identifier
   */
  
  // The item does not exist
  if(!this.prototypes.has(id)) {
    return null;
  }
  
  return this.prototypes.get(id);
  
} 

ThingPrototypeParser.prototype.createClass = function(id) {

  /*
   * ThingPrototypeParser.createClass
   * Creates the appropriate class entity for a particular identifier
   */

  let proto = this.getThingPrototype(id);

  // Invalid
  if(proto === null) {
    return null;
  }

  // The declared type names the class: anything that declares none is a plain item
  switch(proto.getType()) {
    case "weapon": return new Weapon(id);
    case "distance": return new DistanceWeapon(id);
    case "ammunition": return new Ammunition(id);
    case "shield": return new Shield(id);
    case "wand": return new Wand(id);
    case "readable": return new Readable(id);
    case "writeable": return new Writable(id);
    case "corpse": return new Corpse(id, Number(proto.getProperty("containerSize")));
    case "container": return new Container(id, Number(proto.getProperty("containerSize")));
    case "fluidContainer": return new FluidContainer(id);
    case "rune": return new Rune(id);
    case "key": return new Key(id);
    case "door": return new Door(id);
    case "expertise door": return new ExpertiseDoor(id);
    case "unwanted door": return new UnwantedDoor(id);
    case "teleport": return new Teleporter(id);
    case "depot": return new Depot(id);
    case "mailbox": return new Mailbox(id);
    case "trashholder": return new Trashholder(id);
    case "magicfield": return new MagicField(id);
    case "bed": return new Bed(id);
    case "splash": return new Splash(id);
    case "hangable": return new Hangable(id);
    default: return new Item(id);
  }

}

ThingPrototypeParser.prototype.createThing = function(id) {

  /*
   * ThingPrototypeParser.createThing
   * Creates a new thing from a particular identifier
   */

  let thing = this.createClass(id);

  // Invalid
  if(thing === null) {
    return null;
  }

  // Stackable set the count immediately
  if(thing.isStackable()) {
    thing.setCount(1);
  }

  // Runes and amulets have charges
  if(thing.hasAttribute("charges")) {
    thing.setCharges(thing.getAttribute("charges"));
  }

  // Schedule the decay event for the thing
  if(thing.hasAttribute("decayTo")) {
    thing.scheduleDecay();
  }

  return thing;

}

ThingPrototypeParser.prototype.getChildren = function(data) {

  /*
   * ThingPrototypeParser.getChildren
   * Returns the serialized contents of a container, or none when it was not saved carrying any
   */

  if(!Array.isArray(data.items)) {
    return new Array();
  }

  return data.items;

}

ThingPrototypeParser.prototype.fromJSON = function(data) {

  /*
   * ThingPrototypeParser.fromJSON
   * Parses an instance of thing from a .toJSON() serialization
   */

  // If null
  if(data === null) {
    return null;
  }

  // Create the thing based on the identifier
  let thing = this.createThing(data.id);

  if(thing === null) {
    return null;
  }

  // Each item restores the per-instance scalar it kept its state in
  if(data.hasOwnProperty("count")) {
    thing.setCount(data.count);
  }

  if(data.hasOwnProperty("fluidType")) {
    thing.setFluidType(data.fluidType);
  }

  if(data.hasOwnProperty("charges")) {
    thing.setCharges(data.charges);
  }

  // Recursively add items to the container
  if(thing instanceof Container) {

    for(let child of this.getChildren(data)) {

      let parsed = this.fromJSON(child);

      if(parsed === null) {
        continue;
      }

      thing.internalPushThing(parsed);

    }

  }

  // Copy the item identifier
  if(data.hasOwnProperty("actionId")) {
    thing.setActionId(data.actionId);
  }

  // Parse duration the and schedule decaying if needed
  if(data.hasOwnProperty("duration")) {
    thing.setDuration(data.duration);
    if(thing.isDecaying()) {
      thing.scheduleDecay();
    }
  }

  // Parse written text
  if(data.hasOwnProperty("content")) {
    thing.setContent(data.content);
  }

  // Authorship of written text
  if(data.hasOwnProperty("writtenBy")) {
    thing.writtenBy = data.writtenBy;
    thing.writtenAt = data.writtenAt;
  }

  return thing;

}

export { ThingPrototypeParser };
