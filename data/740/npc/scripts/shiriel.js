import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VialBuyback } from "#npc/npc-trait-vial-buyback.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Shiriel's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

// Composed behaviour: empty-vial buyback
Object.assign(NPCScript.prototype, VialBuyback.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {

  if(item.getId() === 2006) {
    return "Here you are. There is a deposit of 5 gold on the vial.";
  }

  return Trader.prototype.tradeSuccess.call(this, player, item);
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ashari ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Asha Thrazi.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Shiriel Sharaziel.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell blank runes, spellbooks and fluids of life or mana.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling health and mana fluids, blank runes and spellbooks.");
      continue;
    }
    if(this.matches(input, "deposit") || this.matches(input, "vial") || this.matches(input, "flask")) {
      this.say("I will pay you 5 gold for every empty vial, ok?");
      return this.vialDepositState;
    }
    if(this.matches(input, "time")) {
      this.say("Time was mastered by my people long ago.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("Our noble race has knowledge of secrets beyond your comprehension.");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("Not worth to bother about.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("Cursed with a short livespan and not worth to be remembered.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("We should eradicate them all.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("We are the teachers to the other castes.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("Their knowledge is limited.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("They lack the patience that suits a race with our lifespan.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("I think they are lost forever.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("They were not prepared for what they encountered in their quest for knowledge. WE will be prepared.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("A humanbreed abnomination.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("I have no time for superstition.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I would love to analyse it one day.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("News are secrets and you are not worthy of my secrets.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("I could teach you some spells ... but I won't.");
      continue;
    }
    if(this.matches(input, "rune")) {
      this.say("I sell blank runes.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
