import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const BOW = 2456;
const ARROW = 2544;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes the blind orc, who deals only with whoever speaks to him in his own language
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * Everything he answers, and nothing else
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "ikem", "goshak")) {
      this.say("Ikem pashak porak, bata, dora. Ba goshak maruk?");
      continue;
    }
    if(this.matches(input, "goshak", "porak")) {
      this.say("Ikem pashak charcha, burka, burka bata, hakhak. Ba goshak maruk?");
      continue;
    }
    if(this.matches(input, "goshak", "bata")) {
      this.say("Ikem pashak aka bora, tulak bora, grofa. Ba goshak maruk?");
      continue;
    }
    if(this.matches(input, "goshak", "dora")) {
      this.say("Ikem pashak donga. Ba goshak maruk?");
      continue;
    }

  }

}

// He takes "mok" for an answer and nothing else
NPCScript.prototype.confirmations = Object.freeze([ "mok" ]);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Maruk rambo zambo!";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Maruk nixda!";
}

NPCScript.prototype.tradeNotEnoughCapacity = function(player, item) {
  return "Maruk nixda!";
}

NPCScript.prototype.tradeNoSpace = function(player, item) {
  return "Maruk nixda!";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Buta maruk klamuk!";
}

NPCScript.prototype.tradeOffer = function(player, item) {

  if(item.getId() === ARROW) {
    return "Maruk goshak tefar pixo ul batuk?";
  }

  if(item.getId() === BOW) {
    return "Ahhhh, maruk goshak batuk?";
  }

  return "Maruk goshak ta?";
}

NPCScript.prototype.tradeState = function*(context) {

  if(context.tradeRequest.getId() === ARROW) {
    context.tradeRequest.setAmount(10);
  }

  return yield* Trader.prototype.tradeState.call(this, context);
}

NPCScript.prototype.onFocus = function(player) {
  this.say("Ikem Charach maruk.");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Futchi!");
}

NPCScript.prototype.onBusy = function(player) {
  this.say("Ikem napak aluk.");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Futchi.");
}
NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;

export { NPCScript };
