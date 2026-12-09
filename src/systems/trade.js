const Trade = function(one, two) {

  /*
   * Class Trade
   * Container for a single trade between two items
   */

  // Reference to both players
  this.one = one;
  this.two = two;

  // Who has accepted the trade
  this.accepted = new Set();

}

Trade.prototype.getPlayers = function(player) {

  /*
   * Trade.getPlayers
   * Returns a reference to the players in the trade
   */

  return new Array(this.one, this.two);

}

Trade.prototype.getPairsTradebox = function() {

  /*
   * Trade.getPairsTradebox
   * Returns the tradebox pairs
   */

  return new Array(this.one.getTradebox(), this.two.getTradebox());

}

Trade.prototype.getPairs = function() {

  /*
   * Trade.getPairs
   * Returns a reference to pairs of traders
   */

  return new Array([ this.one, this.two ], [ this.two, this.one ]);

}

Trade.prototype.getOtherPlayer = function(player) {

  /*
   * Trade.getOtherPlayer
   * Returns the other player linked in the trade
   */

  switch(player) {
    case this.one: return this.two;
    case this.two: return this.one;
    default: return null;
  }

}

Trade.prototype.accept = function(player) {

  /*
   * Trade.accept
   * Accepts the trade for a player
   */

  this.accepted.add(player);

}

Trade.prototype.resetAccepted = function() {

  /*
   * Trade.resetAccepted
   * Resets the accepted status of the trade
   */

  this.accepted = new Set();

}

Trade.prototype.isAccepted = function() {

  /*
   * Trade.isAccepted
   * Returns true if both players accepted
   */

  return this.accepted.size === 2;

}

Trade.prototype.switchItems = function() {

  /*
   * Trade.switchItems
   * Switches the items within the tradeboxes
   */

  let [ tradeboxOne, tradeboxTwo ] = this.getPairsTradebox();

  // Swap the items
  let itemsOne = tradeboxOne.removeAllItems();
  let itemsTwo = tradeboxTwo.removeAllItems();

  for(let item of itemsOne) {
    tradeboxTwo.internalPushThing(item);
  }

  for(let item of itemsTwo) {
    tradeboxOne.internalPushThing(item);
  }

  for(let tradebox of [ tradeboxOne, tradeboxTwo ]) {
    tradebox.informSpectators();
  }

  for(let tradebox of [ tradeboxOne, tradeboxTwo ]) {
    tradebox.drop();
  }

}

export { Trade };
