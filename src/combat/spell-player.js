const SPELL_TYPE = {
  SPELL: 0,
  TRANSFORM: 1,
  CONJURE: 2
};

const PlayerSpell = function(sid, definition) {

  /*
   * Class PlayerSpell
   * Base entry in the player casting catalog
   */

  this.sid = sid;

  // All spells must have these properties
  this.name = definition.name ?? null;
  this.words = definition.words ?? null;
  this.magicLevel = definition.magicLevel;
  this.mana = definition.mana ?? 0;
  this.vocations = new Set(definition.vocations ?? new Array());
  this.aggressive = definition.aggressive ?? false;
  this.premium = definition.premium ?? false;

}

PlayerSpell.prototype.getSpellbookEntry = function(player) {

  /*
   * PlayerSpell.getSpellbookEntry
   * Returns an entry for the known spells to show in a spellbook
   */

  let requirements = new Array();

  // A player spell has no character-level requirement: it is gated by the NPC that teaches it and,
  // once learnt, by magic level alone. So the entry names only premium, magic level, and mana
  if(this.requiresPremium()) {
    requirements.push("premium");
  }

  let magicLevel = this.getRequiredMagicLevel();
  if(magicLevel > 0) {
    requirements.push(`magic level ${magicLevel}`);
  }

  // Mana cost (may be dependent)
  let cost = this.getManaCost(player, null);
  if(cost === null) {
    requirements.push(`variable mana`);
  } else {
    requirements.push(`${this.getManaCost(player)} mana`);
  }

  return `${this.getName()}\n "${this.getWords()}" (${requirements.join(", ")})`;

}

PlayerSpell.prototype.requiresPremium = function() {

  /*
   * PlayerSpell.requiresPremium
   * Returns true if the spell can only be cast by premium characters
   */

  return this.premium;

}

PlayerSpell.prototype.isOffensive = function() {

  /*
   * PlayerSpell.isOffensive
   * Returns true if casting the spell harms or coerces another creature
   */

  return this.aggressive;

}

PlayerSpell.prototype.getId = function() {

  /*
   * PlayerSpell.getId
   * Returns the identifier of the spell
   */

  return this.sid;

}

PlayerSpell.prototype.getName = function() {

  /*
   * PlayerSpell.getName
   * Returns the name of the spell
   */

  return this.name;

}

PlayerSpell.prototype.getWords = function() {

  /*
   * PlayerSpell.getWords
   * Returns the words that cast the spell
   */

  return this.words;

}

PlayerSpell.prototype.resolve = function(attribute, player, parameter) {

  /*
   * PlayerSpell.resolve
   * Resolves a spell attribute that is either a fixed value or a function of the caster
   */

  // If implement as a function
  if(attribute instanceof Function) {
    return attribute.call(this, player, parameter);
  }

  // Value
  return attribute;

}

PlayerSpell.prototype.getRequiredMagicLevel = function(player, parameter) {

  /*
   * PlayerSpell.getRequiredMagicLevel
   * Returns the required magic level of the spell, which may depend on what it was asked for
   */

  return this.resolve(this.magicLevel, player, parameter);

}

PlayerSpell.prototype.getManaCost = function(player, parameter) {

  /*
   * PlayerSpell.getManaCost
   * Returns what the cast costs
   */

  return this.resolve(this.mana, player, parameter);

}

PlayerSpell.prototype.getVocations = function() {

  /*
   * PlayerSpell.getVocations
   * Returns the list of allowed vocations
   */

  return this.vocations;

}

PlayerSpell.prototype.allowsVocation = function(vocation) {

  /*
   * PlayerSpell.allowsVocation
   * Returns true if the passed vocation (or its base vocation for promotions) may cast the spell
   */

  let allowedVocations = this.getVocations();

  // Not restricted to any vocation
  if(allowedVocations.size === 0) {
    return true;
  }

  // Spells that name a promoted vocation are closed to the vocation it was promoted from
  if(allowedVocations.has(vocation.getVocation())) {
    return true;
  }

  // Check the base vocation (ELDER DRUID -> DRUID)
  if(allowedVocations.has(vocation.getBaseVocation())) {
    return true;
  }

  return false;

}

export { PlayerSpell, SPELL_TYPE };
