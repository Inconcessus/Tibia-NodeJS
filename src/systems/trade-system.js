import CONST from "#const/constants.json" with { "type": "json" };
import { Trade } from "./trade.js";

import { 
  TradeAcceptPacket,
  TradeCancelPacket,
  TradeCompletePacket
} from "../network/protocol.js";

const TradeSystem = function() {

  /*
   * Class TradeSystem
   * Contains a map of all active trades (player -> player)
   */

  // When a request from player -> player is made
  this.requestedTrades = new Map();

  // When a trade is active
  this.activeTrades = new Map();

}

TradeSystem.prototype.getRequestedTrades = function() {

  /*
   * TradeSystem.getRequestedTrades
   * Returns the map of the trades that are currently requested
   */

  return this.requestedTrades;

}

TradeSystem.prototype.cleanup = function(player) {

  /*
   * TradeSystem.cleanup
   * Removes the player from the trades that are currently requested
   */

  this.requestedTrades.delete(player);

  // Also delete target
  for(let [ key, value ] of this.getRequestedTrades()) {
    if(value === player) {
      this.requestedTrades.delete(key);
    }
  }

  // Clean up any trade in progress: cancelTrade also notifies both parties, so the one that did
  // not move (or is not logging out) sees the trade close instead of a silently dead trade window
  let trade = this.getTrade(player);

  if(trade === null) {
    return;
  }

  this.cancelTrade(trade);

}

TradeSystem.prototype.requestCancelTrade = function(player) {

  /*
   * TradeSystem.requestCancelTrade
   * Called when a player sends the cancel trade request 
   */

  let trade = this.getTrade(player);

  // Not trading
  if(trade === null) {
    return;
  }

  this.cancelTrade(trade);

}

TradeSystem.prototype.cancelTrade = function(trade) {

  /*
   * TradeSystem.cancelTrade
   * Cancels a trade and informs both players
   */

  // Inform
  for(let player of trade.getPlayers()) {
    player.write(new TradeCancelPacket());
  }

  this.cleanupTrade(trade);

}

TradeSystem.prototype.cleanupTrade = function(trade) {

  /*
   * TradeSystem.cleanupTrade
   * Cleans up the trade for both players
   */

  for(let player of trade.getPlayers()) {
    this.activeTrades.delete(player);
    player.getTradebox().drop();
  }

}

TradeSystem.prototype.requestTrade = function(source, target) {

  /*
   * TradeSystem.requestTrade
   * Requests a trade to another player
   */

  // Self
  if(source === target) {
    return source.sendCancelMessage("You cannot trade with yourself.");
  }

  // Already trading
  if(this.activeTrades.has(source)) {
    return source.sendCancelMessage("You are already trading.");
  }

  // Busy
  if(this.activeTrades.has(target)) {
    return source.sendCancelMessage("This player is busy trading.");
  }

  // The target ignores the source: drop the request but appear identical to a successful request
  if(target.ignorelist.has(source.getCharacterId())) {
    return source.sendServerMessage(`Trade requested with ${target.getName()}`, CONST.COLOR.GREEN);
  }

  // Already target --> source we can open the trade
  if(this.requestedTrades.get(target) === source) {
    return this.openTrade(source, target);
  }

  // Store the pending request
  this.requestedTrades.set(source, target);

  target.sendServerMessage(`${source.getName()} wants to trade with you`, CONST.COLOR.GREEN);
  source.sendServerMessage(`Trade requested with ${target.getName()}`, CONST.COLOR.GREEN);

}


TradeSystem.prototype.openTrade = function(source, target) {

  /*
   * TradeSystem.openTrade
   * Opens a trade request to another player and looks inside their trade box
   */

  // Remove pending request
  this.requestedTrades.delete(target);

  let trade = new Trade(source, target);

  // Go over the player pairs
  for(let [ first, second ] of trade.getPairs()) {

    first.sendCancelMessage(`Trade started with ${second.getName()}.`);
    first.containerManager.openContainer(second.getOfferbox());

    // Reference both players -> trade
    this.activeTrades.set(first, trade);

  }

}

TradeSystem.prototype.getTrade = function(player) {

  /*
   * TradeSystem.getTrade
   * Returns an active trade for { player } or null
   */

  if(!this.activeTrades.has(player)) {
    return null;
  }

  return this.activeTrades.get(player);

}

TradeSystem.prototype.hasSufficientCapacity = function(player, other) {

  /*
   * TradeSystem.hasSufficientCapacity
   * Returns true if the player has sufficient capacity for the trade
   */

  // Capacity minus the diff in tradebox weight
  return player.getCapacity() >= (other.getTradebox().getWeight() - player.getTradebox().getWeight());

}

TradeSystem.prototype.acceptTrade = function(player) {

  /*
   * TradeSystem.acceptTrade
   * Accepts the currently offered trade
   */

  let trade = this.getTrade(player);

  // Does not exist
  if(trade === null) {
    return;
  }

  if(trade.accepted.has(player)) {
    return;
  }

  let other = trade.getOtherPlayer(player);

  // Check whether the player has sufficient capacity for the trade 
  if(!this.hasSufficientCapacity(player, other)) {
    return player.sendCancelMessage("This offer exceeds your current capacity.");
  }

  trade.accept(player);

  // Trade can be completed
  if(trade.isAccepted()) {
    return this.completeTrade(trade);
  }

  player.write(new TradeAcceptPacket(CONST.CONTAINER.TRADE, true));
  other.write(new TradeAcceptPacket(CONST.CONTAINER.OFFER, true));

}

TradeSystem.prototype.flagTrade = function(player) {

  /*
   * TradeSystem.flagTrade
   * Flags the trade to become unaccepted after the trade box of the player was modified
   */

  let trade = gameServer.world.tradeSystem.getTrade(player);

  if(trade === null) {
    return;
  } 
  
  trade.resetAccepted();

  for(let player of trade.getPlayers()) {
    player.write(new TradeAcceptPacket(CONST.CONTAINER.TRADE, false));
    player.write(new TradeAcceptPacket(CONST.CONTAINER.OFFER, false));
  }

}

TradeSystem.prototype.completeTrade = function(trade) {

  /*
   * TradeSystem.completeTrade
   * Confirms and finalizes the trade and swaps items
   */

  // Final capacity check
  for(let [ player, other ] of trade.getPairs()) {
    if(!this.hasSufficientCapacity(player, other)) {
      return this.cancelTrade(trade);
    }
  }

  // Notify first
  for(let player of trade.getPlayers()) {
    player.write(new TradeCompletePacket());
  }

  for(let player of trade.getPlayers()) {
    this.activeTrades.delete(player);
  }

  // Go time
  trade.switchItems();

}

export { TradeSystem };
