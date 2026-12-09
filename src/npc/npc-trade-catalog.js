const RETVAL_TRADE = {
  UNKNOWN_ITEM: 0,
  SUCCESS: 1,
  NOT_ENOUGH_MONEY: 2,
  NOT_ENOUGH_ITEMS: 3,
  NOT_ENOUGH_CAPACITY: 4,
  NO_SPACE: 5,
  UNKNOWN_ITEM_SELL: 6,
  SUCCESS_SELL: 7,
  DECLINE: 8,
  PREMIUM_REQUIRED: 9,
  DECLINE_SELL: 10,
  NOT_ENOUGH_ITEMS_PLURAL: 11
};

const TradeEntry = function(data) {

  /*
   * Class TradeEntry
   * Single entry in an NPC trade catalog
   */

  this.id = data.id;
  this.price = data.price;
  this.currencyId = data.currencyId;
  this.subtype = data.subtype ?? null;
  this.contents = data.contents ?? null;
  this.actionId = data.actionId ?? null;

  // Wares an account has to be premium to buy: furniture is the whole of it in this version
  this.premium = data.premium === true;

}

const TradeCatalog = function(definition) {

  /*
   * Class TradeCatalog
   * Wraps the trade definition of an NPC, keyed by the verbs that players can use in conversation
  */

  // Maps an action verb to a map of keyword -> entry
  this.actions = new Map();

  // Go over the actions
  for(let action of Object.keys(definition)) {

    let keywords = new Map();

    for(let data of definition[action]) {

      let entry = new TradeEntry(data);

      for(let keyword of data.keywords) {
        keywords.set(keyword.toLowerCase(), entry);
      }

    }

    this.actions.set(action.toLowerCase(), keywords);

  }

}

TradeCatalog.prototype.resolve = function(request) {

  /*
   * TradeCatalog.resolve
   * Resolves a parsed trade request against the catalog and returns true when it matched an entry
   */

  if(request === null) {
    return false;
  }

  // Not a trade phrase: the first word must be one of the catalog verbs
  if(!this.actions.has(request.getAction())) {
    return false;
  }

  // Get the catalog that belongs to the action
  let catalog = this.actions.get(request.getAction());

  // Unknown items are ignored
  if(!catalog.has(request.getItem())) {
    return false;
  }

  // Complete the request with the matched entry
  request.setEntry(catalog.get(request.getItem()));

  return true;

}

export { TradeCatalog, RETVAL_TRADE };
