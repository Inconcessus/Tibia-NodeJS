import { PlayerSpell } from "./spell-player.js";

const ScriptSpell = function(sid, definition) {

  /*
   * Class ScriptSpell
   * A player spell that applies a creature effect through a script callback
   */

  PlayerSpell.call(this, sid, definition);

  // Must have a script assigned
  this.script = definition.script ?? null;

}

ScriptSpell.prototype = Object.create(PlayerSpell.prototype);
ScriptSpell.prototype.constructor = ScriptSpell;

ScriptSpell.prototype.castBy = function(spellbook, parameter) {

  /*
   * ScriptSpell.castBy
   * Routes the cast to the spellbook path that pays for and applies a creature effect, and returns whether it happened
   */

  return spellbook.castEffect(this, parameter);

}

ScriptSpell.prototype.cast = function(source, target, parameter) {

  /*
   * ScriptSpell.cast
   * Runs the spell's script callback with the spoken parameter
   */

  // Do not evoke
  if(this.script === null) {
    return false;
  }

  return this.script.call(this, source, target, parameter);

}

export { ScriptSpell };
