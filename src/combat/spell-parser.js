import { Spell } from "./spell.js";
import { RuneSpell } from "./spell-rune.js";

import spellScripts from "#data/spells/definitions.js";
import playerSpells from "#data/player-spells/definitions.js";
import runes from "#data/runes/runes.js";

const SpellParser = function() {

  /*
   * Class SpellParser
   * Loads the spell data files: the universal spell effects, the player casting catalog, and the rune casting catalog
   */

  // Populates
  this.playerSpells = new Map();
  this.spellWords = new Map();
  this.loadPlayerSpells();

  // The rune item catalog: each rune callback composes the universal spell effects
  this.runes = this.loadRunes();
  this.spells = this.loadSpells();

}

SpellParser.prototype.loadSpells = function() {

  /*
   * SpellParser.loadSpells
   * Sets up the spell data structure
   */

  let spells = new Map();

  for(let [ sid, script ] of spellScripts) {
    spells.set(sid, new Spell(sid, script));
  }

  return spells;

}

SpellParser.prototype.loadPlayerSpells = function() {

  /*
   * SpellParser.loadPlayerSpells
   * Sets up the player spell data structures
   */

  for(let [ sid, definition ] of playerSpells) {

    let playerSpell = new definition.constructor(sid, definition);

    // Words --> spell
    // Id --> spell
    this.playerSpells.set(sid, playerSpell);
    this.spellWords.set(playerSpell.getWords(), playerSpell);

  }

}

SpellParser.prototype.loadRunes = function() {

  /*
   * SpellParser.loadRunes
   * Sets up the rune item catalog by wrapping the definitions in a class
   */

  let runesMap = new Map();

  for(let [ id, definition ] of runes) {
    runesMap.set(id, new RuneSpell(id, definition));
  }

  return runesMap;

}

SpellParser.prototype.getSpell = function(sid) {

  /*
   * SpellParser.getSpell
   * Returns the universal spell effect for the identifier or null
   */

  if(!this.spells.has(sid)) {
    return null;
  }

  return this.spells.get(sid);

}

SpellParser.prototype.getPlayerSpell = function(sid) {

  /*
   * SpellParser.getPlayerSpell
   * Returns the player spell (casting rules) for the identifier or null when players cannot cast it
   */

  if(!this.playerSpells.has(sid)) {
    return null;
  }

  return this.playerSpells.get(sid);

}

SpellParser.prototype.getRune = function(id) {

  /*
   * SpellParser.getRune
   * Returns the rune item entry (callback and use requirement) for the rune item identifier or null
   */

  if(!this.runes.has(id)) {
    return null;
  }

  return this.runes.get(id);

}

SpellParser.prototype.getSpellFromWords = function(words) {

  /*
   * SpellParser.getSpellFromWords
   * Returns the player spell that is cast by saying the passed words or null
   */

  if(!this.spellWords.has(words)) {
    return null;
  }

  return this.spellWords.get(words);

}

export { SpellParser };
