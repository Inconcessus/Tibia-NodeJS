import { Spell } from "./spell.js";

const RuneSpell = function(id, definition) {

  /*
   * Class RuneSpell
   * Entry in the rune item catalog that refers to the rune effect callback and carries the requirement to use it
   */

  // Inherits from Item
  Spell.call(this, id, definition);

  // Requirement to use the rune
  this.useMagicLevel = definition.useMagicLevel ?? 0;

  // Mana spent each time the rune is used
  this.useMana = definition.useMana ?? 0;

  // Whether can be cast in a protection-zone
  this.aggressive = definition.aggressive ?? false;

}

RuneSpell.prototype = Object.create(Spell.prototype);
RuneSpell.prototype.constructor = RuneSpell;

RuneSpell.prototype.isOffensive = function() {

  /*
   * RuneSpell.isOffensive
   * Returns true if using the rune harms or coerces a creature or lays harmful terrain
   */

  return this.aggressive;

}

RuneSpell.prototype.cast = function(player, target, targetIndex) {

  /*
   * RuneSpell.cast
   * Returns the script that implements the rune effect
   */

  if(this.script === null) {
    return false;
  }

  return this.script.call(this, player, target, targetIndex);

}

RuneSpell.prototype.getUseMagicLevel = function() {

  /*
   * RuneSpell.getUseMagicLevel
   * Returns the required magic level to use the rune
   */

  return this.useMagicLevel;

}

RuneSpell.prototype.getUseMana = function() {

  /*
   * RuneSpell.getUseMana
   * Returns the mana spent to use the rune
   */

  return this.useMana;

}

export { RuneSpell };
