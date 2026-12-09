import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { MoneyChanger } from "#npc/npc-trait-money-changer.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Tezila's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

// Composed behaviour: bank coin-changing
Object.assign(NPCScript.prototype, MoneyChanger.prototype);

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have that many.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hiho, ${player.getName()}. Come in and look. But don't touch the exhibits, jawoll!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    let conversion = this.moneyChangeState(input);

    if(conversion !== null) {
      return conversion;
    }
    if(this.matches(input, "change") || this.matches(input, "exchange")) {
      this.say("Do you want to exchange gold, platinum or crystal coins?");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Tezila Gemcutter, daughter of Fire, from the Savage Axes.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a jeweller. Maybe you want to have a look at my wonderful offers. I also exchange money.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("We exchange gold, platinum and crystal coins.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can sell you glittering gems, precious pearls or some ... uhm ... jolly jewels.");
      continue;
    }
    if(this.matches(input, "gem")) {
      this.say("You can buy and sell small diamonds, sapphires, rubies, emeralds, and amethysts.");
      continue;
    }
    if(this.matches(input, "pearl")) {
      this.say("I have white and black pearls you can buy, but you can also sell me some.");
      continue;
    }
    if(this.matches(input, "jewel")) {
      this.say("You can purchase our fine dwarfish wares like wedding rings, golden amulets, and ruby necklaces.");
      continue;
    }
    if(this.matches(input, "talon")) {
      this.say("I am suspicious of these magic gems. Better you ask some mages about this.");
      continue;
    }
    if(this.matches(input, "bank")) {
      this.say("We can change money for you.");
      continue;
    }
    if(this.matches(input, "sell") || this.matches(input, "buy") || this.matches(input, "money")) {
      this.say("We exchange gold, platinum and crystal coins.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry ${player.getName()}, I am busy with a customer. Please have some patience.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
