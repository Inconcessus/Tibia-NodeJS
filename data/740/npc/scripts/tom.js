import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const RAT = 2813;
const RABBIT = 2992;
const WOLF = 2826;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Tom's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccessSell = function(player, item) {

  if(player.storage.getStorage(PLAYER_STORAGE.ROOKGAARD_DOUBLET_REWARD) === null && (item.getId() === RAT || item.getId() === RABBIT)) {
    return "Deal. By the way: If you'd like to hunt something bigger, check the cellar of the stables to the north. Some adventurer used to store his loot under a loose board beneath a barrel. He might have forgotten something when he left the isle.";
  }

  return "Ok. Corpse for me, gold for you.";

}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "Sorry, you do not have a fresh one.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe another time.";
}

NPCScript.prototype.tradeDeclineSell = NPCScript.prototype.tradeDecline;

NPCScript.prototype.tradeOffer = function(player, item) {

  let amount = item.getAmount();
  let itemId = item.getId();

  switch(item.getId()) {
    case RAT:
      return amount === 1 ? "I'll give you 2 gold for a dead rat. Do you accept?" : `I'll give you ${2 * amount} gold for ${amount} dead rats. Do you accept?`;
    case RABBIT:
      return amount === 1 ? "I'll give you 2 gold for a dead rabbit. Do you accept?" : `I'll give you ${2 * amount} gold for ${amount} dead rabbits. Do you accept?`;
    case WOLF:
      return amount === 1 ? "Do you want to sell a dead wolf for 5 gold?" : `Do you want to sell ${amount} dead wolves for ${5 * amount} gold?`;
  }

  return Trader.prototype.tradeOffer.call(this, player, item);
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`I'm Tom the Tanner. How can I help you ${player.getName()}?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(player.getSex().isFemale() ? "Good hunting, child." : "Good hunting, son.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.sayAll([
        "I'm the local tanner. I buy fresh animal corpses, tan them, and convert them into fine leather clothes ...",
        "I'm only selling to major customers. But I'm buying fresh corpses of rats, rabbits and wolves from you."
      ]);
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Tom the tanner.");
      continue;
    }
    if(this.matches(input, "tanner")) {
      this.say("That's my job. I buy fresh animal corpses, tan them, and convert them into fine leather clothes.");
      continue;
    }
    if(this.matches(input, "human")) {
      this.say("Are you crazy?!");
      return null;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Much to do, these days.");
      continue;
    }
    if(this.matches(input, "corpse") || this.matches(input, "animal") || this.matches(input, "monster") || this.matches(input, "wares")) {
      this.say("I'm buying fresh corpses of rats, rabbits and wolves. What do you want to sell?");
      continue;
    }
    if(this.matches(input, "major") || this.matches(input, "customer")) {
      this.say("Yes. Obi, Norma and good old Al. Go ask them for leather clothes.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Sorry, I haven't been outside for a while, so I don't know.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Help? I will give you a few gold coins if you have some dead animals for me.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("Troll leather stinks. Can't use it.");
      continue;
    }
    if(this.matches(input, "orc")) {
      this.say("I don't buy Orcs. Their skin is too scratchy.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("Sorry. I'm only selling to major customers. But I'm buying fresh corpses of rats, rabbits and wolves from you.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait, ${player.getName()}. I'll call you in a minute.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Doh?");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Doh?");
}

export { NPCScript };
