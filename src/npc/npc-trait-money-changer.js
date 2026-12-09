import { CURRENCIES } from "#systems/exchange-system.js";
import { CURRENCY } from "#data/items/identifiers.js";

const MoneyChanger = function() {

  /*
   * MoneyChanger
   * Provides shared NPC coin conversion behaviour
   */

}

MoneyChanger.prototype.moneyChangeState = function(input) {

  /*
   * MoneyChanger.moneyChangeState
   * Routes a spoken coin-change request to its conversion, or null when none matches
   */

  // Gold
  if(this.matches(input, "change", "gold") || this.matches(input, "exchange", "gold")) {
    return this.changeGoldState;
  }

  // Platinum
  if(this.matches(input, "change", "platinum") || this.matches(input, "exchange", "platinum")) {
    return this.changePlatinumState;
  }

  // Crystal
  if(this.matches(input, "change", "crystal") || this.matches(input, "exchange", "crystal")) {
    return this.changeCrystalState;
  }

  return null;

}

MoneyChanger.prototype.changeGoldState = function*(context) {

  /*
   * MoneyChanger.changeGoldState
   * Gold up to platinum
   */

  return yield* this.runConversion(context, CURRENCY.GOLD, CURRENCY.PLATINUM);

}

MoneyChanger.prototype.changeCrystalState = function*(context) {

  /*
   * MoneyChanger.changeCrystalState
   * Crystal down to platinum
   */

  return yield* this.runConversion(context, CURRENCY.CRYSTAL, CURRENCY.PLATINUM);

}

MoneyChanger.prototype.platinumToGoldState = function*(context) {

  /*
   * MoneyChanger.platinumToGoldState
   * Platinum down to gold
   */

  return yield* this.runConversion(context, CURRENCY.PLATINUM, CURRENCY.GOLD);

}

MoneyChanger.prototype.platinumToCrystalState = function*(context) {

  /*
   * MoneyChanger.platinumToCrystalState
   * Platinum up to crystal
   */

  return yield* this.runConversion(context, CURRENCY.PLATINUM, CURRENCY.CRYSTAL);

}

MoneyChanger.prototype.changePlatinumState = function*({ player }) {

  /*
   * MoneyChanger.changePlatinumState
   * Platinum changes either way, so ask which before running the conversion
   */

  this.say(this.bankPlatinumQuestion(player));

  let denomination = yield;

  if(denomination === "gold") {
    return this.platinumToGoldState;
  }

  if(denomination === "crystal") {
    return this.platinumToCrystalState;
  }

  this.say(this.bankNoChoice(player));

  return this.baseState;

}

MoneyChanger.prototype.runConversion = function*({ player }, fromId, toId) {

  /*
   * MoneyChanger.runConversion
   * One coin conversion: ask the amount, confirm the deal, and move the coins
   */

  this.say(this.bankPrompt(player, fromId, toId));

  let amount = this.parsePositiveAmount(yield);

  if(amount === null) {
    this.say(this.bankNoAmount(player, fromId));
    return this.baseState;
  }

  let [ fromCount, toCount ] = this.convertCounts(amount, fromId, toId);

  this.say(this.bankConfirm(player, fromId, fromCount, toId, toCount));

  if(!this.isConfirmation(yield)) {
    this.say(this.bankNoChoice(player));
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.exchangeItems(player, fromId, fromCount, toId, toCount)) {
    this.say(this.bankShortfall(player, fromId));
    return this.baseState;
  }

  this.say(this.bankSuccess(player));

  return this.baseState;

}

MoneyChanger.prototype.bankPrompt = function(player, fromId, toId) {

  /*
   * MoneyChanger.bankPrompt
   * Asks for the amount, always named in the higher denomination
   */

  if(CURRENCIES.get(fromId) < CURRENCIES.get(toId)) {
    return `How many ${this.coinName(toId)} coins do you want to get?`;
  }

  return `How many ${this.coinName(fromId)} coins do you want to change to ${this.coinName(toId)}?`;

}

MoneyChanger.prototype.bankConfirm = function(player, fromId, fromCount, toId, toCount) {

  /*
   * MoneyChanger.bankConfirm
   * Returns the confirmation question for a coin conversion
   */

  return `So I should change ${fromCount} of your ${this.coinName(fromId)} coins to ${toCount} ${this.coinName(toId)} coins for you?`;

}

MoneyChanger.prototype.bankNoAmount = function(player, fromId) {

  /*
   * MoneyChanger.bankNoAmount
   * Returns the response used when no amount is given
   */

  if(fromId === CURRENCY.GOLD) {
    return "Hmm, can I help you with something else?";
  }

  return "Well, can I help you with something else?";

}

MoneyChanger.prototype.bankShortfall = function(player, fromId) {

  /*
   * MoneyChanger.bankShortfall
   * Returns the response used when the player lacks the coins to convert
   */

  if(fromId === CURRENCY.GOLD) {
    return "Sorry, you don't have enough gold coins.";
  }

  return `Sorry, you don't have so many ${this.coinName(fromId)} coins.`;

}

MoneyChanger.prototype.bankNoChoice = function(player) {

  /*
   * MoneyChanger.bankNoChoice
   * Returns the response used when no conversion is chosen
   */

  return "Well, can I help you with something else?";

}

MoneyChanger.prototype.bankSuccess = function(player) {

  /*
   * MoneyChanger.bankSuccess
   * Returns the response used after a successful conversion
   */

  return "Here you are.";

}

MoneyChanger.prototype.bankPlatinumQuestion = function(player) {

  /*
   * MoneyChanger.bankPlatinumQuestion
   * Returns the question used to choose a platinum conversion
   */

  return "Do you want to change your platinum coins to gold or crystal?";

}

MoneyChanger.prototype.coinName = function(id) {

  /*
   * MoneyChanger.coinName
   * Returns the spoken name of a coin
   */

  if(id === CURRENCY.PLATINUM) {
    return "platinum";
  }

  if(id === CURRENCY.CRYSTAL) {
    return "crystal";
  }

  return "gold";

}

MoneyChanger.prototype.convertCounts = function(amount, fromId, toId) {

  /*
   * MoneyChanger.convertCounts
   * Calculates the coin counts on both sides of a conversion
   */

  let fromWorth = CURRENCIES.get(fromId);
  let toWorth = CURRENCIES.get(toId);

  if(fromWorth > toWorth) {
    return [ amount, amount * (fromWorth / toWorth) ];
  }

  return [ amount * (toWorth / fromWorth), amount ];

}

export { MoneyChanger };
