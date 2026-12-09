import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Rowenna's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Thank you. Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe you will buy it another time.";
}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have so much.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome to the finest weaponshop in the land, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye. Come back soon.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Rowenna.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am blacksmith and shopowner. If you need weapons or armor you are at the right place.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I sell and buy weapons. Some of the finest in the land, indeed.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("My offers are light and heavy weapons.");
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("I am blacksmith and shopowner. If you need weapons or armor you are at the right place.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Right now it's ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Are we talking about the fured or scaly ones or just about males? Ha, ha, ha!.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("In our fair city is no place for dungeons. I heared rumours that the crypts in the east are haunted.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("Our city has a sewersystem, of course! But we leave it to the males to take care of it.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("You are welcome.");
      continue;
    }
    if(this.matches(input, "ghostlands")) {
      this.say("Only the mad would travel there ... the few sane people who went there returned mad. I am not comfortable with enemys from beyond the grave, you know?");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("What do you need? I sell only weapons. For armor, ask Cornelia.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("I have light and heavy weapons. What are you looking for?");
      continue;
    }
    if(this.matches(input, "light")) {
      this.say("I have clubs, daggers, spears, swords, maces, rapiers, morning stars, and sabres. What's your choice?");
      continue;
    }
    if(this.matches(input, "heavy")) {
      this.say("I have the best two handed swords in Tibia. I also sell battle hammers, battle axes, and the famous carlin swords. What's your choice?");
      continue;
    }
    if(this.matches(input, "armor") || this.matches(input, "shield") || this.matches(input, "helmet") || this.matches(input, "trousers") || this.matches(input, "legs")) {
      this.say("I sell only weapons. For armor, ask Cornelia in the other shop.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  if(player.getSex().isFemale()) {
    this.say(`One moment please, ${player.getName()}.`);
  } else {
    this.say("Learn patience, male!");
  }
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
