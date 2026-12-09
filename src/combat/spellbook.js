import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { ROLES } from "../player/player.js";
import { GenericLock } from "../core/generic-lock.js";

const Spellbook = function(player, data) {

  /*
   * Class Spellbook
   * Container for all spells that a player has and handles casting / cooldowns
   */

  // Circular reference
  this.player = player;

  // The set of available spell identifiers: drop identifiers that no longer exist in the catalog
  this.learned = new Set(data.learned);

  // The global spell cooldown (exhaust): locked after every successful cast
  this.exhaust = new GenericLock();

}

Spellbook.prototype.hasSpell = function(sid) {

  /*
   * Spellbook.hasSpell
   * Returns true if the spell is available in the spellbook
   */

  return this.learned.has(sid);

}

Spellbook.prototype.removeSpell = function(sid) {

  /*
   * Spellbook.removeSpell
   * Permanently removes a spell from the spellbook
   */

  // Not owned
  if(!this.hasSpell(sid)) {
    return;
  }

  this.learned.delete(sid);

}

Spellbook.prototype.addSpell = function(sid) {

  /*
   * Spellbook.addSpell
   * Permanently adds a spell to the spellbook
   */

  // Players can only learn spells from the player casting catalog
  if(gameServer.database.getPlayerSpell(sid) === null) {
    return;
  }

  // Already owned
  if(this.hasSpell(sid)) {
    return;
  }

  this.learned.add(sid);

}

Spellbook.prototype.getSpells = function() {

  /*
   * Spellbook.getSpells
   * Returns the player spells of all spells available in the spellbook
   */

  // Sort player spells by magic level, the only requirement that still orders them
  return Array.from(this.learned).map(sid => gameServer.database.getPlayerSpell(sid)).sort((a, b) => a.getRequiredMagicLevel() - b.getRequiredMagicLevel());

}

Spellbook.prototype.getMagicAmount = function(multipliers) {

  /*
   * Spellbook.getMagicAmount
   * Rolls a damage or healing amount from the multiplier range and the magic power of the player
   */

  let [ minimumMultiplier, maximumMultiplier ] = multipliers;

  // Read skill properties for scaling
  let level = this.player.getLevel();
  let magic = this.player.getMagicLevel();

  let power = Math.max(100, (level * 2) + (magic * 3));
  let minimum = Math.floor(power * minimumMultiplier);
  let maximum = Math.floor(power * maximumMultiplier);

  // Random between the minimum and maximum values (both inclusive)
  return Number.prototype.random(minimum, maximum);

}

Spellbook.prototype.castSpell = function(sid, target, properties) {

  /*
   * Spellbook.castSpell
   * Casts a universal spell effect with the player as the source: used by e.g., the rune scripts
   */

  let spell = gameServer.database.getSpell(sid);

  // Not registered in the universal spell effects
  if(spell === null) {
    return false;
  }

  // Delegate (source = player)
  return spell.cast(this.player, target, properties);

}

Spellbook.prototype.getGlobalCooldown = function(spell) {

  /*
   * Spellbook.getGlobalCooldown
   * Returns the shared spell exhaust applied after casting this kind of spell
   */

  return spell.isOffensive() ? CONFIG.WORLD.SPELLS.COOLDOWN_OFFENSIVE : CONFIG.WORLD.SPELLS.COOLDOWN_DEFENSIVE;

}

Spellbook.prototype.isExhausted = function() {

  /*
   * Spellbook.isExhausted
   * Returns true while the shared spell and rune exhaust is active
   */

  return this.exhaust.isLocked();

}

Spellbook.prototype.startExhaust = function(spell) {

  /*
   * Spellbook.startExhaust
   * Starts the shared spell and rune exhaust for the kind of magic that was used
   */

  this.exhaust.lockMilliseconds(this.getGlobalCooldown(spell));

}

Spellbook.prototype.canCast = function(spell, manaCost, parameter) {

  /*
   * Spellbook.canCast
   * Confirms the player meets all requirements to cast the player spell: the magic level and mana
   * requirements may depend on what the cast was asked for (e.g. a costlier creature to summon)
   */

  // Protection zones remain safe regardless of role
  if(spell.isOffensive() && this.player.isInProtectionZone()) {
    return false;
  }

  // The shared spell exhaust applies to every role
  if(this.isExhausted()) {
    return false;
  }

  // Gods bypass the remaining spell requirements
  if(this.player.getRole() === ROLES.GOD) {
    return true;
  }

  // The spell was never learned
  if(!this.hasSpell(spell.getId())) {
    return false;
  }

  // Premium spell requirement
  if(spell.requiresPremium() && !this.player.isPremium()) {
    return false;
  }

  // Magic level requirement
  if(this.player.getMagicLevel() < spell.getRequiredMagicLevel(this.player, parameter)) {
    return false;
  }

  // Vocation requirement
  if(!spell.allowsVocation(this.player.getVocation())) {
    return false;
  }

  // Mana cost requirement
  if(this.player.getMana() < manaCost) {
    return false;
  }

  return true;

}

Spellbook.prototype.transformItems = function(spell, parameter) {

  /*
   * Spellbook.transformItems
   * Transforms every matching reagent item held by the player into the produced item
   */

  let reagents = this.player.equipment.getHeldItems(spell.getReagent(this.player, parameter));

  // The player holds no matching reagent item in either hand
  if(reagents.length === 0) {
    gameServer.world.sendMagicEffect(this.player.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  let cost = spell.getManaCost(this.player, parameter);
  let transformed = 0;

  // Transforming items in both hands consumes the mana cost for each item
  for(const item of reagents) {

    if(!this.canCast(spell, cost, parameter)) {
      break;
    }

    item.replace(gameServer.database.createThing(spell.getConjure(this.player, parameter)));
    this.player.spendMana(cost);
    transformed++;

  }

  // None of the held reagents could be transformed
  if(transformed === 0) {
    gameServer.world.sendMagicEffect(this.player.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  gameServer.world.sendMagicEffect(this.player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
  this.startExhaust(spell);

  return true;

}

Spellbook.prototype.castWords = function(message) {

  /*
   * Spellbook.castWords
   * Attempts to interpret a said message as spell words and returns true when the message was consumed as a cast attempt
   */

  // Normalize the casing and collapse additional whitespace between the words
  let words = message.toLowerCase().replace(/\s+/g, " ").trim();
  let parameter = null;

  // An optional parameter may be passed within quotes (e.g., utevo res ina "<creature>")
  let match = words.match(/^(.+?)\s*"(.*)"$/);

  if(match !== null) {
    words = match[1];
    parameter = match[2].trim();
  }

  let spell = gameServer.database.getSpellFromWords(words);

  // Not spell words either: the message is regular chat in the channel it was said in
  if(spell === null) {
    return false;
  }

  // The message carries the quoted parameter: only a cast that happened may speak it
  if(spell.castBy(this, parameter)) {
    this.player.speechHandler.internalCreatureSay(message, CONST.COLOR.YELLOW);
  }

  // Spell words are consumed whether or not the cast succeeded: they never reach a channel
  return true;

}

Spellbook.prototype.conjureItems = function(spell, parameter) {

  /*
   * Spellbook.conjureItems
   * Creates the items of a conjuration out of nothing and hands them to the player
   */

  // Get the mana cost of the spell
  let cost = spell.getManaCost(this.player, parameter);

  if(!this.canCast(spell, cost, parameter)) {
    gameServer.world.sendMagicEffect(this.player.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  let thing = gameServer.database.createThing(spell.getConjure(this.player, parameter));

  if(thing === null) {
    return false;
  }

  thing.setCount(spell.getCount(this.player, parameter));

  // The player may be carrying too much: the conjuration fails and costs nothing
  if(!this.player.addThing(thing)) {
    this.player.sendCancelMessage("You do not have enough room to carry them.");
    gameServer.world.sendMagicEffect(this.player.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  // Spend and complete
  this.player.spendMana(cost);
  gameServer.world.sendMagicEffect(this.player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
  this.startExhaust(spell);

  return true;

}

Spellbook.prototype.castEffect = function(spell, parameter) {

  /*
   * Spellbook.castEffect
   * Casts an effect spell: confirms the requirements and runs the effect script
   */

  // What the cast costs may depend on the caster or on what it was asked for
  let cost = spell.getManaCost(this.player, parameter);

  // Confirm all requirements
  if(!this.canCast(spell, cost, parameter)) {
    gameServer.world.sendMagicEffect(this.player.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  // The cast may fail (e.g., an invalid target) and then costs nothing
  if(!spell.cast(this.player, this.player, parameter)) {
    gameServer.world.sendMagicEffect(this.player.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  // Success: pay the mana cost (this trains the magic skill) and apply the exhaust
  this.player.spendMana(cost);
  this.startExhaust(spell);

  return true;

}

Spellbook.prototype.castHouseSpell = function(spell, parameter) {

  /*
   * Spellbook.castHouseSpell
   * Casts a home utility spell: the script itself is the authority on whether the cast is allowed
   */

  // The shared spell exhaust still applies so the words cannot be spammed
  if(this.isExhausted()) {
    return false;
  }

  // The script reports whether the cast happened and gives its own feedback when it did not
  if(!spell.cast(this.player, this.player, parameter)) {
    return false;
  }

  this.startExhaust(spell);

  return true;

}

Spellbook.prototype.cleanup = function() {

  /*
   * Spellbook.cleanup
   * Cleans up the spellbook by canceling the scheduled exhaust event
   */

  this.exhaust.cancel();

}

Spellbook.prototype.toJSON = function() {

  /*
   * Spellbook.toJSON
   * Serializes the class to JSON
   */

  return new Object({
    "learned": this.learned
  });

}

export { Spellbook };
