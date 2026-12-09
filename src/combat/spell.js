import { Properties } from "./properties.js";

const Spell = function(sid, definition) {

  /*
   * Class Spell
   * Wrapper for a universal spell effect that can be cast by any creature
   */

  this.sid = sid;

  // Reference the script callback that implements the spell effect
  this.script = definition.script ?? null;

}

Spell.prototype.getId = function() {

  /*
   * Spell.getId
   * Returns the identifier of the spell
   */

  return this.sid;

}

Spell.prototype.cast = function(source, target, properties = new Properties()) {

  /*
   * Spell.cast
   * Casts the spell effect: the source is always a creature and the target is either a creature or tile
   */

  // Do not evoke
  if(this.script === null) {
    return false;
  }

  // Cast with empty properties by default
  return this.script.call(this, source, target, properties);

}

export { Spell };
