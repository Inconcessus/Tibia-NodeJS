const NPCScript = function(npc) {

  /*
   * Class NPCScript
   * Provides the shared conversation and lifecycle interface for NPC scripts.
   */

  this.npc = npc;

  // The next part of a long answer still waiting on its pause to be spoken
  this.pendingPart = null;

}

NPCScript.prototype.confirmations = Object.freeze([ "yes" ]);

NPCScript.prototype.isConfirmation = function(input) {

  /*
   * NPCScript.isConfirmation
   * Returns true when the visitor agreed. Most NPCs listen for "yes"; the ones who do not speak the
   * common tongue listen for their own word and override the list
   */

  return this.confirmations.includes(input);

}

NPCScript.prototype.tokenize = function(input) {

  /*
   * NPCScript.tokenize
   * Splits a message into the lowercase word tokens a keyword rule matches against
   */

  return input.split(/[^a-z0-9]+/).filter(word => word.length > 0);

}

NPCScript.prototype.matches = function(input, ...keywords) {

  /*
   * NPCScript.matches
   * True when the keywords are all said, in order (a word subsequence). The source lists a rule's
   * words with commas and expects them present in that order, not typed as one exact phrase. Both
   * sides are tokenized, so a multi-word keyword and an apostrophe ("lugri" in "lugri's") both match
   */

  let words = this.tokenize(input);
  let from = 0;

  for(let needle of this.tokenize(keywords.join(" "))) {

    let at = words.indexOf(needle, from);

    if(at === -1) {
      return false;
    }

    from = at + 1;

  }

  return true;

}

NPCScript.prototype.findSequence = function(input, sequences) {

  /*
   * NPCScript.findSequence
   * Returns the lines of the first sequence whose keyword the input matches, or null when none does
   */

  for(let [ keyword, lines ] of sequences) {
    if(this.matches(input, keyword)) {
      return lines;
    }
  }

  return null;

}

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * Default conversation that idles: keywords and trade requests are already
   * handled by the conversation handler
   */

  while(true) {
    yield;
  }

}

NPCScript.prototype.getBaseState = function() {

  /*
   * NPCScript.getBaseState
   * Returns the script's base conversation generator function.
   */

  return this.baseState;

}

NPCScript.prototype.say = function(message) {

  /*
   * NPCScript.say
   * Sends a regular speech message using the concrete NPC instance.
   */

  return this.npc.say(message);

}

NPCScript.prototype.sayAll = function(lines) {

  /*
   * NPCScript.sayAll
   * Speaks an answer over several lines, pausing between them, and leaves the conversation open afterwards
   */

  this.startTelling(lines, null);

}

NPCScript.prototype.dismiss = function(lines) {

  /*
   * NPCScript.dismiss
   * Speaks a parting answer over several lines, then closes the conversation once the last has been read.
   * Returns the waiting state, so a state ends the conversation with: return this.dismiss([ ... ])
   */

  this.startTelling(lines, this.leaveConversation.bind(this));

  return this.waitingState;

}

NPCScript.prototype.startTelling = function(lines, onEnd) {

  /*
   * NPCScript.startTelling
   * Speaks the opening line now and paces the rest; onEnd, when set, runs after the closing line
   */

  // A fresh answer supersedes anything still queued from an earlier one
  this.clearPendingParts();

  // Hold the conversation open across the whole telling so the idle timeout never cuts it short
  let telling = 0;
  for(let index = 0; index < lines.length - 1; index++) {
    telling += this.pauseFor(lines[index]);
  }
  this.npc.conversationHandler.holdIdle(telling);

  this.tellPart(lines, 0, onEnd);

}

NPCScript.prototype.tellPart = function(lines, index, onEnd) {

  /*
   * NPCScript.tellPart
   * Speaks one line of a long answer, then schedules the next after a reading pause, or the ending once it runs out
   */

  this.say(lines[index]);

  let next = index + 1;

  if(next === lines.length) {

    // The closing line still gets its reading pause before any parting action runs
    if(onEnd === null) {
      this.pendingPart = null;
      return;
    }

    this.pendingPart = gameServer.world.eventQueue.addEventSeconds(onEnd, this.pauseFor(lines[index]));
    return;

  }

  this.pendingPart = gameServer.world.eventQueue.addEventSeconds(this.tellPart.bind(this, lines, next, onEnd), this.pauseFor(lines[index]));

}

NPCScript.prototype.leaveConversation = function() {

  /*
   * NPCScript.leaveConversation
   * Ends the conversation after a dismissal, sending the NPC back to wandering without an idle line
   */

  this.npc.conversationHandler.reset();

}

NPCScript.prototype.waitingState = function*() {

  /*
   * NPCScript.waitingState
   * Parks the conversation while a dismissal finishes speaking; leaveConversation closes it
   */

  yield;

}

NPCScript.prototype.pauseFor = function(line) {

  /*
   * NPCScript.pauseFor
   * How long to linger on a line before the next one, so a longer line gets more reading time
   */

  // Roughly a second of reading per 45 characters, held between two and five seconds
  return Math.max(2, Math.min(5, line.length / 45));

}

NPCScript.prototype.clearPendingParts = function() {

  /*
   * NPCScript.clearPendingParts
   * Cancels the answer part still waiting to be spoken, so a story never bleeds
   * into the next conversation nor lingers after the listener has left
   */

  if(this.pendingPart !== null) {
    this.pendingPart.cancel();
  }

  this.pendingPart = null;

}

NPCScript.prototype.parsePositiveAmount = function(input) {

  /*
   * NPCScript.parsePositiveAmount
   * Reads the first positive integer from a money changer response
   */

  let match = input.match(/\d+/);

  if(match === null) {
    return null;
  }

  let amount = Number.parseInt(match[0], 10);

  if(!Number.isSafeInteger(amount) || amount <= 0 || amount > Math.floor(Number.MAX_SAFE_INTEGER / 100)) {
    return null;
  }

  return amount;

}

NPCScript.prototype.chargeFor = function(player, price, paid, unpaid) {

  /*
   * NPCScript.chargeFor
   * The shape of every rule that reads CountMoney>=Price, DeleteMoney: takes the money and says one
   * of two things. Returns whether it was paid, for the callers that hand something over
   */

  if(!gameServer.world.exchangeSystem.takeGold(player, price)) {
    this.say(unpaid);
    return false;
  }

  this.say(paid);

  return true;

}

NPCScript.prototype.applyCondition = function(player, condition) {

  /*
   * NPCScript.applyCondition
   * Applies a condition to a visitor on behalf of the NPC
   */

  return gameServer.world.combatHandler.applyCondition(this.npc, player, condition);

}

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Handles a player receiving the NPC's conversation focus.
   */

}

NPCScript.prototype.onRefocus = function(player) {

  /*
   * NPCScript.onRefocus
   * Handles another greeting from the currently focused player.
   */

}

NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Handles a greeting while the NPC is focused on another player.
   */

}

NPCScript.prototype.onDefocus = function(player) {

  /*
   * NPCScript.onDefocus
   * Handles the focused player explicitly ending the conversation.
   */

}

NPCScript.prototype.onIdle = function(player) {

  /*
   * NPCScript.onIdle
   * Handles the focused player's conversation timing out.
   */

}

NPCScript.prototype.onAbandon = function(player) {

  /*
   * NPCScript.onAbandon
   * Handles the focused player disappearing or moving out of range.
   */

}

export { NPCScript };
