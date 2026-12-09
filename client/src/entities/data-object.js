import { PropBitFlag } from "../core/bitflag.js";

const DataObject = function(id, { flags, properties }) {

  /*
   * Class DataObject
   * Container for a generic data object class: these definitions are loaded from Tibia.dat
   */

  this.id = id;

  // Properties inherent to the object
  this.flags = flags;
  this.properties = properties;

  // Frame groups define what sprites to use for idling/walking
  this.frameGroups = new Array();

  // Sprite groups are for idling / walking: always standard a single
  this.groupCount = 1;

}

DataObject.prototype.hasDisplacement = function() {

  return this.flags.get(PropBitFlag.prototype.flags.DatFlagDisplacement);

}

DataObject.prototype.isAlwaysAnimated = function() {

  /*
   * DataObject.isAlwaysAnimated
   * Returns true when the object is supposed to be always animated (not only when moving like flying wasps)
   */

  // Read the respective flag
  return this.flags.get(PropBitFlag.prototype.flags.DatFlagAnimateAlways);

}

DataObject.prototype.setGroupCount = function(count) {

  /*
   * DataObject.setGroupCount
   * Sets the group count of the data object
   */

  this.groupCount = count;

}

DataObject.prototype.getFrameGroup = function(group) {

  /*
   * DataObject.getFrameGroup
   * Returns the requested frame group
   */

  // Always animated: only one frame group
  if(this.groupCount === 1) {
    return this.frameGroups[0];
  }

  // Make sure to return a valid frame group
  return this.frameGroups[group.clamp(0, this.groupCount - 1)];

}

DataObject.prototype.patch = function(version) {

  /*
   * DataObject.patch
   * Patches the DAT file with some hardcoded values and bitflags
   */

  // Carryable hangables (e.g., tapestries) are used on walls to hang them
  if(this.flags.get(PropBitFlag.prototype.flags.DatFlagHangable) && this.flags.get(PropBitFlag.prototype.flags.DatFlagPickupable)) {
    this.flags.set(PropBitFlag.prototype.flags.DatFlagMultiUse);
  }

  // 7.4 quality of life fixes
  if(version === 740) {

    // Translucent fix
    if(this.id === 460) {
      this.flags.set(PropBitFlag.prototype.flags.DatFlagTranslucent);
    }

    // Runes (2261-2316) and the fishing rod (2580) are used-with a distant target: the 7.4 data file
    if((this.id >= 2261 && this.id <= 2316) || this.id === 2580) {
      this.flags.set(PropBitFlag.prototype.flags.DatFlagDistUse);
    }

    // Runes carry their remaining charges in the count slot
    if(this.id >= 2261 && this.id <= 2316) {
      this.flags.set(PropBitFlag.prototype.flags.DatFlagChargeable);
    }

  }

}

export { DataObject };
