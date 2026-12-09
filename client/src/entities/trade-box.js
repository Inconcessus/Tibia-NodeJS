const TradeBox = function(packet) {

  /*
   * Class TradeBox
   * Container for items to be traded
   */

  this.cid = packet.cid;
  this.items = packet.items;
  this.weight = packet.weight;
  this.accepted = false;

}

TradeBox.prototype.setWeight = function(weight) {

  /*
   * TradeBox.setWeight
   * Sets the total weight of the tradebox
   */

  this.weight = weight;

}

TradeBox.prototype.getContainerId = function() {

  /*
   * TradeBox.getContainerId
   * Returns the container identifier of the tradebox
   */

  return this.cid;

}

TradeBox.prototype.setItems = function(items, weight) {

  /*
   * TradeBox.setItems
   * Sets the items and the total weight of the tradebox
   */

  this.items = items;
  this.weight = weight;

}

TradeBox.prototype.getItems = function() {

  /*
   * TradeBox.getItems
   * Returns the items in the trade box
   */

  return this.items;

}

TradeBox.prototype.peekIndex = function(index) {

  /*
   * TradeBox.peekIndex
   * Peeks at an item in a given index
   */

  // The slot does not exist
  if(index < 0 || index >= this.items.length) {
    return null;
  }

  return this.items[index];

}

TradeBox.prototype.render = function() {

  /*
   * TradeBox.render
   * Does not render because the tradebox is drawn by the trade modal
   */

}

export { TradeBox };
