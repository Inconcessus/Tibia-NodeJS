import { PlayerSpell } from "./spell-player.js";

const ConjureSpell = function(sid, definition) {

  /*
   * Class ConjureSpell
   * A player spell that creates items out of nothing and hands them to the caster
   */

  PlayerSpell.call(this, sid, definition);

  // The item identifier created and how many of it
  this.conjure = definition.conjure ?? null;
  this.count = definition.count ?? 1;

}

ConjureSpell.prototype = Object.create(PlayerSpell.prototype);
ConjureSpell.prototype.constructor = ConjureSpell;

ConjureSpell.prototype.castBy = function(spellbook, parameter) {

  /*
   * ConjureSpell.castBy
   * Routes the cast to the spellbook path that creates items and hands them to the caster, and returns whether it happened
   */

  return spellbook.conjureItems(this, parameter);

}

ConjureSpell.prototype.getConjure = function(player, parameter) {

  /*
   * ConjureSpell.getConjure
   * Returns the item identifier that the conjuration creates
   */

  if(this.conjure === null) {
    return null;
  }

  return this.resolve(this.conjure, player, parameter);

}

ConjureSpell.prototype.getCount = function(player, parameter) {

  /*
   * ConjureSpell.getCount
   * Returns how many items the conjuration creates, which may depend on what it was asked for
   */

  return this.resolve(this.count, player, parameter);

}

export { ConjureSpell };
