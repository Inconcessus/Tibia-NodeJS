import CONST from "#const/constants.json" with { "type": "json" };
import { Item } from "./item.js";

const Trashholder = function(id) {

  /*
   * Class Trashholder
   * Item that destroys the items that are added to it
   */

  // Inherits from Item
  Item.call(this, id);

}

Trashholder.prototype = Object.create(Item.prototype);
Trashholder.prototype.constructor = Trashholder;

Trashholder.prototype.getTrashEffect = function() {

  /*
   * Trashholder.getTrashEffect
   * Returns the trash effect after trashing an item, or null when it swallows items without one
   */

  switch(this.getAttribute("effect")) {
    case "none": return null;
    case "fire": return CONST.EFFECT.MAGIC.HITBYFIRE;
    case "bluebubble": return CONST.EFFECT.MAGIC.LOSEENERGY;
    case "greenbubble": return CONST.EFFECT.MAGIC.GREEN_RINGS;
    default: return CONST.EFFECT.MAGIC.POFF;
  }

}

export { Trashholder };
