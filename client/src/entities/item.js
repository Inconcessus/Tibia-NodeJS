import { Thing } from "./thing.js";
import { PropBitFlag } from "../core/bitflag.js";
import { FrameGroup } from "../rendering/frame-group.js";
import { Position } from "../core/position.js";

const Item = function(id, subtype = 1) {

  /*
   * Class Item
   * Container for an item with an identifier and the single subtype scalar the protocol carries:
   * a stack count, a charge count, a fluid type or a key number depending on the item itself
   */

  // Inherits from thing
  Thing.call(this, id);

  // Raw count-slot value from the protocol: interpret it through getCount, getSubtype or
  // FluidThing.getFluidType rather than reading it directly
  this.subtype = subtype;

}

Item.prototype = Object.create(Thing.prototype);
Item.prototype.constructor = Item;

Item.prototype.getPattern = function() {

  /*
   * Item.getPattern
   * Returns the pattern of an item: this may be different for various types of items (e.g., stackables, hangables, and liquids)
   */

  // Things have no frame group
  let frameGroup = this.getFrameGroup(FrameGroup.prototype.NONE);

  // If stackable get the stackable pattern instead
  if(this.isStackable() && frameGroup.pattern.x == 4 && frameGroup.pattern.y == 2) {
    return this.getCountPattern();
  }

  // No pattern
  return Position.prototype.NULL;

}

Item.prototype.getCount = function() {

  /*
   * Item.getCount
   * Returns how many of the item this stack holds: only stackables carry a real amount, anything
   * else is a single object whose subtype slot means something other than a count
   */

  if(!this.isStackable()) {
    return 1;
  }

  return this.subtype;

}

Item.prototype.getSubtype = function() {

  /*
   * Item.getSubtype
   * Returns the raw count-slot value the protocol carried, before the item interprets it
   */

  return this.subtype;

}

Item.prototype.isPickupable = function() {

  /*
   * Item.isPickupable
   * Returns true if the item can be picked up
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagPickupable);

}

Item.prototype.isElevation = function() {

  /*
   * Item.isElevation
   * Returns true when an item has elevation
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagElevation);

}

Item.prototype.getElevation = function() {

  /*
   * Item.getElevation
   * Returns the elevation of the thing 
   */
  
  if(!this.hasFlag(PropBitFlag.prototype.flags.DatFlagElevation)) {
    return 0;
  }

  return this.getDataObject().properties.elevation / 32;

}

Item.prototype.isBottom = function() {

  /*
   * Item.isBottom
   * Returns true for the wall layer of a tile: ground borders and on-bottom items (e.g., walls)
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagGroundBorder | PropBitFlag.prototype.flags.DatFlagOnBottom);

}

Item.prototype.isWriteable = function() {

  /*
   * Item.isWriteable
   * Returns true when an item can be written to
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagWritable | PropBitFlag.prototype.flags.DatFlagWritableOnce);

}

Item.prototype.isMoveable = function() {

  /*
   * Item.isMoveable
   * Returns true if the item is moveable
   */

  return !this.hasFlag(PropBitFlag.prototype.flags.DatFlagNotMoveable);

}

Item.prototype.isChargeable = function() {

  /*
   * Item.isChargeable
   * Returns true when the item's count slot carries a charge count to display (runes)
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagChargeable);

}

Item.prototype.isStackable = function() {

  /*
   * Item.isStackable
   * Returns true when an item has its stackable flag set
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagStackable);

}

Item.prototype.getCountPattern = function() {

  /*
   * Item.getCountPattern
   * Returns the pattern for stackable items that shows the respective item count
   */

  let count = this.getCount();

  // These are hardcoded patterns
  if(count === 1) {
    return new Position(0, 0, 0);
  } else if(count === 2) {
    return new Position(1, 0, 0);
  } else if(count === 3) {
    return new Position(2, 0, 0);
  } else if(count === 4) {
    return new Position(3, 0, 0);
  } else if(count === 5) {
    return new Position(4, 0, 0);
  } else if(count < 10) {
    return new Position(0, 1, 0);
  } else if(count < 25) {
    return new Position(1, 1, 0);
  } else if(count < 50) {
    return new Position(2, 1, 0);
  } else {
    return new Position(3, 1, 0);
  }

}

export { Item };
