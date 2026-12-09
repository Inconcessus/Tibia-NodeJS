import CONST from "#const/constants.json" with { "type": "json" };

import { Item } from "./item.js";

const Fluid = function(id) {

  /*
   * Class Fluid
   * Base class for items that carry a fluid type distinct from a stack count
   */

  // Inherit from item
  Item.call(this, id);

  // The fluid held by the item, none until it is filled
  this.fluidType = CONST.FLUID.NONE;

}

Fluid.prototype = Object.create(Item.prototype);
Fluid.prototype.constructor = Fluid;

Fluid.prototype.getFluidType = function() {

  /*
   * Fluid.getFluidType
   * Returns the fluid type held by the item
   */

  return this.fluidType;

}

Fluid.prototype.setFluidType = function(fluidType) {

  /*
   * Fluid.setFluidType
   * Sets the fluid type held by the item
   */

  this.fluidType = fluidType;

  return this;

}

Fluid.prototype.isEmpty = function() {

  /*
   * Fluid.isEmpty
   * Returns true when the item holds no fluid
   */

  return this.getFluidType() === CONST.FLUID.NONE;

}

Fluid.prototype.getSubtype = function() {

  /*
   * Fluid.getSubtype
   * A fluid carries its type in the count slot the protocol gives every item
   */

  return this.getFluidType();

}

Fluid.prototype.setSubtype = function(value) {

  /*
   * Fluid.setSubtype
   * A count-slot value fills the fluid with that type
   */

  return this.setFluidType(value);

}

Fluid.prototype.getFluidName = function() {

  /*
   * Fluid.getFluidName
   * Returns the spoken name of the fluid
   */

  switch(this.getFluidType()) {
    case CONST.FLUID.WATER:
    case CONST.FLUID.WATER2:
      return "water";
    case CONST.FLUID.BLOOD:
      return "blood";
    case CONST.FLUID.BEER:
      return "beer";
    case CONST.FLUID.SLIME:
    case CONST.FLUID.SLIME2:
      return "slime";
    case CONST.FLUID.LEMONADE:
      return "lemonade";
    case CONST.FLUID.MILK:
      return "milk";
    case CONST.FLUID.MANA:
      return "mana fluid";
    case CONST.FLUID.HEALTH:
      return "life fluid";
    case CONST.FLUID.OIL:
      return "oil";
    case CONST.FLUID.URINE:
      return "urine";
    case CONST.FLUID.COCONUTMILK:
      return "coconut milk";
    case CONST.FLUID.WINE:
      return "wine";
    case CONST.FLUID.MUD:
      return "mud";
    case CONST.FLUID.FRUITJUICE:
      return "fruit juice";
    case CONST.FLUID.LAVA:
      return "lava";
    case CONST.FLUID.RUM:
      return "rum";
    default:
      return "liquid";
  }

}

Fluid.prototype.toJSON = function() {

  /*
   * Fluid.toJSON
   * Serializes a fluid, persisting its type rather than a stack count
   */

  return new Object({
    "id": this.id,
    "fluidType": this.fluidType,
    "actionId": this.actionId,
    "duration": this.duration
  });

}

export { Fluid };
