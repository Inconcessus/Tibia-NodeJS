const ConditionManager = function(data) {

  /*
   * Class ConditionManager
   * Handler for player conditions
   */

  // Wrapper around a map of conditions
  this.conditions = data;

}

ConditionManager.prototype.hasCondition = function(cid) {

  /*
   * ConditionManager.hasCondition
   * Returns true if the player is currently suffering from the condition
   */

  return this.conditions.has(cid);

}

ConditionManager.prototype.set = function(conditions) {

  /*
   * ConditionManager.set
   * Overwrites the current conditions affecting the player
   */

  // Set state
  this.conditions = conditions;

  // Drunk status
  if(this.hasCondition(CONST.CONDITION.DRUNK) && !this.hasCondition(CONST.CONDITION.SUPPRESS_DRUNK)) {
    document.getElementById("screen").style.filter = "blur(2px)";
  } else {
    document.getElementById("screen").style.filter = "";
  }

  // Always update the status bar
  gameClient.interface.statusBar.update();

}

ConditionManager.prototype.getCondition = function(cid) {

  /*
   * ConditionManager.getCondition
   * Returns the condition belonging to an identifier
   */

  if(!this.hasCondition(cid)) {
    return null;
  }

  return this.conditions.get(cid);

}

ConditionManager.prototype.getConditions = function() {

  /*
   * ConditionManager.getConditions
   * Returns the conditions
   */

  return this.conditions;

}

export { ConditionManager };
