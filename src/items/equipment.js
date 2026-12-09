import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { DAMAGE } from "../combat/damage.js";
import { Ammunition } from "./ammunition.js";
import { Container } from "./container.js";
import { Condition } from "../combat/condition.js"; 
import { Keyring } from "./container-keyring.js";
import { CreatureLight } from "../creatures/creature-light.js";
import { Weapon } from "./weapon.js";
import { DistanceWeapon } from "./weapon-distance.js";
import { Shield } from "./shield.js";
import { TradeContainer } from "./container-trade.js";

import { CreaturePropertyPacket, EquipmentPacket } from "../network/protocol.js";

const Equipment = function(player, equipment) {

  /*
   * Class Equipment
   * Container for player equipment that can contain items and keep state of all equipped attributes
   */

  this.player = player;

  // Add the serialized equipment
  this.slots = new Map();
  this.setInitialSlot(gameServer.database.fromJSON(equipment.helmet), CONST.EQUIPMENT.HELMET);
  this.setInitialSlot(gameServer.database.fromJSON(equipment.armor), CONST.EQUIPMENT.ARMOR);
  this.setInitialSlot(gameServer.database.fromJSON(equipment.legs), CONST.EQUIPMENT.LEGS);
  this.setInitialSlot(gameServer.database.fromJSON(equipment.boots), CONST.EQUIPMENT.BOOTS);
  this.setInitialSlot(gameServer.database.fromJSON(equipment.right), CONST.EQUIPMENT.RIGHT);
  this.setInitialSlot(gameServer.database.fromJSON(equipment.left), CONST.EQUIPMENT.LEFT);
  this.setInitialSlot(gameServer.database.fromJSON(equipment.backpack), CONST.EQUIPMENT.BACKPACK);
  this.setInitialSlot(gameServer.database.fromJSON(equipment.necklace), CONST.EQUIPMENT.NECKLACE);
  this.setInitialSlot(gameServer.database.fromJSON(equipment.ring), CONST.EQUIPMENT.RING);
  this.setInitialSlot(gameServer.database.fromJSON(equipment.quiver), CONST.EQUIPMENT.QUIVER);

  // Add the keyring
  this.setInitialSlot(new Keyring(equipment.keyring), CONST.EQUIPMENT.KEYRING);
  this.setInitialSlot(new TradeContainer(player, equipment.tradebox), CONST.EQUIPMENT.TRADEBOX);

}

Equipment.prototype.getSlot = function(index) {

  /*
   * Equipment.getSlot
   * Returns the item available at the slot
   */

  if(!this.isValidIndex(index)) {
    return null;
  }

  return this.slots.get(index);

}

Equipment.prototype.getWeaponAttack = function() {

  /*
   * Equipment.getWeaponAttack
   * Returns the attack value and matching skill of the equipped weapon, ammunition, or fist
  */

  let weapon = this.getWeapon();

  if(weapon === null) {
    return new Object({
      "attackValue": 7,
      "attackSkill": CONST.SKILLS.FIST
    });
  }

  let attackValue = weapon.getAttack();
  let attackSkill = weapon.getWeaponType();

  // Bows and crossbows use the attack value of their ammunition
  if(weapon instanceof DistanceWeapon && weapon.requiresAmmunition()) {
    let ammunition = this.getAmmunition();

    if(ammunition !== null && weapon.isRequiredAmmunition(ammunition)) {
      attackValue = ammunition.getAttack();
    }
  }

  return new Object({
    "attackValue": attackValue,
    "attackSkill": attackSkill
  });

}

Equipment.prototype.applyProtection = function(type) {

  /*
   * Equipment.applyProtection
   * Applies necklace / ring protection
   */

  let reduction = 1.0;

  // Check ring and necklace for protection values
  for(let index of [ CONST.EQUIPMENT.RING, CONST.EQUIPMENT.NECKLACE ]) {

    let thing = this.peekIndex(index);

    // No modification
    if(thing === null) {
      continue;
    }

    // Multiplicative reduction
    reduction = reduction * this.getDamageTypeReduction(thing, type);

    // Consume a charge
    if(thing.hasCharges()) {
      thing.consumeCharge();
    }

  }

  return reduction;

}

Equipment.prototype.getDamageTypeReduction = function(thing, type) {

  /*
   * Equipment.getDamageTypeReduction
   * Returns the damage fraction of a thing for a type, falling back to its modifier for all types
   */

  let reduction = this.getReduction(thing, type);

  if(reduction !== null) {
    return reduction;
  }

  let all = thing.getAttribute("modifierFractionAll");

  if(all !== null) {
    return all;
  }

  return 1.0;

}

Equipment.prototype.acceptsChildren = function(thing) {

  /*
   * Equipment.acceptsChildren
   * Returns true if the player can carry the thing
   */

  if(!this.player.hasSufficientCapacity(thing)) {
    return "You do not have enough capacity.";
  }

  return null;

}

Equipment.prototype.getReduction = function(thing, type) {

  /*
   * Equipment.getReduction
   * Returns the damage fraction attribute of a thing for a particular damage type
   */

  switch(type) {
    case DAMAGE.PHYSICAL: return thing.getAttribute("modifierFractionPhysical");
    case DAMAGE.ENERGY: return thing.getAttribute("modifierFractionEnergy");
    case DAMAGE.POISON: return thing.getAttribute("modifierFractionPoison");
    case DAMAGE.FIRE: return thing.getAttribute("modifierFractionFire");
    case DAMAGE.LIFE_DRAIN: return thing.getAttribute("modifierFractionLifeDrain");
    case DAMAGE.MANA_DRAIN: return thing.getAttribute("modifierFractionManaDrain");
    default: return null;
  }

}

Equipment.prototype.hasKey = function(actionId) {

  /*
   * Equipment.hasKey
   * Returns true if the keyring has a key with action identifier
   */

  return this.peekIndex(CONST.EQUIPMENT.KEYRING).hasKey(actionId);

}

Equipment.prototype.getHeldItems = function(id) {

  /*
   * Equipment.getHeldItems
   * Returns the items with the passed identifier held in either hand
   */

  let items = new Array();

  for(let item of this.getHands()) {
    if(item.getId() === id) {
      items.push(item);
    }
  }

  return items;

}

Equipment.prototype.carriesItem = function(id) {

  /*
   * Equipment.carriesItem
   * Returns true when the item is worn outright or stowed inside any carried container
   */

  return this.countCarriedItem(id) > 0;

}

Equipment.prototype.countCarriedItem = function(id) {

  /*
   * Equipment.countCarriedItem
   * Counts the items worn or held outright plus those stowed inside any carried container
   */

  let total = 0;

  for(let thing of this.slots.values()) {

    if(thing === null) {
      continue;
    }

    // Worn or held as the item itself
    if(thing.getId() === id) {
      total = total + thing.getCount();
    }

    // Or stowed in a carried container (backpack, quiver, keyring, tradebox, a bag in hand), nested to any depth
    if(thing instanceof Container) {
      total = total + thing.countItem(id);
    }

  }

  return total;

}

Equipment.prototype.takeCarriedItem = function(id, count) {

  /*
   * Equipment.takeCarriedItem
   * Takes a number of items from the worn slots and every carried container: all or nothing
   */

  // Count first so that taking is all-or-nothing
  if(this.countCarriedItem(id) < count) {
    return null;
  }

  let things = new Array();
  let remaining = count;

  for(let [ index, thing ] of this.slots) {

    if(remaining === 0) {
      break;
    }

    if(thing === null) {
      continue;
    }

    if(thing instanceof Container) {
      remaining = thing.internalTakeItem(id, remaining, things);
    }

    // Worn or held as the item itself
    if(remaining > 0 && thing.getId() === id) {
      let taken = Math.min(remaining, thing.getCount());
      things.push(this.removeIndex(index, taken));
      remaining = remaining - taken;
      this.refresh();
    }

  }

  return things;

}

Equipment.prototype.getHands = function() {

  /*
   * Equipment.getHands
   * Returns the equipped left and right hand weapons
   */

  let hands = new Array();

  // Peek left and right
  let left = this.peekIndex(CONST.EQUIPMENT.LEFT);
  let right = this.peekIndex(CONST.EQUIPMENT.RIGHT);

  // First always left
  if(left !== null) {
    hands.push(left);
  }

  if(right !== null) {
    hands.push(right);
  }

  return hands;

}

Equipment.prototype.getWeaponDefense = function() {

  /*
   * Equipment.getWeaponDefense
   * Returns the defense value and matching skill of the shield, weapon, or fists
   */

  let shield = this.getShield();

  if(shield !== null) {
    return new Object({
      "defenseValue": shield.getDefense(),
      "defenseSkill": CONST.SKILLS.SHIELDING
    });
  }

  let weapon = this.getWeapon();

  if(weapon === null) {
    return new Object({
      "defenseValue": 5,
      "defenseSkill": CONST.SKILLS.FIST
    });
  }

  return new Object({
    "defenseValue": weapon.getDefense(),
    "defenseSkill": weapon.getWeaponType()
  });

}

Equipment.prototype.getShield = function() {

  /*
   * Equipment.getShield
   * Returns the shield held in either hand, or null when the player holds none
   */

  for(let item of this.getHands()) {
    if(item instanceof Shield) {
      return item;
    }
  }

  return null;

}

Equipment.prototype.getSpeed = function() {

  /*
   * Equipment.getSpeed
   * Returns the combined speed of all the equipment
   */

  let speed = 0;

  for(let slot of this.slots.values()) {

    if(slot === null) {
      continue;
    }

    speed = speed + slot.getSpeed();

  }

  return speed;

}

Equipment.prototype.getArmor = function() {

  /*
   * Equipment.getArmor
   * Goes over all slots and sums armor values where present
   */

  let armor = 0;

  for(let slot of this.slots.values()) {

    if(slot === null) {
      continue;
    }

    armor = armor + slot.getArmor();

  }

  return armor;

}

Equipment.prototype.getSkillModifier = function(skill) {

  /*
   * Equipment.getSkillModifier
   * Returns the skill modifier from the equipped ring
   */

  // Must be a ring
  let ring = this.peekIndex(CONST.EQUIPMENT.RING);

  if(ring === null) {
    return 0;
  }

  let modifier = ring.getAttribute(this.getSkillAttribute(skill));

  // The ring carries no modifier for this skill
  if(modifier === null) {
    return 0;
  }

  return modifier;

}

Equipment.prototype.getSkillAttribute = function(skill) {

  /*
   * Equipment.getSkillAttribute
   * Returns the name of the item attribute that modifies a skill
   */

  switch(skill) {
    case CONST.SKILLS.CLUB: return "skillClub";
    case CONST.SKILLS.SWORD: return "skillSword";
    case CONST.SKILLS.AXE: return "skillAxe";
    case CONST.SKILLS.FIST: return "skillFist";
    case CONST.SKILLS.DISTANCE: return "skillDistance";
    case CONST.SKILLS.SHIELDING: return "skillShielding";
    default: return null;
  }

}

Equipment.prototype.getWeapon = function() {

  /*
   * Equipment.getWeapon
   * Returns weapon if equipped
  */

  for(let item of this.getHands()) {
    if(item instanceof Weapon && !(item instanceof Shield)) {
      return item;
    }
  }

  return null;

}

Equipment.prototype.getPlayer = function() {

  /*
   * Equipment.getPlayer
   * Returns the player this equipment belongs to
   */

  return this.player;

}

Equipment.prototype.getAmmunition = function() {

  /*
   * Equipment.getAmmunition
   * Consumes a number of ammunitions from the quiver slot
   */

  // Any ammunition equipped
  let ammunition = this.peekIndex(CONST.EQUIPMENT.QUIVER);

  if(ammunition === null) {
    return null;
  }

  // Not of type ammunition
  if(!(ammunition instanceof Ammunition)) {
    return null;
  }

  return ammunition;

}

Equipment.prototype.isTopParent = function() {

  /*
   * Equipment.isTopParent
   * Implements the isTopParent interface and returns false (player is parent)
   */

  return false;

}

Equipment.prototype.getParent = function() {

  /*
   * Equipment.getParent
   * Returns the parent of the equipment
   */

  return this.getPlayer();

}

Equipment.prototype.getPosition = function() {

  /*
   * Equipment.getPosition
   * Returns the position of the equipment (player)
   */

  return this.getPlayer().getPosition();

}

Equipment.prototype.getWeight = function() {

  /*
   * Equipment.getWeight
   * Returns the total weight of the equipment carried by the player
   */

  let total = 0;

  // Recursively add up all slots and child items
  for(let slot of this.slots.values()) {

    if(slot === null) {
      continue;
    }

    total = total + slot.getWeight();

  }

  return total;

}

Equipment.prototype.writeWeight = function() {

  /*
   * Equipment.writeWeight
   * Refreshes the remaining capacity of the player when a carried container changes weight
   */

  this.player.writeCapacity();

}

Equipment.prototype.replaceThing = function(currentThing, newThing) {

  /*
   * Equipment.replaceThing
   * Replaces the current thing with the newly passed thing
   */

  let index = this.slots.getKeyByValue(currentThing);

  if(index === null) {
    return null;
  }

  // Replace the item
  this.replace(index, newThing).cleanup();
  
  // Write changes
  this.informSpectators();

  return newThing;

}

Equipment.prototype.replace = function(index, newThing) {

  /*
   * Equipment.replace
   * Internal function replace an item with another in the container
   */

  // Nothing new, remove
  if(newThing === null) {
    return this.remove(index);
  }
    
  // Update the parent of the new item
  let currentThing = this.getSlot(index);

  this.add(newThing, index);

  // Return the current thing
  return currentThing;
  
}

Equipment.prototype.hasSufficientSpace = function(thing) {

  /*
   * Equipment.hasSufficientSpace
   * Returns true if there is space in the inventory to carry a thing
   */

  return this.hasSufficientInventorySpace([ thing ]);

}

Equipment.prototype.hasSufficientInventorySpace = function(things) {

  /*
   * Equipment.hasSufficientInventorySpace
   * Returns true when every thing can be placed in the equipped backpack as a single operation
   */

  let backpack = this.peekIndex(CONST.EQUIPMENT.BACKPACK);

  if(!(backpack instanceof Container)) {
    return false;
  }

  let availableSlots = backpack.getSize() - backpack.getNumberItems();
  let stackCapacity = new Map();

  for(let item of backpack.getItems()) {
    if(!item.isStackable()) {
      continue;
    }

    let available = CONFIG.WORLD.MAXIMUM_STACK_COUNT - item.getCount();
    stackCapacity.set(item.getId(), (stackCapacity.get(item.getId()) ?? 0) + available);
  }

  for(let thing of things) {
    if(!thing.isPickupable()) {
      return false;
    }

    if(!thing.isStackable()) {
      availableSlots--;

      if(availableSlots < 0) {
        return false;
      }

      continue;
    }

    let count = thing.getCount();
    let available = stackCapacity.get(thing.getId()) ?? 0;
    let absorbed = Math.min(count, available);
    let remaining = count - absorbed;

    stackCapacity.set(thing.getId(), available - absorbed);

    if(remaining === 0) {
      continue;
    }

    let requiredSlots = Math.ceil(remaining / CONFIG.WORLD.MAXIMUM_STACK_COUNT);
    availableSlots = availableSlots - requiredSlots;

    if(availableSlots < 0) {
      return false;
    }

    let unused = (requiredSlots * CONFIG.WORLD.MAXIMUM_STACK_COUNT) - remaining;
    stackCapacity.set(thing.getId(), (stackCapacity.get(thing.getId()) ?? 0) + unused);
  }

  return true;

}

Equipment.prototype.addToInventory = function(thing) {

  /*
   * Equipment.addToInventory
   * Adds a thing to the equipped backpack
   */

  let backpack = this.peekIndex(CONST.EQUIPMENT.BACKPACK);

  if(backpack === null) {
    return false;
  }

  if(!(backpack instanceof Container)) {
    return false;
  }

  // Non-stackables always occupy their own slot
  if(!thing.isStackable()) {
    return backpack.add(thing);
  }

  // Stacks of the same type with room to spare at the top level of the backpack
  let partners = backpack.getItems().filter(item => item.isStackableWith(thing));

  // The count that can be absorbed by the partner stacks
  let absorbable = 0;

  // Go over all of them
  for(let partner of partners) {
    absorbable = absorbable + partner.getRemainingCountAvailable();
  }

  if(thing.getCount() > absorbable && backpack.isFull()) {
    return false;
  }

  let remaining = thing.getCount();

  // Fill up the partner stacks first
  for(let partner of partners) {

    if(remaining === 0) {
      break;
    }

    let merged = Math.min(CONFIG.WORLD.MAXIMUM_STACK_COUNT - partner.getCount(), remaining);
    partner.setCount(partner.getCount() + merged);
    remaining = remaining - merged;

  }

  // Fully absorbed: the incoming thing ceases to exist
  if(remaining === 0) {
    backpack.refresh();
    return true;
  }

  // Append the remainder as a new stack: add refreshes the container
  thing.setCount(remaining);

  return backpack.add(thing);

}

Equipment.prototype.canAddThing = function(thing, index) {

  /*
   * Equipment.canAddThing
   * Returns true if the thing can be added at the index
   */

  return this.getMaximumAddCount(thing, index) >= thing.getCount();


}

Equipment.prototype.removeThing = function(thing, count) {

  /*
   * Equipment.removeThing
   * Removes { count } from { thing }
   */

  let index = this.slots.getKeyByValue(thing);

  if(index === null) {
    return null;
  }
  
  return this.removeIndex(index, count);

}

Equipment.prototype.addThing = function(thing, index) {

  /*
   * Equipment.addThing
   * Adds { thing } at a specific slot { index }
   */

  // Guard against impossible situations
  if(!this.canAddThing(thing, index)) {
    return false;
  }

  // Peek at the requested index
  let currentThing = this.peekIndex(index);

  if(currentThing !== null) {

    // If adding to another container: we may push it and need to inform
    if(currentThing instanceof Container) {

      if(currentThing.isFull()) {
        return false;
      }

      currentThing.add(thing);
      currentThing.refresh();
      return true;

    }

    if(currentThing.isStackableWith(thing)) {
      return this.addStackable(currentThing, thing);
    }

  }

  return this.add(thing, index);

}

Equipment.prototype.getLight = function() {

  /*
   * Equipment.getLight
   * Returns the maximum light from the equipment
   */

  let maximum = new CreatureLight();

  // Go over all slots
  for(let item of this.slots.values()) {

    if(item === null) {
      continue;
    }

    if(!item.hasLight()) {
      continue;
    }

    let light = item.getLight();

    // Overwrite the maximum
    if(light.getLevel() > maximum.getLevel()) {
      maximum = light;
    }

  }

  return maximum;

}

Equipment.prototype.handleOnEquip = function(thing) {

  /*
   * Equipment.handleOnEquip
   * Handles equiping of items
   */

  let onEquip = thing.getChangeOnEquip();

  if(onEquip === null) {
    return thing;
  }

  thing = gameServer.database.swapThing(thing, onEquip);
 
  // Permanent manashield
  if(thing.getAttribute("manashield")) {
    this.player.addCondition(new Condition(CONST.CONDITION.MANASHIELD, -1, -1));
  }

  // Permanent invisible
  if(thing.getAttribute("invisible")) {
    this.player.addCondition(new Condition(CONST.CONDITION.INVISIBLE, -1, -1))
  }

  // Permanent drunk
  if(thing.getAttribute("suppressDrunk")) {
    this.player.addCondition(new Condition(CONST.CONDITION.SUPPRESS_DRUNK, -1, -1));
  }

  // Set regeneration
  if(thing.getAttribute("regeneration")) {
    this.player.addCondition(new Condition(CONST.CONDITION.REGENERATION, -1, thing.getAttribute("healthTicks"), { "healthGain": thing.getAttribute("healthGain"), "manaGain": thing.getAttribute("manaGain") }));
  }

  return thing;

}

Equipment.prototype.getNumberItems = function() {

  /*
   * Equipment.getNumberItems
   * Returns the number of slots in the equipment
   */

  return this.slots.size;

}

Equipment.prototype.setInitialSlot = function(thing, index) {

  /*
   * Equipment.setInitialSlot
   * Adds a thing without checks 
   */

  this.slots.set(index, thing);

  if(thing !== null) {
    return thing.setParent(this);
  }

}

Equipment.prototype.add = function(thing, index) {

  /*
   * Equipment.add
   * Adds a thing to an equipment slot and applies the equip change when the slot matches
   */

  if(thing !== null) {

    if(this.isSlotMatch(thing, index)) {
      thing = this.handleOnEquip(thing);
    }

    thing.setParent(this);

  }

  this.slots.set(index, thing);
 
  return true;

}

Equipment.prototype.addStackable = function(currentThing, thing) {

  /*
   * Equipment.addStackable
   * Private function to add a stackable item to the container
   */

  // If we add both counts
  let expected = currentThing.count + thing.count;
  
  // Does not fit
  if(expected > CONFIG.WORLD.MAXIMUM_STACK_COUNT) {
    return false;
  }

  currentThing.setCount(expected);

  return true;

}

Equipment.prototype.isValidIndex = function(index) {

  /*
   * Equipment.isValidIndex
   * Returns true if the requested index is valid
   */

  return this.slots.has(index);

}

Equipment.prototype.isBoundIndex = function(index) {

  /*
   * Equipment.isBoundIndex
   * Tradebox are handed out with the character and may never be taken out of their slot
   */

  return index === CONST.EQUIPMENT.KEYRING || index === CONST.EQUIPMENT.TRADEBOX;

}

Equipment.prototype.getAddRefusal = function(thing, index) {

  /*
   * Equipment.getAddRefusal
   * Returns why the thing may not be equipped at the slot at all, or null when it may
   */

  if(thing === null) {
    return "You cannot add this item here.";
  }

  // This is not a valid index
  if(!this.isValidIndex(index)) {
    return "You cannot add this item here.";
  }

  // Guard against items that cannot be picked up
  if(!thing.isPickupable()) {
    return "You cannot take this item.";
  }

  // Insufficient capacity
  if(!this.player.hasSufficientCapacity(thing)) {
    return "You do not have enough capacity.";
  }

  if(index === CONST.EQUIPMENT.QUIVER && thing instanceof Container) {
    return "You cannot equip this item here.";
  }

  let currentThing = this.peekIndex(index);

  // Definitely space in the slot
  if(currentThing === null) {

    if(!this.isCorrectSlotType(thing, index)) {
      return "You cannot equip this item here.";
    }

    return null;

  }

  // Dragged on top of another container in the equipment: the container itself decides
  if(currentThing instanceof Container) {

    if(currentThing.isFull()) {
      return "This container is full.";
    }

    return currentThing.getAddRefusal(thing, currentThing.getNumberItems());

  }

  // Can be stacked on what is worn there
  if(currentThing.isStackableWith(thing)) {
    return null;
  }

  // The same thing, so the stack worn there stands at its maximum: a slot holds no overflow
  if(currentThing.isStackable() && currentThing.getId() === thing.getId()) {
    return "This stack is full.";
  }

  return "You are already wearing an item there.";

}

Equipment.prototype.getMaximumAddCount = function(thing, index) {

  /*
   * Equipment.getMaximumAddCount
   * Returns the maximum number of things that can be added to the index
   */

  // A refused add takes nothing at all: this is the only way the count becomes zero
  if(this.getAddRefusal(thing, index) !== null) {
    return 0;
  }

  let currentThing = this.peekIndex(index);

  // Topping up what is worn there: only what the stack itself still has room for
  if(currentThing !== null && currentThing.isStackableWith(thing)) {
    return currentThing.getRemainingCountAvailable();
  }

  return CONFIG.WORLD.MAXIMUM_STACK_COUNT;

}

Equipment.prototype.checkOtherHand = function(thing, hand) {

  /*
   * Equipment.checkOtherHand
   * When equipping an item into a hand check the other hand for two-handers etc
   */

  // Swapping hands
  if(thing === hand) {
    return true;
  }

  // The thing is a two-hander: other hand must be empty
  if(thing.isSlotType("two-handed")) {
    return hand === null;
  }

  // Nothing in other hand
  if(hand === null) {
    return true;
  }

  // Other hand is two-handed
  if(hand.isSlotType("two-handed")) {
    return false;
  }

  // Equipping two weapons (or shields)
  if(thing instanceof Weapon && hand instanceof Weapon) {

    // Only one of them may be a shield (XOR)
    if((thing instanceof Shield) ^ (hand instanceof Shield)) {
      return true;
    } else {
      return false;
    }

  }

  return true;

}

Equipment.prototype.isCorrectSlotType = function(thing, index) {

  /*
   * Equipment.isCorrectSlotType
   * Returns true if the thing is being placed in the correct slot type
   */

  // Quiver can carry everything and anything
  if(index === CONST.EQUIPMENT.QUIVER) {
    return true;
  }

  // Check hands
  if(index === CONST.EQUIPMENT.LEFT) {
    return this.checkOtherHand(thing, this.peekIndex(CONST.EQUIPMENT.RIGHT));
  } else if(index === CONST.EQUIPMENT.RIGHT) {
    return this.checkOtherHand(thing, this.peekIndex(CONST.EQUIPMENT.LEFT));
  }

  return this.isSlotMatch(thing, index);

}

Equipment.prototype.isSlotMatch = function(thing, index) {

  /*
   * Equipment.isSlotMatch
   * Returns true if the slot matches the requested slot
   */

  switch(index) {
    case CONST.EQUIPMENT.BACKPACK: return thing.isSlotType("backpack");
    case CONST.EQUIPMENT.RING: return thing.isSlotType("ring");
    case CONST.EQUIPMENT.NECKLACE: return thing.isSlotType("necklace");
    case CONST.EQUIPMENT.ARMOR: return thing.isSlotType("body");
    case CONST.EQUIPMENT.LEGS: return thing.isSlotType("legs");
    case CONST.EQUIPMENT.BOOTS: return thing.isSlotType("feet");
    case CONST.EQUIPMENT.HELMET: return thing.isSlotType("head");
    default: return false;
  }

}

Equipment.prototype.refresh = function() {

  /*
   * Equipment.refresh
   * Public function to registed to inform spectators
   */

  this.informSpectators();

}

Equipment.prototype.informSpectators = function() {

  /*
   * Equipment.informSpectators
   * Update the player with new equipment information
   */

  // Change in light is global
  this.player.informSpectators(new CreaturePropertyPacket(this.player.getId(), CONST.PROPERTY.LIGHT, this.player.getLight()));

  // This is private to the player
  this.player.write(new CreaturePropertyPacket(this.player.getId(), CONST.PROPERTY.SPEED, this.player.getSpeed()));
  this.player.writeCapacity();
  this.player.write(new EquipmentPacket(this));

}

Equipment.prototype.removeIndex = function(index, count) {

  /*
   * Equipment.removeIndex
   * Removes { count } items from a slot { index }
   */

  if(!this.isValidIndex(index)) {
    return null;
  }

  let thing = this.peekIndex(index);

  // The thing is not stackable:
  if(thing.isStackable()) {
    return this.removeStackable(index, thing, count);
  }

  return this.remove(index);

}

Equipment.prototype.handleOnUnequip = function(thing) {

  /*
   * Equipment.handleOnUnequip
   * Handles the unequipping of a thing
   */

  // Get change into
  let onUnequip = thing.getChangeOnUnequip();

  if(onUnequip === null) {
    return thing;
  }

  // Remove mana shield (energy ring)
  if(thing.getAttribute("manashield")) {
    this.player.removeCondition(CONST.CONDITION.MANASHIELD);
  }

  // Remove invisible (stealth ring)
  if(thing.getAttribute("invisible")) {
    this.player.removeCondition(CONST.CONDITION.INVISIBLE);
  }

  // Remove suppress drunk (dwarven ring)
  if(thing.getAttribute("suppressDrunk")) {
    this.player.removeCondition(CONST.CONDITION.SUPPRESS_DRUNK);
  }

  // Regeneration
  if(thing.getAttribute("regeneration")) {
    this.player.removeCondition(CONST.CONDITION.REGENERATION);
  }

  return gameServer.database.swapThing(thing, onUnequip);

}

Equipment.prototype.remove = function(index) {

  /*
   * Equipment.remove
   * Removes an item at an { index }
   */

  let thing = this.peekIndex(index);

  // If a thing is being unequipped
  if(thing !== null) {
    if(this.isSlotMatch(thing, index)) {
      thing = this.handleOnUnequip(thing);
    }
  }

  // Set the slot to empty
  this.slots.set(index, null);

  return thing;

}

Equipment.prototype.removeStackable = function(index, currentThing, count) {
  
  /*
   * Equipment.removeStackable
   * Removes an item by an identifier and ammount
   */
  
  // Total or more requested than available
  if(count >= currentThing.count) {
    return this.remove(index);
  }
  
  // Reduce the existing stack
  currentThing.setCount(currentThing.count - count);

  // Create the overflow stack
  return gameServer.database.createThing(currentThing.id).setCount(count);
  
}

Equipment.prototype.peekIndex = function(index) {

  /*
   * Equipment.peekIndex
   * Returns slot beloning to a valid index
   */

  if(!this.isValidIndex(index)) {
    return null;
  }

  return this.getSlot(index);

}

Equipment.prototype.cleanup = function() {

  /*
   * Equipment.cleanup
   * Cleans up all the items in the equipment
   */

  for(let slot of this.slots.values()) {

    if(slot === null) {
      continue;
    }

    slot.cleanup();

  }

}

Equipment.prototype.toJSON = function() {

  /*
   * Equipment.toJSON
   * Implements the JSON.Stringify interface that is called when the player is serialized
   */

  // Call remove to handle onUnequip
  return new Object({
    "helmet": this.getSlot(CONST.EQUIPMENT.HELMET),
    "armor": this.getSlot(CONST.EQUIPMENT.ARMOR),
    "legs": this.getSlot(CONST.EQUIPMENT.LEGS),
    "boots": this.getSlot(CONST.EQUIPMENT.BOOTS),
    "right": this.getSlot(CONST.EQUIPMENT.RIGHT),
    "left": this.getSlot(CONST.EQUIPMENT.LEFT),
    "backpack": this.getSlot(CONST.EQUIPMENT.BACKPACK),
    "necklace": this.getSlot(CONST.EQUIPMENT.NECKLACE),
    "ring": this.getSlot(CONST.EQUIPMENT.RING),
    "quiver": this.getSlot(CONST.EQUIPMENT.QUIVER),
    "keyring": this.getSlot(CONST.EQUIPMENT.KEYRING),
    "tradebox": this.getSlot(CONST.EQUIPMENT.TRADEBOX)
  });

}

export { Equipment };
