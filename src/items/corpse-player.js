import { Corpse } from "./corpse.js";

const SIZE = 10;

const PlayerCorpse = function(id, name) {

  /*
   * Class PlayerCorpse
   * Wrapper for player corpses
   */

  // Inherits from container
  Corpse.call(this, id, SIZE);

  this.name = name;

}

PlayerCorpse.prototype = Object.create(Corpse.prototype);
PlayerCorpse.prototype.constructor = PlayerCorpse;

PlayerCorpse.prototype.getName = function() {

  /*
   * PlayerCorpse.getName
   * Returns the name of the corpse
   */

  return this.name;

}

PlayerCorpse.prototype.getLookText = function() {

  /*
   * PlayerCorpse.getLookText
   * Overrides the getLookText API
   */

  return `You see the corpse of ${this.getName()}. May they rest in peace.`;

}

export { PlayerCorpse }
