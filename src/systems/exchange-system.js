import CONST from "#const/constants.json" with { "type": "json" };

import { Container } from "../items/container.js";
import { RETVAL_TRADE } from "../npc/npc-trade-catalog.js";
import { CURRENCY } from "#data/items/identifiers.js";

const CURRENCIES = new Map([
  [ CURRENCY.GOLD, 1 ],
  [ CURRENCY.PLATINUM, 100 ],
  [ CURRENCY.CRYSTAL, 10000 ]
]);

const ExchangeSystem = function() {

  /*
   * Class ExchangeSystem
   * Moves money and items between players and NPCs
   */

}

ExchangeSystem.prototype.hasGold = function(player, value) {

  /*
   * ExchangeSystem.hasGold
   * Whether the player carries at least this gold value
   */

  if(!this.isValidCount(value)) {
    return false;
  }

  let backpack = this.getBackpack(player);

  if(backpack === null) {
    return false;
  }

  // Count and return
  return this.getCoinValue(backpack) >= value;

}

ExchangeSystem.prototype.takeGold = function(player, value) {

  /*
   * ExchangeSystem.takeGold
   * Charges a gold value, paying with any combination of coins and returning change: all or nothing
   */

  // Nothing is taken unless the player can pay in full
  if(!this.hasGold(player, value)) {
    return false;
  }

  let backpack = this.getBackpack(player);
  let remaining = value;

  // Spend the smallest denominations first, breaking a bigger coin only when nothing else is left
  for(let [ id, worth ] of CURRENCIES) {

    // Done!
    if(remaining <= 0) {
      break;
    }

    // Take just enough coins of this denomination to cover the remainder
    let toTake = Math.min(Math.ceil(remaining / worth), backpack.countItem(id));

    if(toTake > 0) {
      backpack.takeItem(id, toTake);
      remaining = remaining - worth * toTake;
    }

  }

  // A coin was broken: hand the overpayment back as change
  if(remaining < 0) {
    this.giveGold(player, Math.abs(remaining));
  }

  return true;

}

ExchangeSystem.prototype.giveGold = function(player, value) {

  /*
   * ExchangeSystem.giveGold
   * Pays a gold value to the player in the fewest coins, largest denomination first
   */

  if(!this.isValidCount(value)) {
    return false;
  }

  // Add largest first
  for(let [ id, worth ] of Array.from(CURRENCIES).reverse()) {

    let count = Math.floor(value / worth);
    value = value % worth;

    if(count > 0) {
      player.addThing(gameServer.database.createThing(id).setCount(count));
    }

  }

  return true;

}

ExchangeSystem.prototype.hasItems = function(player, id, count) {

  /*
   * ExchangeSystem.hasItems
   * Whether the player carries at least this many of the exact item
   */

  if(!this.isValidCount(count)) {
    return false;
  }

  let backpack = this.getBackpack(player);

  if(backpack === null) {
    return false;
  }

  return backpack.countItem(id) >= count;

}

ExchangeSystem.prototype.countItems = function(player, id) {

  /*
   * ExchangeSystem.countItems
   * How many of the exact item the player carries, nested containers included
   */

  let backpack = this.getBackpack(player);

  if(backpack === null) {
    return 0;
  }

  return backpack.countItem(id);

}

ExchangeSystem.prototype.takeItems = function(player, id, count) {

  /*
   * ExchangeSystem.takeItems
   * Takes an exact number of one item from the backpack, nested containers included: all or nothing
   */

  if(!this.isValidCount(count)) {
    return false;
  }

  let backpack = this.getBackpack(player);

  if(backpack === null) {
    return false;
  }

  let things = backpack.takeItem(id, count);

  if(things === null) {
    return false;
  }

  // Whatever an NPC takes is destroyed
  for(let thing of things) {
    thing.cleanup();
  }

  return true;

}

ExchangeSystem.prototype.takeCarriedItems = function(player, id, count) {

  /*
   * ExchangeSystem.takeCarriedItems
   * Takes an exact number of one item from anywhere it is carried, worn slots included: all or nothing.
   * Trade never uses it: a sale only ever takes from the backpack
   */

  if(!this.isValidCount(count)) {
    return false;
  }

  let things = player.equipment.takeCarriedItem(id, count);

  if(things === null) {
    return false;
  }

  // Whatever is taken is destroyed
  for(let thing of things) {
    thing.cleanup();
  }

  return true;

}

ExchangeSystem.prototype.countFluidContainers = function(player, id, fluidType) {

  /*
   * ExchangeSystem.countFluidContainers
   * How many fluid containers of the exact item holding a fluid type the player carries, nested containers included
   */

  let backpack = this.getBackpack(player);

  if(backpack === null) {
    return 0;
  }

  return backpack.countFluidContainers(id, fluidType);

}

ExchangeSystem.prototype.takeFluidContainers = function(player, id, fluidType, count) {

  /*
   * ExchangeSystem.takeFluidContainers
   * Takes an exact number of fluid containers holding a fluid type from the backpack, nested containers included: all or nothing
   */

  if(!this.isValidCount(count)) {
    return false;
  }

  let backpack = this.getBackpack(player);

  if(backpack === null) {
    return false;
  }

  let things = backpack.takeFluidContainers(id, fluidType, count);

  if(things === null) {
    return false;
  }

  // Whatever an NPC takes is destroyed
  for(let thing of things) {
    thing.cleanup();
  }

  return true;

}

ExchangeSystem.prototype.giveItems = function(player, id, count, options = {}) {

  /*
   * ExchangeSystem.giveItems
   * Hands the player the items
   */

  if(!this.isValidCount(count)) {
    return false;
  }

  let thing = this.createItem(id, options);

  if(thing === null) {
    return false;
  }

  // Stackable items travel as a single stack that carries its own count
  if(thing.isStackable()) {
    player.addThing(thing.setCount(count));
    return true;
  }

  player.addThing(thing);

  for(let i = 1; i < count; i++) {
    player.addThing(this.createItem(id, options));
  }

  return true;

}

ExchangeSystem.prototype.exchangeItems = function(player, fromId, fromCount, toId, toCount, options = {}) {

  /*
   * ExchangeSystem.exchangeItems
   * Trades an exact number of one item for another, taking nothing unless the reward is a real item.
   * The reward's door (actionId) and fluid or rune contents (subtype) travel in the options
   */

  if(!this.isValidCount(fromCount) || !this.isValidCount(toCount)) {
    return false;
  }

  if(gameServer.database.getThingPrototype(toId) === null) {
    return false;
  }

  if(!this.takeItems(player, fromId, fromCount)) {
    return false;
  }

  return this.giveItems(player, toId, toCount, options);

}

ExchangeSystem.prototype.completePurchase = function(player, request) {

  /*
   * ExchangeSystem.completePurchase
   * Charges the price and hands over the ware
   */

  if(gameServer.database.getThingPrototype(request.getId()) === null) {
    return RETVAL_TRADE.UNKNOWN_ITEM;
  }

  if(!this.hasCurrency(player, request.getCurrencyId(), request.calculateCost())) {
    return RETVAL_TRADE.NOT_ENOUGH_MONEY;
  }

  if(request.isPremium() && !player.isPremium()) {
    return RETVAL_TRADE.PREMIUM_REQUIRED;
  }

  if(!this.takeCurrency(player, request.getCurrencyId(), request.calculateCost())) {
    return RETVAL_TRADE.NOT_ENOUGH_MONEY;
  }

  this.giveItems(player, request.getId(), request.getAmount(), request.getItemOptions());

  return RETVAL_TRADE.SUCCESS;

}

ExchangeSystem.prototype.completeSale = function(player, request) {

  /*
   * ExchangeSystem.completeSale
   * Takes every sold item before paying the configured trade currency
   */

  let currencyId = request.getCurrencyId();

  if(gameServer.database.getThingPrototype(currencyId) === null) {
    return RETVAL_TRADE.UNKNOWN_ITEM_SELL;
  }

  // Impossible to take
  if(!this.takeItems(player, request.getId(), request.getAmount())) {
    return RETVAL_TRADE.NOT_ENOUGH_ITEMS;
  }

  this.giveCurrency(player, currencyId, request.calculateCost());

  return RETVAL_TRADE.SUCCESS_SELL;

}

ExchangeSystem.prototype.isValidCount = function(count) {

  /*
   * ExchangeSystem.isValidCount
   * Anything but a positive safe integer would corrupt an exchange
   */

  return Number.isSafeInteger(count) && count > 0;

}

ExchangeSystem.prototype.getBackpack = function(player) {

  /*
   * ExchangeSystem.getBackpack
   * The backpack every exchange reads from, or null when none is equipped
   */

  return player.equipment.peekIndex(CONST.EQUIPMENT.BACKPACK);

}

ExchangeSystem.prototype.getCoinValue = function(container) {

  /*
   * ExchangeSystem.getCoinValue
   * The total gold value of every coin in the container, walking into nested containers
   */

  let total = 0;

  for(let item of container.getItems()) {

    // Count all instances of currency recursively
    if(CURRENCIES.has(item.getId())) {
      total = total + CURRENCIES.get(item.getId()) * item.getCount();
    } else if(item instanceof Container) {
      total = total + this.getCoinValue(item);
    }

  }

  return total;

}

ExchangeSystem.prototype.createItem = function(id, options = {}) {

  /*
   * ExchangeSystem.createItem
   * One fresh item, its door (actionId) and non-stackable contents (subtype) applied
   */

  // Specified subtype (e.g., mana fluid) and actionId
  let { subtype = null, actionId = null } = options;

  let thing = gameServer.database.createThing(id);

  if(thing === null) {
    return null;
  }

  // Copy over action identifiers (e.g., keys)
  if(actionId !== null) {
    thing.setActionId(actionId);
  }

  // A configured subtype fills the ware with its contents (e.g., a fluid's liquid)
  if(subtype !== null) {
    thing.setSubtype(subtype);
  }

  return thing;

}

ExchangeSystem.prototype.hasCurrency = function(player, currencyId, amount) {

  /*
   * ExchangeSystem.hasCurrency
   * Whether the player can pay a trade price, whichever currency it is settled in
   */

  if(CURRENCIES.has(currencyId)) {
    return this.hasGold(player, amount * CURRENCIES.get(currencyId));
  }

  return this.hasItems(player, currencyId, amount);

}

ExchangeSystem.prototype.takeCurrency = function(player, currencyId, amount) {

  /*
   * ExchangeSystem.takeCurrency
   * Takes a trade price in coins (as a gold value) or in the bartered item (by count)
   */

  if(CURRENCIES.has(currencyId)) {
    return this.takeGold(player, amount * CURRENCIES.get(currencyId));
  }

  return this.takeItems(player, currencyId, amount);

}

ExchangeSystem.prototype.giveCurrency = function(player, currencyId, amount) {

  /*
   * ExchangeSystem.giveCurrency
   * Pays a trade price in coins (as a gold value) or in the bartered item (by count)
   */

  if(CURRENCIES.has(currencyId)) {
    return this.giveGold(player, amount * CURRENCIES.get(currencyId));
  }

  return this.giveItems(player, currencyId, amount);

}

export { ExchangeSystem, CURRENCIES };
