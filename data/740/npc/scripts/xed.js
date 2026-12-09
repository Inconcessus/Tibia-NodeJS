import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Xed's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings, ${player.getName()}. Welcome to the distance fighting booth of the Ironhouse.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Goodbye, and may the gods be with you.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("People call me Xed, but my full name is Xedem.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the humble supplier for distance fighting weapons of the Ironhouse, owned by Abran Ironeye.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I am selling bows, crossbows, and ammunition. Do you need anything?");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I sell items of the distance type.");
      continue;
    }
    if(this.matches(input, "fletcher")) {
      this.say("I am the humble supplier for distance fighting weapons of the Ironhouse, owned by Abran Ironeye.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I don't know, maybe what you really need is a watch.");
      continue;
    }
    if(this.matches(input, "hurt")) {
      this.say("Go to a priest. I am sure they will fix you up.");
      continue;
    }
    if(this.matches(input, "abran", "ironeye")) {
      this.say("He is the owner of this market, although - just between you and me - I'm not so sure he's honest.");
      continue;
    }
    if(this.matches(input, "honest")) {
      this.say("Well, I overheard the boss discussing some shady deals with a man in a black cloak.");
      continue;
    }
    if(this.matches(input, "shady", "deals")) {
      this.say("Something about a sword only great warlords can use and a rare distance fighting item.");
      continue;
    }
    if(this.matches(input, "rare", "distance")) {
      this.say("Yes, but I believe this is nothing but lies seeing that there are only a few distance fighting weapons.");
      continue;
    }
    if(this.matches(input, "amazons")) {
      this.say("They are a band or tribe of strange women that have nothing in common with civilized men like me.");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("You must be talking of the great general Benjamin. He saved the kingdom from ferumbras you know.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("We supply the archers of the army with distance fighting weapons.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I heard rumours somewhere that his father was called Hugo.");
      continue;
    }
    if(this.matches(input, "xed")) {
      this.say("Yeah, nice name, eh?");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I think that was the sword they were talking about. Said something about a man in Edron that could get it for him.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Some people say Ferumbras isn't really dead. Crazy kids!");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Yeah, these awful beasts. They live in the swamps near the city and in dark dungeons.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Oh, they are all over. You never see more of them than in Kaz, though.");
      continue;
    }
    if(this.matches(input, "kaz")) {
      this.say("Oh, that's short for Kazordoon.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "goods")) {
      this.say("I am selling bows, crossbows, and ammunition. Do you need anything?");
      continue;
    }
    if(this.matches(input, "ammo") || this.matches(input, "ammunition")) {
      this.say("Do you need arrows for a bow, or bolts for a crossbow?");
      continue;
    }
    if(this.matches(input, "sell", "bow")) {
      this.say("I don't buy used bows.");
      continue;
    }
    if(this.matches(input, "sell", "crossbow")) {
      this.say("I don't buy used crossbows.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
