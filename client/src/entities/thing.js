import { PropBitFlag } from "../core/bitflag.js";
import { FrameGroup } from "../rendering/frame-group.js";

const Thing = function(id) {

  /*
   * Class Thing
   * Wrapper for things that reference the data object buffer
   */

  // Each thing has an identifier and a parent
  this.id = id;

}

Thing.prototype.getId = function() {

  /*
   * Thing.getId
   * Returns the identifier of the thing
   */

  return this.id;

}

Thing.prototype.isAnimated = function() {

  /*
   * Thing.isAnimated
   * Returns true if the thing is animated
   */

  return this.getFrameGroup(FrameGroup.prototype.NONE).animationLength > 1;

}

Thing.prototype.getLight = function() {

  /*
   * Thing.getLight
   * Returns light from the data object
   */

  return this.getDataObject().properties.light || null;

}

Thing.prototype.hasDisplacement = function() {

  /*
   * Thing.hasDisplacement
   * Returns true if the thing has a displacement for itself (e.g., counters)
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagDisplacement);

}

Thing.prototype.getFrame = function() {

  /*
   * Thing.getFrame
   * Sets the parent of the container
   */

  let group = this.getFrameGroup(FrameGroup.prototype.NONE);

  // There are no animations for the thing: return the first frame
  if(!group.isAnimated()) {
    return 0;
  }

  return group.getAlwaysAnimatedFrame();

}

Thing.prototype.isMultiUse = function() {

  /*
   * Thing.isMultiUse
   * Returns true if the item can be used with something else
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagMultiUse);

}

Thing.prototype.allowsDistanceUseWith = function() {

  /*
   * Thing.allowsDistanceUseWith
   * Returns true if the item may be used-with a target that is not adjacent (fishing rod, runes).
   * The server still enforces the range
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagDistUse);

}

Thing.prototype.isRotateable = function() {

  /*
   * Thing.isRotateable
   * Returns true if the item is rotateable
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagRotateable);

}

Thing.prototype.isPickupable = function() {

  /*
   * Thing.isPickupable
   * Returns true if the item is pickupable
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagPickupable);

}

Thing.prototype.isWalkable = function() {

  /*
   * Thing.isWalkable
   * Returns true when an item is walkable 
   */

  return !this.hasFlag(PropBitFlag.prototype.flags.DatFlagNotWalkable);

}

Thing.prototype.isPathable = function() {

  /*
   * Thing.isPathable
   * Returns true when an item can be considered for pathfinding
   */

  return !this.hasFlag(PropBitFlag.prototype.flags.DatFlagNotPathable);

}

Thing.prototype.isSplash = function() {

  /*
   * Thing.isSplash
   * Returns true if the item is a fluid splash
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagSplash);

}

Thing.prototype.isFluidContainer = function() {

  /*
   * Thing.isFluidContainer
   * Returns true if the item is a fluid container
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagFluidContainer);

}

Thing.prototype.isLight = function() {

  /*
   * Thing.isLight
   * Returns true if the thing is a light emitter
   */

  return this.hasFlag(PropBitFlag.prototype.flags.DatFlagLight)

}

Thing.prototype.getMinimapColor = function() {

  /*
   * Thing.getMinimapColor
   * Returns the minimap color of a thing
   */

  if(this.getId() === 0) {
    return null;
  }

  // The flag is not set
  if(!this.hasFlag(PropBitFlag.prototype.flags.DatFlagMinimapColor)) {
    return null;
  }

  // Return the color
  return this.getDataObject().properties.minimapColor;

}

Thing.prototype.getFrameGroup = function(group) {

  /*
   * Thing.getFrameGroup
   * Returns the frame group of the object
   */

  return this.getDataObject().frameGroups[group];

}

Thing.prototype.getDataObject = function() {

  /*
   * Thing.getDataObject
   * Returns the data object based on the identifier
   */

  return gameClient.dataObjects.get(this.getId());

}


Thing.prototype.hasFlag = function(flag) {

  /*
   * Thing.hasFlag
   * Returns whether the flag in the data object is set
   */

  return this.getDataObject().flags.get(flag);

}

export { Thing };
