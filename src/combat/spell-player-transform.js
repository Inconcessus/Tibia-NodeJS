import { PlayerSpell } from "./spell-player.js";

const TransformSpell = function(sid, definition) {

  /*
   * Class TransformSpell
   * A player spell that transforms held reagent items into another item
   */

  PlayerSpell.call(this, sid, definition);

  // The item identifiers consumed and produced by the transformation
  this.reagent = definition.reagent ?? null;
  this.conjure = definition.conjure ?? null;

}

TransformSpell.prototype = Object.create(PlayerSpell.prototype);
TransformSpell.prototype.constructor = TransformSpell;

TransformSpell.prototype.castBy = function(spellbook, parameter) {

  /*
   * TransformSpell.castBy
   * Routes the cast to the spellbook path that transforms held reagent items, and returns whether it happened
   */

  return spellbook.transformItems(this, parameter);

}

TransformSpell.prototype.getReagent = function(player, parameter) {

  /*
   * TransformSpell.getReagent
   * Returns the item identifier that the transformation consumes
   */

  if(this.reagent === null) {
    return null;
  }

  return this.resolve(this.reagent, player, parameter);

}

TransformSpell.prototype.getConjure = function(player, parameter) {

  /*
   * TransformSpell.getConjure
   * Returns the item identifier that the transformation produces
   */

  if(this.conjure === null) {
    return null;
  }

  return this.resolve(this.conjure, player, parameter);

}

export { TransformSpell };
