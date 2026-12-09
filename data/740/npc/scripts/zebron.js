import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const MAXIMUM_BET = 99;
const WINNING_ROLL = 6;
const PAYOUT = 5;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Zebron, who gambles in the tavern of Venore
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings, high roller. So you care for a game, ${player.getName()}?`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Take a minute to count your money, ${player.getName()}. I'll be here soon.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Hey, you can't leave. Luck is smiling on you. I can feel it!");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

NPCScript.prototype.getBaseState = function() {

  /*
   * NPCScript.getBaseState
   * He asks for a game the moment somebody greets him, so the offer is where the talk begins
   */

  return this.offerState;

}

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * Waits for a gambler to ask for another game
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "gamble") || this.matches(input, "gambling") || this.matches(input, "game") || this.matches(input, "dice")) {
      this.say("So you care for a civilized game of dice?");
      return this.offerState;
    }
    if(this.matches(input, "job")) {
      this.say("Oh, I am just sitting around here and gamble now and then.");
      continue;
    }
    if(this.matches(input, "tavern")) {
      this.say("It's a fine place to be around, isn't it?");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am known as Zebron.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is exactly ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Ah, our beloved king! Bless him for the gambling licence of Venore.");
      continue;
    }
    if(this.matches(input, "licence")) {
      this.say("I don't care much for that law stuff, but as far as I know those Venore merchants got a royal gambling licence for the city.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("Aaaah, Venore, Venore, what a wonderful town. Especially for someone with love for gambling like me.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Hehe, they spent a good part of their salary here in the tavern.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I would not bet that anyone will ever find it.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is a bit too conservative for me.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("What would I need more than that what I can get right here?");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin, the beerless ... what a shame.");
      continue;
    }
    if(this.matches(input, "hugo")) {
      this.say("I had a cousin named hugo, why do you ask?");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors") || this.matches(input, "swamp") || this.matches(input, "amazon")) {
      this.say("Bah, always the same chitchat. Swampelves this and amazons that ... blah blah.");
      continue;
    }

  }

}

NPCScript.prototype.offerState = function*(context) {

  /*
   * NPCScript.offerState
   * Rolls the dice before the bet is placed, exactly as the house prefers it
   */

  switch(yield) {
    case "yes":
      break;
    case "no":
      this.say("Oh come on, don't be a child.");
      return this.baseState;
    default:
      return this.baseState;
  }

  this.say(`I will roll a dice. If it shows ${WINNING_ROLL}, you will get five times your bet. How much do you want to bet?`);

  context.roll = 1 + Math.floor(Math.random() * 6);

  return this.betState;

}

NPCScript.prototype.betState = function*(context) {

  /*
   * NPCScript.betState
   * Settles the bet: the dice was already cast when the game was offered
   */

  while(true) {

    let bet = this.parsePositiveAmount(yield);

    if(bet === null || bet > MAXIMUM_BET) {
      this.say("I am sorry, but I accept only bets between 1 and 99 gold. I don't want to ruin you after all. How much do you want to bet?");
      continue;
    }

    let exchangeSystem = gameServer.world.exchangeSystem;

    // Nobody plays on credit: the stake is on the table before the dice is read
    if(!exchangeSystem.takeGold(context.player, bet)) {
      this.say("I am sorry, but you don't have so much money. How much do you want to bet?");
      continue;
    }

    if(context.roll !== WINNING_ROLL) {
      this.say(`Ok, here we go ... ${context.roll}! You have lost. Bad luck. One more game?`);
      return this.offerState;
    }

    // A six returns the stake along with five times its worth
    exchangeSystem.giveGold(context.player, bet + PAYOUT * bet);

    this.say(`Ok, here we go ... ${WINNING_ROLL}! You have won ${PAYOUT * bet}, congratulations. One more game?`);

    return this.offerState;

  }

}

export { NPCScript };
