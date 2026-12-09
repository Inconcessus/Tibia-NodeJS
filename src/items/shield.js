import { Weapon } from "./weapon.js";

const Shield = function(id) {

  /*
   * Class Shield
   * Wrapper for distance weapons
   */

  Weapon.call(this, id);

}

Shield.prototype = Object.create(Weapon.prototype);
Shield.prototype.constructor = Shield;

export { Shield };
