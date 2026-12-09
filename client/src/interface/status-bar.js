const StatusBar = function() {

  /*
   * Class StatusBar
   * Container for the status bar that keeps active conditions
   */

  this.statusBarElement = document.getElementById("status-bar");

}

StatusBar.prototype.update = function() {

  /*
   * StatusBar.update
   * Updates the players status bar
   */

  let conditions = gameClient.player.getConditions();

  // Create the nodes from the available identifiers: unknown are skipped
  let conditionNodes = new Array();

  for(let condition of conditions.keys()) {

    let node = this.getStatusImage(condition);

    if(node === null || condition === CONST.CONDITION.FOOD) {
      continue;
    }

    conditionNodes.push(node);

  }

  // Invert the food condition
  if(!conditions.has(CONST.CONDITION.FOOD)) {
    conditionNodes.push(this.getStatusImage(CONST.CONDITION.FOOD));
  }

  this.statusBarElement.replaceChildren(...conditionNodes);

}

StatusBar.prototype.getStatusImage = function(cid) {

  /*
   * StatusBar.getStatusImage
   * Creates a single status node for the status bar
   */

  let className = this.getStatusClassName(cid);

  if(className === null) {
    return null;
  }

  // Create a div
  let node = document.createElement("div");
  node.className = `status-icon ${className}`;

  return node;

}

StatusBar.prototype.getStatusClassName = function(cid) {

  /*
   * StatusBar.getStatusClassName
   * Returns the CSS class that maps a condition to its spritesheet icon
   */

  // Classes are mapped in a spritesheet in CSS
  switch(cid) {
    case CONST.CONDITION.PARALYZED: return "paralyzed";
    case CONST.CONDITION.FOOD: return "food";
    case CONST.CONDITION.PROTECTION_ZONE: return "protection";
    case CONST.CONDITION.MANASHIELD: return "manashield";
    case CONST.CONDITION.BLEEDING: return "bleeding";
    case CONST.CONDITION.INVISIBLE: return "invisible";
    case CONST.CONDITION.DRUNK: return "drunk";
    case CONST.CONDITION.POISON: return "poisoned";
    case CONST.CONDITION.BURN: return "burning";
    case CONST.CONDITION.ENERGY: return "electrified";
    case CONST.CONDITION.HASTE: return "haste";
    case CONST.CONDITION.COMBAT: return "combat";
    case CONST.CONDITION.LIGHT: return "light";
    default: return null;
  }

}

export { StatusBar };
