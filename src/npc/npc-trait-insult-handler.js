import CONST from "#const/constants.json" with { "type": "json" };

import { Condition } from "#combat/condition.js";

// The words a guard sets a visitor on fire for, and the two that only count as the last word said
const INSULTS = Object.freeze([ "fuck", "idiot", "asshole", "stupid", "tyrant", "shit", "lunatic" ]);
const TRAILING_INSULTS = Object.freeze([ "ass", "fag" ]);

const InsultHandler = function() {

  /*
   * InsultHandler
   * Provides shared NPC insult handling behaviour
   */

}

InsultHandler.prototype.isInsult = function(input) {

  /*
   * InsultHandler.isInsult
   * Returns true when one of the words a short-tempered NPC burns for was said
   */

  let words = this.tokenize(input);

  if(words.length === 0) {
    return false;
  }

  if(TRAILING_INSULTS.includes(words[words.length - 1])) {
    return true;
  }

  return words.some(word => INSULTS.includes(word));

}

InsultHandler.prototype.insultResponse = function(player) {

  /*
   * InsultHandler.insultResponse
   * Returns the response used when an NPC is insulted
   */

  return "Take this!";

}

InsultHandler.prototype.insultBurnOptions = function(player) {

  /*
   * InsultHandler.insultBurnOptions
   * Returns the burn options used to punish an insult
   */

  return {};

}

InsultHandler.prototype.applyInsultPunishment = function(player, ticks) {

  /*
   * InsultHandler.applyInsultPunishment
   * Applies the default guard punishment. Palace guards override this because their source sets the
   * visitor's health directly instead of starting a burning condition
   */

  this.applyCondition(player, new Condition(CONST.CONDITION.BURN, ticks, 9000));

}

InsultHandler.prototype.punishInsult = function(player) {

  /*
   * InsultHandler.punishInsult
   * Answers an insult the way every guard does: a warning and a burn
   */

  this.say(this.insultResponse(player));

  let {
    ticks = 10,
    playerEffect = CONST.EFFECT.MAGIC.EXPLOSIONAREA,
    npcEffect = CONST.EFFECT.MAGIC.YELLOW_RINGS
  } = this.insultBurnOptions(player);

  gameServer.world.sendMagicEffect(player.getPosition(), playerEffect);
  gameServer.world.sendMagicEffect(this.npc.getPosition(), npcEffect);

  this.applyInsultPunishment(player, ticks);

}

export { InsultHandler };
