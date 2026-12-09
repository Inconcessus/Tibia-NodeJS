import { ScriptSpell } from "./spell-player-script.js";

const HouseSpell = function(sid, definition) {

  /*
   * Class HouseSpell
   * A home utility spell whose right to cast comes from house ownership, not the spellbook
   */

  ScriptSpell.call(this, sid, definition);

}

HouseSpell.prototype = Object.create(ScriptSpell.prototype);
HouseSpell.prototype.constructor = HouseSpell;

HouseSpell.prototype.castBy = function(spellbook, parameter) {

  /*
   * HouseSpell.castBy
   * Routes the cast to the spellbook path that skips the learning and vocation requirements
   */

  return spellbook.castHouseSpell(this, parameter);

}

export { HouseSpell };
