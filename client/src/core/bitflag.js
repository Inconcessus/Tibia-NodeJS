const PropBitFlag = function() {

  /*
   * Class PropBitFlag
   * Wrapper to create a bitflag class where true/false properties can be stored efficiently in a single number
   */

  this.flag = 0;

}

PropBitFlag.prototype.flags = Object.freeze({
  "DatFlagGround": 1 << 0,
  "DatFlagGroundBorder": 1 << 1,
  "DatFlagOnBottom": 1 << 2,
  "DatFlagOnTop": 1 << 3,
  "DatFlagContainer": 1 << 4,
  "DatFlagStackable": 1 << 5,
  "DatFlagForceUse": 1 << 6,
  "DatFlagMultiUse": 1 << 7,
  "DatFlagWritable": 1 << 8,
  "DatFlagWritableOnce": 1 << 9,
  "DatFlagFluidContainer": 1 << 10,
  "DatFlagSplash": 1 << 11,
  "DatFlagNotWalkable": 1 << 12,
  "DatFlagNotMoveable": 1 << 13,
  "DatFlagBlockProjectile": 1 << 14,
  "DatFlagNotPathable": 1 << 15,
  "DatFlagNoMoveAnimation": 1 << 16,
  "DatFlagPickupable": 1 << 17,
  "DatFlagHangable": 1 << 18,
  "DatFlagHookSouth": 1 << 19,
  "DatFlagHookEast": 1 << 20,
  "DatFlagRotateable": 1 << 21,
  "DatFlagLight": 1 << 22,
  "DatFlagDontHide": 1 << 23,
  "DatFlagTranslucent": 1 << 24,
  "DatFlagDisplacement": 1 << 25,
  "DatFlagElevation": 1 << 26,
  "DatFlagLyingCorpse": 1 << 27,
  "DatFlagAnimateAlways": 1 << 28,
  "DatFlagMinimapColor": 1 << 29,
  // Added by Forby to indicate dist use (rods, runes) and chargable to show count on runes not in 7.4 Tibia.dat
  "DatFlagDistUse": 1 << 30,
  "DatFlagChargeable": 1 << 31
});

PropBitFlag.prototype.get = function(flag) {

  /*
   * PropBitFlag.get
   * Returns true if the flag is set
   */

  return (this.flag & flag) !== 0;

}

PropBitFlag.prototype.set = function(flag) {

  /*
   * PropBitFlag.set
   * Sets a particular bitflag
   */

  this.flag |= flag;

}

PropBitFlag.prototype.print = function() {

  /*
   * PropBitFlag.print
   * Prints all the flags that are set in the bitflag
   */

  for(let flag of Object.keys(this.flags)) {
    if(this.get(this.flags[flag])) {
      console.log(flag);
    }
  }

}

export { PropBitFlag };
