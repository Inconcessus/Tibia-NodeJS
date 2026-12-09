import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };
import { OTBBitFlag } from "../core/bitflag.js";
import { Thing } from "./thing.js";

const Item = function(id) {

  /*
   * Class Item
   * Container for an item
   */

  // Inherit from a thing
  Thing.call(this, id);

}

// Inherit from event emitter
Item.prototype = Object.create(Thing.prototype);
Item.prototype.constructor = Item;

Item.prototype.getRemainingCountAvailable = function() {

  /*
   * Item.getRemainingCountAvailable
   * Returns the remaining count that can be added to the item
   */

  if(!this.isStackable()) {
    return 0;
  }

  return CONFIG.WORLD.MAXIMUM_STACK_COUNT - this.getCount();

}

Item.prototype.getChangeOnEquip = function() {

  /*
   * Item.getChangeOnEquip
   * Returns the identifier to change to on equip
   */

  return this.getAttribute("transformEquipTo");

}

Item.prototype.getChangeOnUnequip = function() {

  /*
   * Item.getChangeOnUnequip
   * Returns the identifier to change to on unequip
   */

  return this.getAttribute("transformDeEquipTo");

}

Item.prototype.getSpeed = function() {

  /*
   * Item.getSpeed
   * Returns the speed of the item
   */

  return this.getAttribute("speed");

}

Item.prototype.getArmor = function() {

  /*
   * Item.getArmor
   * Returns the armor of the item
   */

  return this.getAttribute("armor");

}

Item.prototype.isSlotType = function(type) {

  /*
   * Item.isSlotType
   * Returns true if the item is worn in the passed slot type
   */

  return this.getAttribute("slotType") === type;

}

Item.prototype.isRealSlot = function(index) {

  /*
   * Item.isRealSlot
   * Returns true if the slotType matches the index
   */

  switch(this.getAttribute("slotType")) {
    case "ring": return index === CONST.EQUIPMENT.RING;
    case "feet": return index === CONST.EQUIPMENT.BOOTS;
    default: return false;
  }

}

Item.prototype.getDefense = function() {

  /*
   * Item.getDefense
   * Returns the defense of the item
   */

  let defense = this.getAttribute("defense");

  // An item that defends nothing still answers in defense
  if(defense === null) {
    return 0;
  }

  return defense;

}

Item.prototype.getContent = function() {

  /*
   * Item.getContent
   * Returns the written content of the item
   */

  if(!this.hasOwnProperty("content")) {
    return "";
  }

  return this.content;

}

Item.prototype.getMaximumCharges = function() {

  /*
   * Item.getMaximumCharges
   * Returns the number of initial charges from the prototype definitions
   */

  // Read from the prototype
  return Number(this.getAttribute("charges"));

}

Item.prototype.getCharges = function() {

  /*
   * Item.getCharges
   * Returns the remaining charges of the item or null when the prototype has none
   */

  // Item prototype does not have charges
  if(!this.hasAttribute("charges")) {
    return null;
  }

  // Class instance
  return this.charges;

}

Item.prototype.setCharges = function(charges) {

  /*
   * Item.setCharges
   * Sets the charge property on the item
   */

  this.charges = charges;

}

Item.prototype.getFluidType = function() {

  /*
   * Item.getFluidType
   * Only fluids carry a fluid type; every other item answers none
   */

  return null;

}

Item.prototype.setCount = function(count) {

  /*
   * Item.setCount
   * Sets the count of an item between minimum and maximum
   */

  this.count = count.clamp(0, CONFIG.WORLD.MAXIMUM_STACK_COUNT);

  return this;

}

Item.prototype.hasCharges = function() {

  /*
   * Item.hasCharges
   * Returns true if the item has remaining charges
   */

  return this.hasOwnProperty("charges") && this.charges > 0;

}

Item.prototype.getSubtype = function() {

  /*
   * Item.getSubtype
   * The single scalar the count slot carries: a charge count, otherwise the stack count
   */

  if(this.hasCharges()) {
    return this.getCharges();
  }

  return this.getCount();

}

Item.prototype.setSubtype = function(value) {

  /*
   * Item.setSubtype
   * Routes a count-slot value to the field the item actually keeps it in
   */

  if(this.hasAttribute("charges")) {
    this.setCharges(value);
  } else if(this.isStackable()) {
    this.setCount(value);
  }

  return this;

}

Item.prototype.getPacketCount = function() {

  /*
   * Item.getPacketCount
   * Returns the value written in the single count field an item carries in the protocol: what it
   * means is decided by the item itself, and the client reads it by the item it belongs to
   */

  return this.getSubtype();

}

Item.prototype.getLookStats = function(adjacent) {

  /*
   * Item.getLookStats
   * Returns the look stats text of an item
   */

  let stats = new Array();

  // Stats
  if(adjacent) {

    let attack = this.getAttribute("attack");
    let defense = this.getAttribute("defense");
    let armor = this.getAttribute("armor");

    if(attack !== null) {
      stats.push(`Attack: ${attack}`);
    }

    if(defense !== null) {
      stats.push(`Defense: ${defense}`);
    }

    if(armor !== null) {
      stats.push(`Armor: ${armor}`);
    }

  }

  return stats.join(", ");

}

Item.prototype.isRotateable = function() {

  /*
   * Item.isRotateable
   * Returns true if the item is rotateable
   */

  return this.hasAttribute("rotateTo");

}

Item.prototype.getSubjectString = function() {

  /*
   * Item.getSubjectString
   * Returns the item named as a subject phrase, e.g. "a torch", "40 gold coins", "a bag"
   */

  let subject = new Array();
  let article = this.getArticle();
  let count = this.getCount();

  if(count > 1 && this.getAttribute("showcount") !== false) {
    subject.push(`${count}`);
  } else {
    if(count === 1 && article !== null) {
      subject.push(article);
    }
  }

  // Add the name, switching to the plural form when a stack is shown
  let name = this.getName();

  if(this.getAttribute("showcount") !== false) {
    if(count > 1) {
      name = this.getAttribute("plural");
    }
  }

  subject.push(name);

  return subject.join(" ");

}

Item.prototype.getLookText = function(adjacent, inLineOfSight) {

  /*
   * Item.getLookText
   * Returns the look text of an item
   */

  // Create the string
  let text = new Array();
  let count = this.getCount();

  // Keep the complete "You see ..." sentence together before adding secondary detail lines
  text.push(`${this.getSubjectString()}.`);

  let stats = this.getLookStats(adjacent);

  // Equipment stats are easier to scan on a compact line of their own
  if(stats.length > 0) {
    text.push(`(${stats})`);
  }

  let charges = this.getCharges();

  // Show charges as stat
  if(charges !== null) {
    text.push(`It has ${charges} charges remaining.`);
  }

  // Show the duration
  if(this.getAttribute("showduration")) {
    if(this.getDuration() === null) {
      text.push("It is brand-new.");
    } else {
      text.push(this.getDurationString());
    }
  }

  // Distance reading
  if(this.isDistanceReadable()) {
    let content = this.getContent();
    if(!inLineOfSight) {
      text.push("You are too far away to read it.");
    } else {
      if(content === "") {
        text.push("Nothing is written on it.");
      } else {
        text.push(`You read: ${content}`);
      }
    }
  }

  // Add description
  if(adjacent) {

    let description = this.getDescription();

    // Add the description
    if(description !== null) {
      text.push(description);
    } 

    // Add weight
    if(this.showsWeight()) {
      if(count > 1 && this.getAttribute("showcount") !== false)  {
        text.push(`They weigh ${this.getWeightString()}.`);
      } else {
        text.push(`It weighs ${this.getWeightString()}.`);
      }
    }

  }

  return "You see " + text.join("\n");

}

Item.prototype.getWeightString = function() {

  /*
   * Item.getWeightString
   * Returns the weight as an oz string
   */

  return `${this.getWeightOz().toFixed(2)}oz`;

}

Item.prototype.showsWeight = function() {

  /*
   * Item.showsWeight
   * A pickupable item states its weight when looked at, but a unique item never does
   */

  return this.isPickupable() && !this.hasUniqueId();

}

Item.prototype.consume = function(amount) {

  /*
   * Item.consume
   * Consumes the count of an item
   */

  // Consume the amount from the parent
  let parent = this.getParent();

  if(parent === null) {
    return;
  }

  parent.removeThing(this, amount);
  parent.refresh();

}

Item.prototype.consumeCharge = function() {

  /*
   * Item.consumeCharge
   * Consumes a charge of an item
   */

  if(!this.hasAttribute("charges")) {
    return;
  }

  // Consume the amount from the parent
  let parent = this.getParent();

  if(parent === null) {
    return;
  }

  // Consume a charge
  this.charges = this.charges - 1;

  // Zero charges
  if(this.charges === 0) {
    parent.removeThing(this);
  }

  parent.refresh();

}

Item.prototype.getDurationString = function() {

  /*
   * Item.getDurationString
   * Returns string representation of the number of seconds until a decay happens
   */
  
  // Calculate the number of remaining seconds
  let remainingSeconds = Math.floor(1E-3 * this.getRemainingDuration());
  let minutes = Math.ceil(remainingSeconds / 60);
  let seconds = remainingSeconds % 60;

  // Seconds or minutes
  if(remainingSeconds >= 60) {

    if(this.isDecaying()) {
      return `It will decay in ${minutes} minutes and ${seconds} seconds.`;
    } else {
      return `It has ${minutes} minutes and ${seconds} seconds remaining.`;
    }

  } else {

    if(remainingSeconds === 0) {
      return "It is about to expire.";
    }

    if(this.isDecaying()) {
      return `It will decay in ${seconds} seconds.`;
    } else {
      return `It has ${seconds} seconds remaining.`;
    }

  }

}

Item.prototype.getWeightOz = function() {

  /*
   * Item.getWeightOz
   * Returns the weight of a thing in ounces
   */

  return this.getWeight() / 100;

}

Item.prototype.getWeight = function() {

  /*
   * Item.getWeight
   * Returns the weight of a thing
   */

  let weight = this.getAttribute("weight");

  // A thing without a weight attribute weighs nothing
  if(weight === null) {
    return 0;
  }

  // Multiple the count by the individual weight
  if(this.isStackable()) {
    return this.getCount() * weight;
  }

  return weight;

}

Item.prototype.isStackableWith = function(item) {

  /*
   * Item.isStackableWith
   * Returns true if the item is stackable with another item
   */

  return this.isStackable() && 
         (this.getId() === item.getId()) &&
         (this.getCount() < CONFIG.WORLD.MAXIMUM_STACK_COUNT);

}

Item.prototype.isStackable = function() {

  /*
   * Item.isStackable
   * Returns true if the thing is stackable
   */

  return this.hasFlag(OTBBitFlag.prototype.flags.FLAG_STACKABLE);

} 

Item.prototype.hasHeight = function() {

  /*
   * Item.hasHeight
   * Returns true if the item prototype has a height
   */

  return this.hasFlag(OTBBitFlag.prototype.flags.FLAG_HAS_HEIGHT);

}

Item.prototype.isPickupable = function() {

  /*
   * Item.isPickupable
   * Returns true when the item is pickupable
   */

  return this.hasFlag(OTBBitFlag.prototype.flags.FLAG_PICKUPABLE);

}

Item.prototype.isMoveable = function() {

  /*
   * Item.isMoveable
   * Returns true when the item is moveable
   */

  return this.hasFlag(OTBBitFlag.prototype.flags.FLAG_MOVEABLE);

}

Item.prototype.toJSON = function() {

  /*
   * Item.toJSON
   * Serializes an item
   */

  return new Object({
    "id": this.id,
    "count": this.count,
    "charges": this.charges,
    "actionId": this.actionId,
    "duration": this.duration
  });

}

Item.prototype.decayCallback = function(id) {

  /*
   * Item.decayCallback
   * Callback fired when an item has to be decayed
   */

  // If there is no parent: ignore it
  if(this.getParent() === null) {
    return;
  }

  let thing = gameServer.database.createThing(id);

  // Cannot create the new thing
  if(thing === null) {
    return this.remove();
  }

  // Carry any subclass state onto the replacement (e.g. a splash keeps its fluid type)
  this.carryDecayState(thing);

  // Call the replace function
  this.replace(thing);

}

Item.prototype.carryDecayState = function(thing) {

  /*
   * Item.carryDecayState
   * Hook to carry state onto the thing produced by decay; plain items carry nothing
   */

}

Item.prototype.getPosition = function() {

  /*
   * Item.getPosition
   * Returns the position of a thing from its parent (tile, player)
   */

  // No parent: no position
  if(this.isTopParent()) {
    return null;
  }

  return this.getTopParent().getPosition();

}

Item.prototype.getTopParent = function() {

  /*
   * Item.getTopParent
   * Returns the top level parent of the container
   */

  let current = this;

  // Confirm we are not placing a container in to itself
  while(true) {

    // Stop when we reached the top level container
    if(current.isTopParent()) {
      return current;
    }

    // Go over the parent
    current = current.getParent();

  }

}

Item.prototype.replace = function(thing) {
  
  /*
   * Item.replace
   * Replaces one thing with another at the same position
   */

  // No parent: not possible
  if(this.isTopParent()) {
    return null;
  }

  return this.getParent().replaceThing(this, thing);
  
}

Item.prototype.rotate = function() {

  /*
   * Item.rotate
   * Rotates the thing to the defined "rotate to" attribute in the metadata
   */

  // The thing cannot be rotated
  if(!this.isRotateable()) {
    return;
  }
    
  // Replace with the rotated item
  this.replace(gameServer.database.createThing(Number(this.getAttribute("rotateTo"))));

}

Item.prototype.getParent = function() {

  /*
   * Item.getParent
   * Returns the parent of a particular thing
   */

  // If undefined return null
  if(this.parentThing === undefined) {
    return null;
  }

  return this.parentThing;

}

Item.prototype.isTopParent = function(thing) {

  /*
   * Item.isTopParent
   * Returns true if the item has no parent
   */

  return this.getParent() === null;
  
}

Item.prototype.setParent = function(parent) {
    
  /*  
   * Item.setParent
   * Sets the parent of the container
   */
  
  // Reference the parent container or tile
  this.parentThing = parent;

}

export { Item };
