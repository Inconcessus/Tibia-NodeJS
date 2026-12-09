import { RETVAL_TRADE } from "./npc-trade-catalog.js";

const Trader = function() {

  /*
   * Trader
   * Provides shared NPC item-trading behaviour
   */

}

Trader.prototype.canTrade = function(player) {

  /*
   * Trader.canTrade
   * Returns whether the trader is willing to deal with the player at all
   */

  return true;

}

Trader.prototype.tradeRefused = function(player, item) {

  /*
   * Trader.tradeRefused
   * Returns the response used when the trader will not deal with the player
   */

  return "I do not trade with you.";

}

Trader.prototype.tradeOffer = function(player, item) {

  /*
   * Trader.tradeOffer
   * Returns the question used to confirm a trade
   */

  return item.getDefaultDescription();

}

Trader.prototype.tradeUnknownItem = function(player, item) {

  /*
   * Trader.tradeUnknownItem
   * Returns the response used when an item is not sold
   */

  return "I do not sell that.";

}

Trader.prototype.tradeUnknownItemSell = function(player, item) {

  /*
   * Trader.tradeUnknownItemSell
   * Returns the response used when an item is not bought
   */

  return "I do not buy that.";

}

Trader.prototype.tradeNotEnoughMoney = function(player, item) {

  /*
   * Trader.tradeNotEnoughMoney
   * Returns the response used when the player cannot afford a purchase
   */

  return "Come back, when you have enough money.";

}

Trader.prototype.tradeNotEnoughItems = function(player, item) {

  /*
   * Trader.tradeNotEnoughItems
   * Returns the singular response used when the player lacks an item
   */

  return "Sorry, you do not have one.";

}

Trader.prototype.tradeNotEnoughItemsPlural = function(player, item) {

  /*
   * Trader.tradeNotEnoughItemsPlural
   * Returns the plural response used when the player lacks items
   */

  return "Sorry, you do not have so many.";

}

Trader.prototype.tradeNotEnoughCapacity = function(player, item) {

  /*
   * Trader.tradeNotEnoughCapacity
   * Returns the response used when a purchase is too heavy
   */

  return "You cannot carry that.";

}

Trader.prototype.tradeNoSpace = function(player, item) {

  /*
   * Trader.tradeNoSpace
   * Returns the response used when a purchase does not fit
   */

  return "You do not have enough room.";

}

Trader.prototype.tradeSuccess = function(player, item) {

  /*
   * Trader.tradeSuccess
   * Returns the response used after a successful purchase
   */

  return "Here you are.";

}

Trader.prototype.tradeSuccessSell = function(player, item) {

  /*
   * Trader.tradeSuccessSell
   * Returns the response used after a successful sale
   */

  return "Ok. Here is your money.";

}

Trader.prototype.tradeDecline = function(player, item) {

  /*
   * Trader.tradeDecline
   * Returns the response used when a purchase is declined
   */

  return "Hmm, but next time.";

}

Trader.prototype.tradeDeclineSell = function(player, item) {

  /*
   * Trader.tradeDeclineSell
   * Returns the response used when a sale is declined
   */

  return "Maybe next time.";

}

Trader.prototype.tradePremiumRequired = function(player, item) {

  /*
   * Trader.tradePremiumRequired
   * Returns the response used when a purchase requires premium
   */

  return "I'm sorry, but you need a premium account if you want to buy furniture.";

}

Trader.prototype.getTradeResponse = function(player, item, code) {

  /*
   * Trader.getTradeResponse
   * Calls the prototype callback for a trade result
   */

  if(code === RETVAL_TRADE.DECLINE && item.getAction() === "sell") {
    return this.tradeDeclineSell(player, item);
  }

  if(code === RETVAL_TRADE.NOT_ENOUGH_ITEMS && item.getAmount() > 1) {
    return this.tradeNotEnoughItemsPlural(player, item);
  }

  switch(code) {
    case RETVAL_TRADE.UNKNOWN_ITEM:
      return this.tradeUnknownItem(player, item);
    case RETVAL_TRADE.UNKNOWN_ITEM_SELL:
      return this.tradeUnknownItemSell(player, item);
    case RETVAL_TRADE.NOT_ENOUGH_MONEY:
      return this.tradeNotEnoughMoney(player, item);
    case RETVAL_TRADE.NOT_ENOUGH_ITEMS:
      return this.tradeNotEnoughItems(player, item);
    case RETVAL_TRADE.NOT_ENOUGH_CAPACITY:
      return this.tradeNotEnoughCapacity(player, item);
    case RETVAL_TRADE.NO_SPACE:
      return this.tradeNoSpace(player, item);
    case RETVAL_TRADE.SUCCESS:
      return this.tradeSuccess(player, item);
    case RETVAL_TRADE.SUCCESS_SELL:
      return this.tradeSuccessSell(player, item);
    case RETVAL_TRADE.DECLINE:
      return this.tradeDecline(player, item);
    case RETVAL_TRADE.DECLINE_SELL:
      return this.tradeDeclineSell(player, item);
    case RETVAL_TRADE.NOT_ENOUGH_ITEMS_PLURAL:
      return this.tradeNotEnoughItemsPlural(player, item);
    case RETVAL_TRADE.PREMIUM_REQUIRED:
      return this.tradePremiumRequired(player, item);
  }

  return null;

}

Trader.prototype.tradeState = function*({ player, tradeRequest }) {

  /*
   * Trader.tradeState
   * Confirms a trade request and responds to the outcome
   */

  this.say(this.tradeOffer(player, tradeRequest));

  let input = yield;

  // A trader who will not deal with the player still names the offer, and refuses whatever the answer
  if(!this.canTrade(player)) {
    this.say(this.tradeRefused(player, tradeRequest));
    return this.baseState;
  }

  // Declining returns to the regular conversation
  if(!this.isConfirmation(input)) {
    this.say(this.getTradeResponse(player, tradeRequest, RETVAL_TRADE.DECLINE));
    return this.baseState;
  }

  let exchangeSystem = gameServer.world.exchangeSystem;
  let code = null;

  // The catalog verbs are content: map them on to the exchange system here
  switch(tradeRequest.getAction()) {
    case "buy":
      code = exchangeSystem.completePurchase(player, tradeRequest);
      break;
    case "sell":
      code = exchangeSystem.completeSale(player, tradeRequest);
      break;
  }

  this.say(this.getTradeResponse(player, tradeRequest, code));

  return this.baseState;

}

export { Trader };
