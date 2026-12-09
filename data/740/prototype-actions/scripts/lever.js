const SWITCH_OFF = 1945;
const SWITCH_ON = 1946;

const onUse = function(player, item) {

  /*
   * onUse
   * Flips a plain switch to its opposite state so any lever toggles without a unique action of its own
   */

  // A lever with its own unique action owns its behaviour: the plain toggle would double-fire
  if(item.hasUniqueAction("use")) {
    return false;
  }

  if(item.getId() === SWITCH_ON) {
    item.transform(SWITCH_OFF);
    return true;
  }

  item.transform(SWITCH_ON);
  return true;

}

export default onUse;
