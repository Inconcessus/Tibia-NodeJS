import { Item } from "./item.js";
import { FrameGroup } from "../rendering/frame-group.js";
import { Position } from "../core/position.js";

const FluidThing = function(id, subtype) {

  /*
   * Class FluidThing
   * Container for fluid containers (e.g., troughs and vials) but also splashes (e.g., blood)
   */

  // Inherits from item: its subtype slot carries the fluid type instead of a stack count
  Item.call(this, id, subtype);

}

FluidThing.prototype = Object.create(Item.prototype);
FluidThing.prototype.constructor = FluidThing;

FluidThing.prototype.FLUID_COLORS = new Object({
  "TRANSPARENT": 0,
  "BLUE": 1,
  "RED": 2,
  "BROWN": 3,
  "GREEN": 4,
  "YELLOW": 5,
  "WHITE": 6,
  "PURPLE": 7
});

FluidThing.prototype.getPattern = function(pattern) {

  /*
   * FluidThing.getPattern
   * Returns the pattern for the liquid item
   */

  let frameGroup = this.getFrameGroup(FrameGroup.prototype.NONE);

  // Map it to the correct sprite index
  let index = this.getLiquidPatternIndex();

  let x = (index % 4) % frameGroup.pattern.x;
  let y = Math.floor(index / 4) % frameGroup.pattern.y;

  // Return the pattern
  return new Position(x, y, 0);

}

FluidThing.prototype.getFluidType = function() {

  /*
   * FluidThing.getFluidType
   * Returns the fluid type carried in the subtype slot (e.g., water, blood, mana)
   */

  return this.getSubtype();

}

FluidThing.prototype.getLiquidPatternIndex = function() {

  /*
   * FluidThing.getLiquidPatternIndex
   * Returns the index of the liquid pattern
   */

  switch(this.getFluidType()) {
    case CONST.FLUID.NONE:
      return this.FLUID_COLORS.TRANSPARENT;
    case CONST.FLUID.WATER:
    case CONST.FLUID.WATER2:
      return this.FLUID_COLORS.BLUE;
    case CONST.FLUID.MANA:
      return this.FLUID_COLORS.PURPLE;
    case CONST.FLUID.BEER:
      return this.FLUID_COLORS.BROWN;
    case CONST.FLUID.OIL:
      return this.FLUID_COLORS.BROWN;
    case CONST.FLUID.BLOOD:
      return this.FLUID_COLORS.RED;
    case CONST.FLUID.SLIME:
    case CONST.FLUID.SLIME2:
      return this.FLUID_COLORS.GREEN;
    case CONST.FLUID.MUD:
      return this.FLUID_COLORS.BROWN;
    case CONST.FLUID.LEMONADE:
      return this.FLUID_COLORS.YELLOW;
    case CONST.FLUID.MILK:
      return this.FLUID_COLORS.WHITE;
    case CONST.FLUID.WINE:
      return this.FLUID_COLORS.PURPLE;
    case CONST.FLUID.HEALTH:
      return this.FLUID_COLORS.RED;
    case CONST.FLUID.URINE:
      return this.FLUID_COLORS.YELLOW;
    case CONST.FLUID.RUM:
      return this.FLUID_COLORS.BROWN;
    case CONST.FLUID.FRUITJUICE:
      return this.FLUID_COLORS.YELLOW;
    case CONST.FLUID.COCONUTMILK:
      return this.FLUID_COLORS.WHITE;
    case CONST.FLUID.TEA:
      return this.FLUID_COLORS.BROWN;
    case CONST.FLUID.MEAD:
      return this.FLUID_COLORS.BROWN;
    case CONST.FLUID.LAVA:
      return this.FLUID_COLORS.RED;
    default: 
      return this.FLUID_COLORS.TRANSPARENT;
  }   
  
}

export { FluidThing };
