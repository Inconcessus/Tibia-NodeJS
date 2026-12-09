import { Fluid } from "./fluid.js";

const Splash = function(id) {

  /*
   * Class Splash
   * Wrapper for liquid splashes on the group
   */

  // Inherit from fluid
  Fluid.call(this, id);

}

Splash.prototype = Object.create(Fluid.prototype);
Splash.prototype.constructor = Splash;

Splash.prototype.carryDecayState = function(thing) {

  /*
   * Splash.carryDecayState
   * A decayed splash keeps its fluid type
   */

  thing.setFluidType(this.getFluidType());

}

Splash.prototype.getLookText = function(adjacent, los) {

  /*
   * Splash.getLookText
   * Returns the look text of a splash
   */

  // Simple
  return `You see ${this.getArticle()} ${this.getName()} of ${this.getFluidName()}.`;

}

export { Splash };
