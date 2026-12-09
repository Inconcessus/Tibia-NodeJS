import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { Creature } from "../creatures/creature.js";
import { Equipment } from "../items/equipment.js";
import { Condition } from "../combat/condition.js";
import { PlayerIdleHandler } from "./player-idle-handler.js";
import { SocketHandler } from "../network/player-socket-handler.js";
import { PlayerMovementHandler } from "./player-movement-handler.js";
import { PlayerChannelManager } from "./player-channel-manager.js";
import { CombatLock } from "./player-combat-lock.js";
import { ActionHandler } from "./player-action-handler.js";
import { UseHandler } from "./player-use-handler.js";
import { Skills } from "./skills.js";
import { Position } from "../core/position.js";
import { ContainerManager } from "./container-manager.js";
import { Spellbook } from "../combat/spellbook.js";
import { DepotContainer } from "../items/container-depot.js";
import { MailboxContainer } from "../items/container-mailbox.js";
import { Friendlist } from "./friendlist.js";
import { Ignorelist } from "./ignorelist.js";
import { ReadableHandler } from "./player-readable-handler.js";
import { PushHandler } from "./player-push-handler.js";
import { SleepHandler } from "./player-sleep-handler.js";
import { Thing } from "../items/thing.js";
import { Vocation, VOCATION } from "./vocation.js";
import { Sex } from "./sex.js";
import { PlayerCorpse } from "../items/corpse-player.js";
import { Storage } from "../core/storage.js";
import { CooldownHandler } from "../combat/cooldown-handler.js";
import { AvailableOutfits } from "./available-outfits.js";
import { ROLES } from "./roles.js";

import {
  EmotePacket,
  SkillPacket,
  PlayerSkillPacket,
  ExperiencePacket,
  OutfitPacket,
  AvailableOutfitsPacket,
  CreaturePropertyPacket,
  ContainerClosePacket,
  ContainerPacket,
  CancelMessagePacket,
  CreatureStatePacket,
  DeathPacket,
  ServerMessagePacket
} from "../network/protocol.js";

const Player = function(data) {

  /*
   * Class Player
   * Wrapper for a playable character
   */

  // Inherit from Creature class
  Creature.call(this, data);

  // Add the extra player properties
  this.accountId = data.accountId;
  this.characterId = data.characterId;
  this.role = data.role;
  this.premium = data.premium;
  this.templePosition = Position.fromJSON(data.templePosition);
  this.lastVisit = Date.now();
  this.playtime = data.playtime;
  this.sex = new Sex(data.sex);
  this.vocation = new Vocation(data.vocation);
  this.level = data.level;
  this.availableOutfits = new AvailableOutfits(this, data.availableOutfits);
  this.direction = data.direction;
  this.stance = data.stance;
  this.health = (data.health ?? 0).clamp(0, this.getHealthMax());
  this.mana = (data.mana ?? 0).clamp(0, this.getManaMax());

  // Wrappers around more properties
  this.skills = new Skills(this, data.skills);
  this.equipment = new Equipment(this, data.equipment);
  this.spellbook = new Spellbook(this, data.spellbook);
  this.depot = new DepotContainer(data.depot);
  this.mailbox = new MailboxContainer(this, data.mailbox);
  this.friendlist = new Friendlist(this, data.friendlist);
  this.ignorelist = new Ignorelist(this, data.ignorelist);
  this.storage = new Storage(data.storage);
  this.cooldownHandler = new CooldownHandler(data.cooldowns);

  // Other more complicated managers
  this.sleepHandler = new SleepHandler(this);
  this.readableHandler = new ReadableHandler(this);
  this.containerManager = new ContainerManager(this);
  this.socketHandler = new SocketHandler(this);
  this.idleHandler = new PlayerIdleHandler(this);
  this.movementHandler = new PlayerMovementHandler(this);
  this.channelManager = new PlayerChannelManager(this);
  this.actionHandler = new ActionHandler(this);
  this.combatLock = new CombatLock(this);
  this.useHandler = new UseHandler(this);
  this.pushHandler = new PushHandler(this);

  this.containerManager.openContainer(this.getTradebox());

}

Player.prototype = Object.create(Creature.prototype);
Player.prototype.constructor = Player;

Player.prototype.isGod = function() {

  return this.getRole() === ROLES.GOD;

}

Player.prototype.setStorage = function(key, value) {

  this.storage.setStorage(key, value);

}

Player.prototype.removeStorage = function(key) {

  this.storage.removeStorage(key);

}

Player.prototype.getLight = function() {

  /*
   * Player.getLight
   * Returns light level surrounding the player
   */

  let equipmentLight = this.equipment.getLight();

  // Check equipment first
  if(equipmentLight.getLevel() > 0) {
    return equipmentLight.getValue();
  }

  // Then self (e.g., spells)
  return this.light.getValue();

}

Player.prototype.setTemplePosition = function(position) {

  /*
   * Player.setTemplePosition
   * Updates the temple position of the character
   */

  this.templePosition = position;

}

Player.prototype.getTradebox = function() {

  /*
   * Player.getTradebox
   * Returns the tradebox of the player
   */

  return this.equipment.peekIndex(CONST.EQUIPMENT.TRADEBOX);

}

Player.prototype.getOfferbox = function() {

  /*
   * Player.getOfferbox
   * Returns the offerbox inside the tradebox of the player
   */

  return this.getTradebox().getOfferbox();

}

Player.prototype.getKeyring = function() {

  /*
   * Player.getKeyring
   * Returns the keyring of the player
   */

  return this.equipment.peekIndex(CONST.EQUIPMENT.KEYRING);

}

Player.prototype.getDepot = function() {

  /*
   * Player.getDepot
   * Returns the depot of the player
   */

  return this.depot;

}

Player.prototype.getMailbox = function() {

  /*
   * Player.getMailbox
   * Returns the mailbox of the player
   */

  return this.mailbox;

}

Player.prototype.takeItem = function(id, count) {

  /*
   * Player.takeItem
   * Takes an item from the player with { id } and { count } and returns success
   */

  return gameServer.world.exchangeSystem.takeItems(this, id, count);

}

Player.prototype.getMana = function() {

  /*
   * Player.getMana
   * Returns the mana of the creature
   */

  return this.mana;

}

Player.prototype.getHealthMax = function() {

  /*
   * Player.getHealthMax
   * Returns the maximum health, derived from the vocation and level
   */

  return this.getVocation().getMaximumProperties(this.getLevel()).healthMax;

}

Player.prototype.getManaMax = function() {

  /*
   * Player.getManaMax
   * Returns the maximum mana, derived from the vocation and level
   */

  return this.getVocation().getMaximumProperties(this.getLevel()).manaMax;

}

Player.prototype.getStance = function() {

  /*
   * Player.getStance
   * Returns the current combat stance (offensive, balanced or defensive)
   */

  return this.stance;

}

Player.prototype.isValidStance = function(stance) {

  /*
   * Player.isValidStance
   * Returns whether the value is one of the known combat stances
   */

  return Object.values(CONST.STANCE).includes(stance);

}

Player.prototype.setStance = function(stance) {

  /*
   * Player.setStance
   * Updates the combat stance when the client requests a known one and ignores anything else
   */

  if(!this.isValidStance(stance)) {
    return;
  }

  this.stance = stance;

}

Player.prototype.setMana = function(value) {

  /*
   * Player.setMana
   * Sets the mana
   */

  this.mana = value.clamp(0, this.getManaMax());
  this.informSpectators(new CreaturePropertyPacket(this.getId(), CONST.PROPERTY.MANA, this.getMana()));

}

Player.prototype.setPushDestination = function(tile) {

  /*
   * Player.setPushDestination
   * Handler for when players are being pushed to another tile
   */

  if(this.movementHandler.isMoving()) {
    return;
  }

  // Measure the step against the current position (before moving) for the diagonal penalty
  let stepDuration = this.getStepDuration(tile);

  // Move first, then lock: teleportCreature (e.g., a floor-change destination tile) aborts while
  // isMoving() is true, so locking beforehand would let the push silently fail yet still lock
  gameServer.world.creatureHandler.moveCreature(this, tile.getPosition());
  this.movementHandler.moveLock.lock(stepDuration);

}

Player.prototype.getCharacterId = function() {

  /*
   * Player.getCharacterId
   * Returns the character id of the player
   */

  return this.characterId;

}

Player.prototype.getTarget = function() {

  /*
   * Player.getTarget
   * Returns the target of the player
   */

  return this.actionHandler.getTarget();

}

Player.prototype.decreaseShielding = function(credited) {

  /*
   * Player.decreaseShielding
   * Spends one shield block and trains shielding when the incoming try was credited and a shield is worn
   */

  if(!this.hasShielding()) {
    return;
  }

  this.shielding = Math.max(0, this.shielding - 1);

  // A block trains only while a recent blood hit keeps the window open, and only with a worn shield
  if(!credited || this.equipment.getShield() === null) {
    return;
  }

  this.skills.add(CONST.SKILLS.SHIELDING, 1);

}

Player.prototype.getLookText = function() {

  /*
   * Player.getLookText
   * Return text when looking at a player
   */

  let guildDescription = gameServer.world.guildSystem.getPlayerGuildDescription(this);

  if(guildDescription === null) {
    return `You see ${this.getName()}. ${this.getSex().getPronoun()} is a ${this.getVocation().getName()} of level ${this.getLevel()}.`
  }
  
  return `You see ${this.getName()}. ${this.getSex().getPronoun()} is a ${this.getVocation().getName()} of level ${this.getLevel()}. ${this.getSex().getPronoun()} is ${guildDescription}.`;
  
}

Player.prototype.hasSufficientCapacity = function(thing) {

  /*
   * Player.hasSufficientCapacity
   * Adds a thing to the player"s inventory
   */

  // Moving something between a carried backpack and equipment does not add any weight. The normal
  // preflight runs before removing the item, so counting it again can otherwise reject a valid equip.
  if(typeof thing.getTopParent === "function" && thing.getTopParent() === this) {
    return true;
  }

  return this.getCapacity() >= thing.getWeight();

}

Player.prototype.canAddThing = function(thing) {

  /*
   * Player.canAddThing
   * Returns true if a thing can be added to the player
   */

  // Must have capacity and space
  return this.hasSufficientCapacity(thing) && this.equipment.hasSufficientSpace(thing);

}

Player.prototype.addThing = function(thing) {

  /*
   * Player.addThing
   * Adds a thing to the player"s inventory or drops it on the floor
   */

  // Drop on floor 
  if(!this.canAddThing(thing)) {
    return gameServer.world.addThing(this.getPosition(), thing);
  }

  // Add to players inventory (may still fail)
  return this.equipment.addToInventory(thing);
  
}

Player.prototype.getType = function() {

  /*
   * Player.getType
   * Returns the type of the player
   */

  return CONST.TYPES.PLAYER;

}

Player.prototype.writeReadable = function(content) {

  /*
   * Player.writeReadable
   * Writes submitted text to a readable
   */

  if(content === null) {
    return;
  }

  this.readableHandler.writeContent(content);

}

Player.prototype.getBaseSpeed = function() {

  /*
   * Player.getBaseSpeed
   * Returns the speed before conditions: vocation speed (by level) plus equipment
   */

  return this.getVocation().getMaximumProperties(this.getLevel()).speed + this.equipment.getSpeed();

}

Player.prototype.getSpeed = function() {

  /*
   * Player.getSpeed
   * Returns the speed of the creature
   */

  // Conditions layer on top of the vocation-and-equipment base speed
  let speed = this.getBaseSpeed();

  // Apply paralyze: a slow strips an absolute amount, never below 40 plus equipment speed (BoH, time ring)
  if(this.conditionHandler.hasCondition(CONST.CONDITION.PARALYZED)) {
    speed = Math.max(40 + this.equipment.getSpeed(), speed - this.conditionHandler.getCondition(CONST.CONDITION.PARALYZED).getProperty("strength", 0));
  }

  // Apply haste
  if(this.conditionHandler.hasCondition(CONST.CONDITION.HASTE)) {
    speed = speed + this.conditionHandler.getCondition(CONST.CONDITION.HASTE).getProperty("strength", 0);
  }

  return Math.max(0, speed);

}

Player.prototype.drink = function(fluid) {

  /*
   * Player.drink
   * Drinks a particular fluid
   */

  if(fluid.isEmpty()) {
    return;
  }

  // Harmful fluids colour the reaction and apply their condition; anything else keeps the plain colour
  let color = CONST.COLOR.YELLOW;

  if(fluid.isAlcohol()) {
    this.drinkAlcohol();
  } else if(fluid.isSlime()) {
    color = CONST.COLOR.LIGHTGREEN;
    this.addCondition(new Condition(CONST.CONDITION.POISON, -1, 4000, { "total": 200 }));
  } else if(fluid.isLava()) {
    color = CONST.COLOR.RED;
    this.addCondition(new Condition(CONST.CONDITION.BURN, 10, 1000));
  }

  // Every drink is voiced with the fluid's reaction (e.g. "Ahhh..", "Gulp.."), not just the harmful ones
  this.speechHandler.internalCreatureSay(fluid.getDrinkText(), color);

  switch(fluid.getFluidType()) {
    case CONST.FLUID.HEALTH:
      gameServer.world.sendMagicEffect(this.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
      gameServer.world.combatHandler.applyHealing(this, this, Number.prototype.random(25, 75));
      break;
    case CONST.FLUID.MANA:
      gameServer.world.sendMagicEffect(this.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
      this.increaseMana(this, Number.prototype.random(25, 75));
      break;
  }

  // Empty the fluid
  fluid.empty();

}

Player.prototype.drinkAlcohol = function() {

  /*
   * Player.drinkAlcohol
   * Each sip adds two minutes of drunkenness, but never reaches past ten minutes from the last sip
   */

  let drunk = this.conditionHandler.getCondition(CONST.CONDITION.DRUNK);

  if(drunk === null) {
    return this.addCondition(new Condition(CONST.CONDITION.DRUNK, 24, 5000));
  }

  drunk.setTicks(Math.min(drunk.getTicks() + 24, 120));

}

Player.prototype.spendMana = function(value) {

  /*
   * Player.spendMana
   * Spends { value } of mana and increases the skill level
   */

  if(value <= 0) {
    return;
  }

  // Add to magic skill
  this.skills.add(CONST.SKILLS.MAGIC, value);

  // Decrease
  this.decreaseMana(this, value);

}

Player.prototype.increaseMana = function(source, value) {

  /*
   * Player.increaseMana
   * Increases the player mana by a certain { value }
   */

  this.setMana(this.getMana() + value);

}

Player.prototype.decreaseMana = function(source, value) {

  /*
   * Player.decreaseMana
   * Decreases the player mana by a certain { value }
   */

  if(value <= 0) {
    return;
  }

  // Negative increase
  this.increaseMana(source, -value);

}

Player.prototype.getKillerName = function(source) {

  /*
   * Player.getKillerName
   * Returns the name of the creature held responsible for a death: a summon is held against the
   * creature that acts through it, and a death without a source stays unattributed
   */

  let creature = gameServer.world.combatHandler.getController(source);

  if(creature === null) {
    return null;
  }

  return creature.getName();

}

Player.prototype.die = function(source = null) {

  /*
   * Player.die
   * Callback fired when the player dies to { source }
   */

  // Log the death while the character is still whole: the disconnect below unwinds it
  gameServer.sqliteDatabase.addDeath(this, this.getKillerName(source));

  // Death clears every condition so damage-over-time (e.g., fire) is not saved and resumed on respawn
  this.conditionHandler.clear();

  // Create a corpse
  let corpse = new PlayerCorpse(this.getSex().getCorpseId(), this.getName());

  // Constructed directly rather than through createThing, so the decay has to be started here
  corpse.scheduleDecay();

  if(CONFIG.DEATH.DROP_BACKPACK) {

    let backpack = this.equipment.remove(CONST.EQUIPMENT.BACKPACK);

    if(backpack !== null) {
      corpse.internalPushThing(backpack);
    }

  }

  gameServer.world.addThing(this.getPosition(), corpse);

  // Announce the death after the corpse so it is part of the final rendered frame
  this.write(new DeathPacket());

  // Flush the death scene to the client before disconnecting
  this.disconnect({ "flush": true });

}

Player.prototype.getArmor = function() {

  /*
   * Player.getArmor
   * Returns a random armor value based on the equipment
   */

  return this.rollArmorValue(this.equipment.getArmor());

}

Player.prototype.getStanceAttack = function(attack) {

  /*
   * Player.getStanceAttack
   * Returns the attack value modified by the current combat stance
   */

  switch(this.getStance()) {
    case CONST.STANCE.OFFENSIVE: return Math.floor(1.2 * attack);
    case CONST.STANCE.DEFENSIVE: return Math.ceil(0.6 * attack);
    default: return attack;
  }

}

Player.prototype.getStanceDefense = function(defense) {

  /*
   * Player.getStanceDefense
   * Returns the defense value modified by active or passive combat stance
   */

  switch( this.getStance()) {
    case CONST.STANCE.OFFENSIVE: return Math.ceil(0.6 * defense);
    case CONST.STANCE.DEFENSIVE: return Math.floor(1.8 * defense);
    default: return defense;
  }

}

Player.prototype.getDefense = function() {

  /*
   * Player.getDefense
   * Rolls the amount blocked by the equipped shield, weapon, or fists
   */

  let { defenseValue, defenseSkill } = this.equipment.getWeaponDefense();

  let skill = this.skills.getSkillLevel(defenseSkill);
  let skillModified = this.equipment.getSkillModifier(defenseSkill);

  return this.rollCombatValue(skill + skillModified, this.getStanceDefense(defenseValue));

}

Player.prototype.writeCapacity = function() {

  /*
   * Player.writeCapacity
   * Writes the maximum and available capacity to the player
   */

  this.write(new CreaturePropertyPacket(this.getId(), CONST.PROPERTY.CAPACITY_MAX, this.getCapacityMax()));
  this.write(new CreaturePropertyPacket(this.getId(), CONST.PROPERTY.CAPACITY, this.getCapacity()));

}

Player.prototype.writeWeight = function() {

  /*
   * Player.writeWeight
   * Ignores a weight change because the player itself exposes no weight-derived state
   */

}

Player.prototype.getCapacityMax = function() {

  /*
   * Player.getCapacityMax
   * Returns the maximum capacity, derived from the vocation and level
   */

  return this.getVocation().getMaximumProperties(this.getLevel()).capacityMax;

}

Player.prototype.getCapacity = function() {

  /*
   * Player.getCapacity
   * Returns the current remaining capacity of the player (calculated)
   */

  // Calculated: max minus the current weight of all equipment (recursively)
  return this.getCapacityMax() - this.equipment.getWeight();

}

Player.prototype.addExperience = function(value, source) {

  /*
   * Player.addExperience
   * Adds a given number of experience to the player. The source is the creature that granted it (or
   * null), reported to the client so the gain can be logged
   */

  value = CONFIG.WORLD.EXPERIENCE_RATE * value;

  let newValue = this.skills.add(CONST.SKILLS.EXPERIENCE, value);
  let currentLevel = this.getLevel();
  let newLevel = currentLevel;

  // A floating number above the head for nearby spectators on this floor to see:
  // a gain on another level must not bleed its number up through the floor
  this.informSpectatorsFloor(new EmotePacket(this, String(value), CONST.COLOR.WHITE));

  // Report the gain to this player so the client can update the total and log it
  let sourceName = (source === null) ? "" : source.getName();

  this.write(new ExperiencePacket(value, newValue, sourceName));

  // Not leveling up
  if(newValue < this.skills.getExperience(currentLevel + 1)) {
    return;
  }

  // Count number of level ups
  while(newValue >= this.skills.getExperience(newLevel + 1)) {
    newLevel++;
  }

  // Set the new level
  this.setLevel(newLevel);

  // The maxima depend on the new level: push the fresh values to the client
  this.writeMaximumProperties();

  // Yippie
  this.sendServerMessage(`You advanced from level ${currentLevel} to level ${newLevel}.`, CONST.COLOR.WHITE);

}

Player.prototype.isTopParent = function() {

  /*
   * Player.isTopParent
   * Returns true to signal a player has a position in the world (e.g., like a tile)
   */

  return true;

}

Player.prototype.getLevel = function() {

  /*
   * Player.getLevel
   * Returns the current level of the player
   */

  return this.level;

}

Player.prototype.getMagicLevel = function() {

  /*
   * Player.getMagicLevel
   * Returns the current magic level of the player
   */

  return this.skills.getSkillLevel(CONST.SKILLS.MAGIC);

}

Player.prototype.getFistLevel = function() {

  /*
   * Player.getFistLevel
   * Returns the current fist fighting level of the player
   */

  return this.skills.getSkillLevel(CONST.SKILLS.FIST);

}

Player.prototype.getClubLevel = function() {

  /*
   * Player.getClubLevel
   * Returns the current club fighting level of the player
   */

  return this.skills.getSkillLevel(CONST.SKILLS.CLUB);

}

Player.prototype.getSwordLevel = function() {

  /*
   * Player.getSwordLevel
   * Returns the current sword fighting level of the player
   */

  return this.skills.getSkillLevel(CONST.SKILLS.SWORD);

}

Player.prototype.getAxeLevel = function() {

  /*
   * Player.getAxeLevel
   * Returns the current axe fighting level of the player
   */

  return this.skills.getSkillLevel(CONST.SKILLS.AXE);

}

Player.prototype.getDistanceLevel = function() {

  /*
   * Player.getDistanceLevel
   * Returns the current distance fighting level of the player
   */

  return this.skills.getSkillLevel(CONST.SKILLS.DISTANCE);

}

Player.prototype.getShieldingLevel = function() {

  /*
   * Player.getShieldingLevel
   * Returns the current shielding level of the player
   */

  return this.skills.getSkillLevel(CONST.SKILLS.SHIELDING);

}

Player.prototype.getFishingLevel = function() {

  /*
   * Player.getFishingLevel
   * Returns the current fishing level of the player
   */

  return this.skills.getSkillLevel(CONST.SKILLS.FISHING);

}

Player.prototype.isPremium = function() {

  /*
   * Player.isPremium
   * Returns true if the account of the character has premium (assigned from the login token)
   */

  // Gamemasters are always premium
  if(this.getRole() >= ROLES.GAMEMASTER) {
    return true;
  }

  return this.premium;

}

Player.prototype.disablePremiumFeatures = function() {

  /*
   * Player.disablePremiumFeatures
   * Suspends the premium-only perks at login: nothing is lost and everything returns with premium
   */

  // Owned houses and guildhalls that require premium are evicted
  gameServer.world.houseSystem.removePremiumHouses(this.getCharacterId());

  // The promoted vocation is only worn with premium; the real vocation is kept
  this.vocation.demote();

  // A worn premium outfit falls back to the citizen look of the sex, keeping its colors
  if(this.outfit.requiresPremium() && this.getRole() < ROLES.GAMEMASTER) {
    this.outfit.id = this.sex.getCitizenLooktype();
  }

}

Player.prototype.getRole = function() {

  /*
   * Player.getRole
   * Returns the role of the character
   */

  return this.role;

}

Player.prototype.getTextColor = function() {

  /*
   * Player.getTextColor
   * Returns the text color of the player
   */

  switch(this.getRole()) {
    case ROLES.GOD: return CONST.COLOR.RED;
    case ROLES.GAMEMASTER: return CONST.COLOR.ORANGE;
    default: return CONST.COLOR.YELLOW;
  }

}

Player.prototype.setLevel = function(level) {
  
  /*
   * Player.setLevel
   * Sets the level of a player character
   */

  this.level = level;
  this.write(new PlayerSkillPacket(this.skills, CONST.SKILLS.EXPERIENCE));

}

Player.prototype.think = function() {

  /*
   * Player.think
   * Callback fired every tick for each player
   */

  // Defensive fallback for a creature loaded or changed to zero health outside setHealth
  if(this.isDead()) {
    return this.die();
  }

  return this.actionHandler.tick();

}

Player.prototype.getAttackInterval = function() {

  /*
   * Player.getAttackInterval
   * Returns the attack interval of the player in frames
   */

  return 40;

}

Player.prototype.getVocation = function() {

  /*
   * Player.getVocation
   * Returns the worn vocation: the earned promotion is only worn while the account has premium
   */

  return this.vocation;

}

Player.prototype.getRegeneration = function() {

  /*
   * Player.getRegeneration
   * Returns the seconds per point of health and mana that belong to the worn vocation
   */

  return this.getVocation().getRegeneration();

}

Player.prototype.setVocation = function(vocation) {

  /*
   * Player.setVocation
   * Sets the vocation of the player and updates the maximum properties that depend on it
   */

  // Update the vocation value
  this.vocation.vocation = vocation; 

  // The maxima depend on the vocation: push the fresh values to the client
  this.writeMaximumProperties();

  // Every skill level is derived from the vocation, so a change recomputes them all: refresh the lot
  this.write(new SkillPacket(this.skills));

}

Player.prototype.hasPromotion = function() {

  /*
   * Player.hasPromotion
   * Returns whether the character has permanently earned a promotion
   */

  return this.vocation.isPromoted();

}

Player.prototype.setPromotion = function() {

  /*
   * Player.setPromotion
   * Records an earned promotion; it is only worn while the account has premium
   */

  let promoted = this.vocation.getPromotedVocation();

  if(promoted === null) {
    return false;
  }

  this.setVocation(promoted);

  return true;

}

Player.prototype.writeMaximumProperties = function() {

  /*
   * Player.writeMaximumProperties
   * Notifies the client of the derived maxima after the level or vocation changed. A shrinking maximum
   * (an admin lowering the level) pulls the current health and mana down with it.
   */

  if(this.getHealth() > this.getHealthMax()) {
    this.setHealth(this.getHealthMax());
  }

  if(this.getMana() > this.getManaMax()) {
    this.setMana(this.getManaMax());
  }

  this.informSpectators(new CreaturePropertyPacket(this.getId(), CONST.PROPERTY.HEALTH_MAX, this.getHealthMax()));
  this.informSpectators(new CreaturePropertyPacket(this.getId(), CONST.PROPERTY.MANA_MAX, this.getManaMax()));
  this.informSpectators(new CreaturePropertyPacket(this.getId(), CONST.PROPERTY.SPEED, this.getSpeed()));

  this.writeCapacity();

}

Player.prototype.enterNewChunks = function(newChunks) {

  /*
   * Player.enterNewChunks
   * Necessary functions to call when a creature enters a new chunk
   */

  // Get the chunk and everything inside it
  newChunks.forEach(chunk => chunk.serialize(this));

  // Introduce self
  newChunks.forEach(chunk => chunk.internalBroadcast(new CreatureStatePacket(this)));

}

Player.prototype.isInNoLogoutZone = function() {

  /*
   * Player.isInNoLogoutZone
   * Returns true if the player is in a no-logout zone
   */

  return gameServer.world.getTileFromWorldPosition(this.getPosition()).isNoLogoutZone();

}

Player.prototype.isInProtectionZone = function() {

  /*
   * Player.isInProtectionZone
   * Returns true if the player is in a protection zone
   */

  let tile = gameServer.world.getTileFromWorldPosition(this.getPosition());

  // A player who stands nowhere is not standing anywhere safe
  if(tile === null) {
    return false;
  }

  return tile.isProtectionZone();

}

Player.prototype.isTileOccupied = function(tile) {

  /*
   * Player.isTileOccupied
   * Evaluated for a tile whether it is occupied for the player or not
   */

  // Invalid tile
  if(tile === null) {
    return true;
  }

  return tile.isOccupiedAny() || !tile.isAccessibleBy(this);

}

Player.prototype.openContainer = function(container) {

  /*
   * Player.openContainer
   * Opens the base container and writes a packet to the player
   */

  container.addSpectator(this);

  this.write(new ContainerPacket(container));

}

Player.prototype.closeContainer = function(container) {

  /*
   * Player.closeContainer
   * Closes the base container and writes a packet to the player
   */

  container.removeSpectator(this);
 
  this.write(new ContainerClosePacket(container));

}

Player.prototype.isInCombat = function() {

  /*
   * Player.isInCombat
   * Return true if the player is currently engaged in combat
   */

  return this.hasCondition(CONST.CONDITION.COMBAT);

}

Player.prototype.isMoving = function() {

  /*
   * Player.isMoving
   * Returns true if the creature is moving and does not have the move action available
   */

  return this.movementHandler.isMoving();

}

Player.prototype.getSex = function() {

  /*
   * Player.getSex
   * Returns the sex of the player
   */

  return this.sex;

}

Player.prototype.sendServerMessage = function(message, color = CONST.COLOR.LIGHTGREEN) {

  /*
   * Player.sendServerMessage
   * Writes a server message to the player
   */

  this.write(new ServerMessagePacket(message, color));

}

Player.prototype.sendCancelMessage = function(message) {

  /*
   * Player.sendCancelMessage
   * Writes a cancel message to the player
   */

  this.write(new CancelMessagePacket(message));

}

Player.prototype.cleanup = function() {

  /*
   * Player.cleanup
   * Cleans up player references and events after socket close
   */

  // Leave all channels
  this.channelManager.cleanup();

  // Close all opened containers
  this.containerManager.cleanup();

  // Deregister trades
  gameServer.world.tradeSystem.cleanup(this);

  // Idle events
  this.idleHandler.cleanup();

  // Pending movement
  this.movementHandler.cleanup();

  // Remaining actions
  this.actionHandler.cleanup();

  // Equipment
  this.equipment.cleanup();

  // Summons
  this.summonHandler.cleanup();

  // Remaining actions
  this.conditionHandler.cleanup();

  // Pending spell exhaust
  this.spellbook.cleanup();

  // Writable
  this.readableHandler.cleanup();

}

Player.prototype.getTemplePosition = function() {

  /*
   * Player.getTemplePosition
   * Returns the temple position of the player
   */

  return this.templePosition;

}

Player.prototype.getSessionPlaytime = function() {

  /*
   * Player.getSessionPlaytime
   * Returns the number of seconds the character has been online this session
   */

  return Math.round(1E-3 * (Date.now() - this.lastVisit));

}

Player.prototype.getPlaytime = function() {

  /*
   * Player.getPlaytime
   * Returns the total number of seconds the character has ever been online
   */

  return this.playtime + this.getSessionPlaytime();

}

Player.prototype.sendLastVisitMessage = function(lastVisit) {

  /*
   * Player.sendLastVisitMessage
   * Writes the last visited message to the player
   */

  // First visit
  if(lastVisit === null) {
    return this.sendCancelMessage("This is your first visit. Welcome to the server!");
  }

  this.sendCancelMessage(`Welcome back! Your last visit was at ${new Date(lastVisit).toISOString()}.`);

}

Player.prototype.disconnect = function(options = null) {

  /*
   * Player.disconnect
   * Disconnects the player from the world
   */
 
  gameServer.world.removePlayer(this, options);

}

Player.prototype.write = function(packet) {

  /*
   * Player.write
   * Delegates write to the websocket connection to write a packet
   */

  this.socketHandler.write(packet);

}

Player.prototype.getAttack = function() {

  /*
   * Player.getAttack
   * Rolls the attack of the player with the equipped weapon or ammunition
   */

  // Get the weapon parameters
  let { attackValue, attackSkill } = this.equipment.getWeaponAttack();

  // Appropriate player skill for this weapon
  let skill = this.skills.getSkillLevel(attackSkill);
  let skillModified = this.equipment.getSkillModifier(attackSkill);

  return this.rollCombatValue(skill + skillModified, this.getStanceAttack(attackValue));

}

Player.prototype.getFluidType = function() {

  /*
   * Player.getFluidType
   * Returns the fluid type of a player which is always blood
   */

  return CONST.FLUID.BLOOD;

}

Player.prototype.updateTile = function(tile) {

  /*
   * Player.updateTile
   * Updates the player tile
   */

  // Check if all containers can still be opened
  this.containerManager.checkContainers();

  // Any trades
  gameServer.world.tradeSystem.cleanup(this);

  // Close the focused readable when it is no longer in range
  this.readableHandler.checkFocus();

  // Cull summons the step left too far behind: runs for every move (manual, follow, stairs, teleport)
  this.summonHandler.checkSummons();

  // No longer in PZ: remove the condition
  if(!tile.isProtectionZone()) {
    return this.removeCondition(CONST.CONDITION.PROTECTION_ZONE);
  }

  // Stuff to do when entering a protection zone
  this.addCondition(new Condition(CONST.CONDITION.PROTECTION_ZONE, -1, -1));

  // Drop the combat lock
  this.combatLock.deactivate();

  // Drop the target
  this.actionHandler.setTarget(null);

}

Player.prototype.setOutfit = function(outfit) {

  /*
   * Player.setOutfit
   * Changes the outfit of the creature
   */

  if(outfit === null) {
    return;
  }

  // Check whether the outfit is in fact valid
  if(!outfit.isValid()) {
    return;
  }

  // The player must have the requested outfit available: the client is not trusted
  if(!this.availableOutfits.has(outfit.getId())) {
    return;
  }

  this.outfit = outfit;
  this.informSpectators(new OutfitPacket(this.getId(), this.getOutfit()));

}

Player.prototype.getAvailableOutfits = function() {

  /*
   * Player.getAvailableOutfits
   * Returns every outfit that is available to the player
   */

  return this.availableOutfits.getOutfits();

}

Player.prototype.addAvailableOutfit = function(looktype) {

  /*
   * Player.addAvailableOutfit
   * Learns a new outfit and informs the client of the updated selection
   */

  if(!this.availableOutfits.add(looktype)) {
    return false;
  }

  this.write(new AvailableOutfitsPacket(this.getAvailableOutfits()));

  return true;

}

Player.prototype.toJSON = function() {
  
  /*
   * Player.toJSON
   * Implements the JSON.Stringify interface
   */
    
  // Individual classes implement the toJSON interface too
  return new Object({
    "position": this.position,
    "name": this.name,
    "sex": this.sex,
    "role": this.role,
    "depot": this.depot,
    "mailbox": this.mailbox,
    "level": this.level,
    "health": this.health,
    "mana": this.mana,
    "friendlist": this.friendlist,
    "ignorelist": this.ignorelist,
    "spellbook": this.spellbook,
    "availableOutfits": this.availableOutfits,
    "skills": this.skills,
    "outfit": this.outfit,
    "vocation": this.vocation,
    "direction": this.direction,
    "stance": this.stance,
    "equipment": this.equipment,
    "lastVisit": this.lastVisit,
    "playtime": this.getPlaytime(),
    "conditions": this.conditionHandler,
    "sleep": this.sleepHandler,
    "premium": this.premium,
    "templePosition": this.templePosition,
    "light": this.light,
    "storage": this.storage,
    "cooldowns": this.cooldownHandler
  });

}

export { Player, ROLES };
