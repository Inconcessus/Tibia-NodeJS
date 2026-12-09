import { CURRENCY } from "#data/items/identifiers.js";

const TradeRequest = function(action, amount, item) {

  /*
   * Class TradeRequest
   * Wrapper for a trade request with an NPC
   */

  this.action = action;
  this.amount = amount;
  this.item = item;

  // These are set when the request is resolved against a trade catalog
  this.id = null;
  this.price = null;
  this.currencyId = null;
  this.subtype = null;
  this.contents = null;
  this.actionId = null;
  this.premium = false;

}

TradeRequest.prototype.isPremium = function() {

  /*
   * TradeRequest.isPremium
   * Returns whether the matched ware is one only a premium account may buy
   */

  return this.premium;

}

TradeRequest.prototype.setPremium = function(premium) {

  /*
   * TradeRequest.setPremium
   * Records the premium flag of the matched catalog entry
   */

  this.premium = premium;

}

TradeRequest.prototype.getAction = function() {

  /*
   * TradeRequest.getAction
   * Returns the requested action (e.g., buy or sell)
   */

  return this.action;

}

TradeRequest.prototype.setAction = function(action) {

  /*
   * TradeRequest.setAction
   * Sets the requested action
   */

  this.action = action;

}

TradeRequest.prototype.getAmount = function() {

  /*
   * TradeRequest.getAmount
   * Returns the number of items in the request
   */

  return this.amount;

}

TradeRequest.prototype.setAmount = function(amount) {

  /*
   * TradeRequest.setAmount
   * Sets the number of items in the request
   */

  this.amount = amount;

}

TradeRequest.prototype.getItem = function() {

  /*
   * TradeRequest.getItem
   * Returns the item name that was requested by the player
   */

  return this.item;

}

TradeRequest.prototype.setItem = function(item) {

  /*
   * TradeRequest.setItem
   * Sets the item name that was requested by the player
   */

  this.item = item;

}

TradeRequest.prototype.getId = function() {

  /*
   * TradeRequest.getId
   * Returns the identifier of the traded thing
   */

  return this.id;

}

TradeRequest.prototype.setId = function(id) {

  /*
   * TradeRequest.setId
   * Sets the identifier of the traded thing
   */

  this.id = id;

}

TradeRequest.prototype.getPrice = function() {

  /*
   * TradeRequest.getPrice
   * Returns the price of a single traded thing
   */

  return this.price;

}

TradeRequest.prototype.setPrice = function(price) {

  /*
   * TradeRequest.setPrice
   * Sets the price of a single traded thing
   */

  this.price = price;

}

TradeRequest.prototype.getCurrencyId = function() {

  /*
   * TradeRequest.getCurrencyId
   * Returns the identifier of the trade currency
   */

  return this.currencyId;

}

TradeRequest.prototype.setCurrencyId = function(currencyId = CURRENCY.GOLD) {

  /*
   * TradeRequest.setCurrencyId
   * Sets the identifier of the trade currency
   */

  this.currencyId = currencyId;

}

TradeRequest.prototype.getSubtype = function() {

  /*
   * TradeRequest.getSubtype
   * Returns the configured item subtype, such as the liquid inside a fluid container
   */

  return this.subtype;

}

TradeRequest.prototype.setSubtype = function(subtype) {

  /*
   * TradeRequest.setSubtype
   * Sets the configured item subtype
   */

  this.subtype = subtype;

}

TradeRequest.prototype.getActionId = function() {

  /*
   * TradeRequest.getActionId
   * Returns the action identifier a bought key is cut to, or null when the ware carries none
   */

  return this.actionId;

}

TradeRequest.prototype.setActionId = function(actionId) {

  /*
   * TradeRequest.setActionId
   * Sets the action identifier the ware is created with
   */

  this.actionId = actionId;

}

TradeRequest.prototype.getItemOptions = function() {

  /*
   * TradeRequest.getItemOptions
   * The ware's delivery options: the door a bought key is cut to and a fluid's or rune's contents
   */

  return {
    "subtype": this.getSubtype(),
    "actionId": this.getActionId()
  };

}

TradeRequest.prototype.getContents = function() {

  /*
   * TradeRequest.getContents
   * Returns the configured contents of a container purchase
   */

  return this.contents;

}

TradeRequest.prototype.setContents = function(contents) {

  /*
   * TradeRequest.setContents
   * Sets the configured contents of a container purchase
   */

  this.contents = contents;

}

TradeRequest.prototype.getDefaultDescription = function() {

  /*
   * TradeRequest.getDefaultDescription
   * Returns the default confirmation question for the request
   */

  let name = this.getItemName();
  let prototype = gameServer.database.getThingPrototype(this.getId());

  if(this.getSubtype() !== null && prototype !== null && prototype.getType() === "fluidContainer") {

    let fluidContainer = gameServer.database.createThing(this.getId()).setFluidType(this.getSubtype());
    let fluid = fluidContainer.getFluidName();

    if(fluid !== null) {
      name = `${name} of ${fluid}`;
    }

  }

  return `Would you like to ${this.getAction()} ${this.getAmount()} ${name} for ${this.calculateCost()} ${this.getCurrencyName()}?`;

}

TradeRequest.prototype.setEntry = function(entry) {

  /*
   * TradeRequest.setEntry
   * Completes the request with a matched trade catalog entry
   */

  this.setId(entry.id);
  this.setPrice(entry.price);
  this.setCurrencyId(entry.currencyId);
  this.setSubtype(entry.subtype);
  this.setContents(entry.contents);
  this.setActionId(entry.actionId);
  this.setPremium(entry.premium);

}

TradeRequest.prototype.getItemName = function() {

  /*
   * TradeRequest.getItemName
   * Returns the item name from its item definition for the requested amount
   */

  let prototype = gameServer.database.getThingPrototype(this.getId());

  if(prototype === null) {
    return null;
  }

  // Singular
  if(this.getAmount() === 1) {
    return prototype.getProperty("name");
  }

  // Attempt plural
  let plural = prototype.getProperty("plural");

  if(plural === null) {
    return prototype.getProperty("name");
  }

  return plural;

}

TradeRequest.prototype.getCurrencyName = function() {

  /*
   * TradeRequest.getCurrencyName
   * Returns the configured currency name directly from its item definition
   */

  let currency = gameServer.database.getThingPrototype(this.getCurrencyId());

  if(currency === null) {
    return null;
  }

  // Plural depends on the number of coins paid, not the unit price
  if(this.calculateCost() > 1) {
    return currency.getProperty("plural");
  }

  return currency.getProperty("name");

}

TradeRequest.prototype.calculateCost = function() {

  /*
   * TradeRequest.calculateCost
   * Calculates the total cost of the trade request
   */

  return this.getPrice() * this.getAmount();

}

TradeRequest.parseTradeRequest = function(command) {

  /*
   * TradeRequest.parseTradeRequest
   * Parses "<buy|sell> [<amount>|all] <item>" into a request, or null when it is not a trade
   */

  const MAX_TRADE_AMOUNT = 100;

  let parts = command.split(" ").filter(x => x.trim() !== "");

  // Every trade needs an action word and at least a one-word item
  if(parts.length < 2) {
    return null;
  }

  let action = parts[0];

  // Only buying and selling are trades
  if(action !== "buy" && action !== "sell") {
    return null;
  }

  let quantity = parts[1];

  // "sell all <item>": a null amount is filled in later from the player's stock
  if(action === "sell" && quantity === "all") {
    return TradeRequest.create(action, null, parts.slice(2));
  }

  let count = Number(quantity);

  // "<action> <amount> <item>": a positive integer leads an explicit count
  if(Number.isInteger(count)) {

    if(count <= 0) {
      return null;
    }

    return TradeRequest.create(action, Math.min(count, MAX_TRADE_AMOUNT), parts.slice(2));

  }

  // "<action> <item>": no quantity, everything after the action names the item
  return TradeRequest.create(action, 1, parts.slice(1));

}

TradeRequest.create = function(action, amount, words) {

  /*
   * TradeRequest.create
   * Builds a request from the leftover item words, or null when none remain
   */

  if(words.length === 0) {
    return null;
  }

  return new TradeRequest(action, amount, words.join(" "));

}

export { TradeRequest };
