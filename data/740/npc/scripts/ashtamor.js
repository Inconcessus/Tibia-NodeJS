import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import CONST from "#const/constants.json" with { "type": "json" };

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Ashtamor's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "May it be of good use to you. ";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, that's not even enough for a shard of my quality wares.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Do you really want to leave the choice of your future vessel to chance?";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome, ${player.getName()}, wanderer between the worlds.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("See you again ... sooner or later, more or less alive.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "help")) {
      this.say("What help might I offer you except guidance? Would you like me to help you transcend the border to the afterlife?");
      return this.afterlifeState;
    }
    if(this.matches(input, "job")) {
      this.say("I consider myself as a guide, a guardian over the souls who transcend the border to another world.");
      continue;
    }
    if(this.matches(input, "crematory")) {
      this.say("Such an ugly word for this wonderful place. It is a door, a portal to a better world than this one is.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("What is a name worth in your eyes? And more important: Does the choice of your name decide your further fate? Perhaps we will never know.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} now, but the true question is: How much time is left?`);
      continue;
    }
    if(this.matches(input, "fire")) {
      this.say("The purging force of the fire ... after having been purified, the freed souls will depart with the smoke.");
      continue;
    }
    if(this.matches(input, "soul")) {
      this.say("The essence of life. Source of your very self. While the body is in space and time, the soul exists in time only.");
      continue;
    }
    if(this.matches(input, "body")) {
      this.say("Is the mind an emination of body, or the body an invention by the mind?");
      continue;
    }
    if(this.matches(input, "death")) {
      this.say("What else does it mean than the loss of your weak physical shell? And isn't the true power in the universe rather mental than physical?");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("You come to this world naked, and leave it this way, so there's no need to hold back your money, especially not in a place like Venore.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Kings, queens ... I've seen them come and go. Everything fades, even the glory and wealth of the richest.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Oh yes, monsters can grant you a passage to the afterlife also, but it's not a comfortable trip. <chuckles>");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say(`'Thank you' ... Words I rarely here these days. Tell me when I might be of service again, ${player.getName()}.`);
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "offer")) {
      this.say("I am offering vases and amphoras, the perfect vessel for dusty remains of whatever sort.");
      continue;
    }

  }

}

NPCScript.prototype.afterlifeState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Come to me when you have changed your mind, wanderer.");
    return this.baseState;
  }

  this.say("Are you sure? You might not be able to come back, consider that.");

  if(!this.isConfirmation(yield)) {
    this.say("Come to me when you have changed your mind, wanderer.");
    return this.baseState;
  }

  this.say("Hmm... seems you are not ready yet to let go.");
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.HITBYFIRE);
  gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`The time comes for everyone, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
