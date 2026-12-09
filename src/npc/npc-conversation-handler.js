import CONFIG from "#config" with { "type": "json" };
import { GenericLock } from "../core/generic-lock.js";
import { BEHAVIOUR } from "./npc-behaviour.js";
import { TradeRequest } from "./npc-trade-request.js";

const ConversationHandler = function(npc, settings, Script) {

  /*
   * Class ConversationHandler
   * Connects player speech to an NPC script and manages its conversation state.
   */

  this.npc = npc;
  this.script = new Script(npc);

  // Internal state
  this.context = null;
  this.generator = null;

  // NPC definitions express conversation timeouts in seconds; GenericLock operates in frames.
  this.idleTime = Math.round(1E3 * settings.idleTime / CONFIG.SERVER.MS_TICK_INTERVAL);
  this.hearingRange = settings.hearingRange;
  this.greetings = settings.greetings ?? [];
  this.farewells = settings.farewells ?? [];

  this.idleEvent = new GenericLock();
  this.idleEvent.on("unlock", this.handleIdle.bind(this));

}

ConversationHandler.prototype.getFocus = function() {

  /*
   * ConversationHandler.getFocus
   * Returns the player the NPC is engaged with, or null when idle
   */

  if(this.context === null) {
    return null;
  }

  return this.context.player;

}

ConversationHandler.prototype.closeState = function() {

  /*
   * ConversationHandler.closeState
   * Closes and clears the currently active conversation generator.
   */

  // Close the generator
  if(this.generator !== null) {
    this.generator.return();
  }

  this.generator = null;

}

ConversationHandler.prototype.reset = function() {

  /*
   * ConversationHandler.reset
   * Clears the conversation and returns the NPC to its wandering behaviour.
   */

  // Close the generator state
  this.closeState();

  this.context = null;

  // Drop any deferred answer parts so they never spill into the next conversation
  this.script.clearPendingParts();

  // If idle event is running cancel it
  this.idleEvent.cancel();

  // Reset to wandering (available for talking)
  this.npc.behaviourHandler.setBehaviour(BEHAVIOUR.WANDER);

}

ConversationHandler.prototype.transition = function(state) {

  /*
   * ConversationHandler.transition
   * Closes the current state and starts the supplied generator state.
   */

  // Anything that is not a next state (e.g. null or a generator that ran off the end) exits
  if(typeof state !== "function") {
    return this.reset();
  }

  // Close current and create new generator
  this.closeState();
  this.generator = state.call(this.script, this.context);

  // Advance the generator for the next yield
  return this.advance(null);

}

ConversationHandler.prototype.advance = function(input) {

  /*
   * ConversationHandler.advance
   * Advances the active generator and follows its returned state transition.
   */

  let result;

  // A script error must not wedge the conversation: end it before propagating
  try {
    result = this.generator.next(input);
  } catch(error) {
    this.reset();
    throw error;
  }

  if(result.done) {
    this.transition(result.value);
  }

}

ConversationHandler.prototype.cleanup = function() {

  /*
   * ConversationHandler.cleanup
   * Cleans up the conversation when the NPC is removed from the world without restoring the wandering behaviour
   */

  this.closeState();

  this.context = null;

  this.script.clearPendingParts();

  this.idleEvent.cancel();

}

ConversationHandler.prototype.holdIdle = function(seconds) {

  /*
   * ConversationHandler.holdIdle
   * Extends the idle countdown by a number of seconds on top of the normal idle
   */

  this.idleEvent.lock(this.idleTime + Math.round(1E3 * seconds / CONFIG.SERVER.MS_TICK_INTERVAL));

}

ConversationHandler.prototype.getHearingRange = function() {

  /*
   * ConversationHandler.getHearingRange
   * Returns the maximum distance at which the NPC hears player messages.
   */

  return this.hearingRange;

}

ConversationHandler.prototype.listen = function(player, message) {

  /*
   * ConversationHandler.listen
   * Normalizes and routes an incoming player message to the conversation.
   */

  // Normalize the input
  let input = message.trim().toLowerCase();

  if(!this.npc.isWithinRangeOf(player, this.getHearingRange())) {
    return;
  }

  // Saying bye
  if(player === this.getFocus() && this.isFarewell(input)) {
    return this.finish(this.script.onDefocus);
  }

  // Saying hi
  if(this.isGreeting(input)) {
    return this.handleGreeting(player, input);
  }

  // Only focused player may speak or no generator
  if(player !== this.getFocus() || this.generator === null) {
    return;
  }

  this.idleEvent.lock(this.idleTime);

  // A fresh line from the visitor interrupts whatever the NPC is still telling
  this.script.clearPendingParts();

  // Trade phrases are resolved against the catalog and never reach the conversation states
  if(this.handleTradeRequest(input)) {
    return this.transition(this.script.tradeState);
  }

  this.advance(input);

}

ConversationHandler.prototype.matchesAny = function(input, keywords) {

  /*
   * ConversationHandler.matchesAny
   * Matches configured conversation keywords using the same word-subsequence rules as NPC scripts.
   */

  return keywords.some(keyword => this.script.matches(input, keyword));

}

ConversationHandler.prototype.isGreeting = function(input) {

  /*
   * ConversationHandler.isGreeting
   * Returns whether the input contains one of the NPC's configured greeting keywords.
   */

  return this.matchesAny(input, this.greetings);

}

ConversationHandler.prototype.isFarewell = function(input) {

  /*
   * ConversationHandler.isFarewell
   * Returns whether the input contains one of the NPC's configured farewell keywords.
   */

  return this.matchesAny(input, this.farewells);

}

ConversationHandler.prototype.handleTradeRequest = function(input) {

  /*
   * ConversationHandler.handleTradeRequest
   * Resolves a spoken trade request against the NPC catalog and returns true when the confirmation state should be started
   */

  // Trading does not exist
  if(this.npc.tradeCatalog === null) {
    return false;
  }

  // An explicit "buy" / "sell", falling back to naming a ware by itself
  let request = TradeRequest.parseTradeRequest(input);

  if(request === null || !this.npc.tradeCatalog.resolve(request)) {
    request = this.tradeShorthand(input);
  }

  if(request === null) {
    return false;
  }

  // Amount set to null means total
  if(request.getAmount() === null) {

    let count = gameServer.world.exchangeSystem.countItems(this.getFocus(), request.getId());

    // Nothing to sell: leave it to the regular conversation
    if(count === 0) {
      return false;
    }

    request.setAmount(count);

  }

  // The confirmation state picks the request up from the context
  this.context.tradeRequest = request;

  return true;

}

ConversationHandler.prototype.tradeShorthand = function(input) {

  /*
   * ConversationHandler.tradeShorthand
   * When a trade item is mentioned attempt to buy / sell it depending on the catalogue
   */

  // Check buyer
  let requestBuy = TradeRequest.parseTradeRequest(`buy ${input}`);

  if(this.npc.tradeCatalog.resolve(requestBuy)) {
    return requestBuy;
  }

  // Check seller
  let requestSell = TradeRequest.parseTradeRequest(`sell ${input}`);

  if(this.npc.tradeCatalog.resolve(requestSell)) {
    return requestSell;
  }

  return null;

}

ConversationHandler.prototype.finish = function(callback) {

  /*
   * ConversationHandler.finish
   * Runs a lifecycle callback and releases the focused player.
   */

  // The conversation must end even when the script callback throws
  try {
    callback.call(this.script, this.getFocus());
  } finally {
    this.reset();
  }

}

ConversationHandler.prototype.handleIdle = function() {

  /*
   * ConversationHandler.handleIdle
   * Ends the conversation after the focused player has been idle too long.
   */

  this.finish(this.script.onIdle);

}

ConversationHandler.prototype.handleGreeting = function(player, input) {

  /*
   * ConversationHandler.handleGreeting
   * Handles greetings from the focused player or another nearby player.
   */

  let focus = this.getFocus();

  // Not focusing
  if(focus === null) {

    if(!this.npc.isAvailable()) {
      return;
    }

    this.idleEvent.lock(this.idleTime);
    this.accept(player, input);

    return;

  }

  if(focus === player) {
    this.idleEvent.lock(this.idleTime);
    this.script.onRefocus(player);
    return;
  }

  return this.script.onBusy(player, input);

}

ConversationHandler.prototype.checkFocus = function() {

  /*
   * ConversationHandler.checkFocus
   * Keeps facing the focused player and abandons an invalid conversation.
   */

  let focus = this.getFocus();

  if(focus === null) {
    return;
  }

  // Not active or not within range
  if(!gameServer.world.creatureHandler.isCreatureActive(focus)) {
    return this.finish(this.script.onAbandon);
  }

  if(!focus.isWithinRangeOf(this.npc, this.getHearingRange())) {
    return this.finish(this.script.onAbandon);
  }

  this.npc.facePosition(focus.getPosition());

}

ConversationHandler.prototype.accept = function(player, input) {

  /*
   * ConversationHandler.accept
   * Focuses a player and follows whatever onFocus decides: null turns them away, a returned
   * state is entered (a paced dismissal parks there), and anything else starts the base state
   */

  // Set state for this conversation
  this.context = { player };

  this.npc.behaviourHandler.setBehaviour(BEHAVIOUR.CONVERSATION);

  // onFocus sees the greeting word so a doorkeeper can weigh how it was addressed
  let state = this.script.onFocus(player, input);

  if(state === null) {
    return this.reset();
  }

  if(typeof state === "function") {
    return this.transition(state);
  }

  return this.transition(this.script.getBaseState());

}

export { ConversationHandler };
