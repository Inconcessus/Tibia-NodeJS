import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Galuna's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Oh, please come in, ${player.getName()}. What do you need?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Galuna, paladin and fletcher.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the local fletcher. I am selling bows, crossbows, and ammunition. Do you need anything?");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I am selling bows, crossbows, and ammunition. Do you need anything?");
      continue;
    }
    if(this.matches(input, "fletcher")) {
      this.say("I am the local fletcher. I am selling bows, crossbows, and ammunition. Do you need anything?");
      continue;
    }
    if(this.matches(input, "paladin")) {
      this.say("We are feared warriors and good marksmen. Ask Elane if want to know more about the guild.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("She is the leader of all paladins.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("I supplied him with my goods in the past, now I sell them myself.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Don't bother me. Go and buy a watch.");
      continue;
    }
    if(this.matches(input, "tibia") || this.matches(input, "forest")) {
      this.say("Tibia, a green island. Here it is wunderful to walk into the forests and to hunt with a bow.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("We have visitors of all kind in Thais, only elves show up seldom.");
      continue;
    }
    if(this.matches(input, "elf") || this.matches(input, "elves")) {
      this.say("It is rumored that they live in the northeast of Tibia. They are the best in archery.");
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
  this.say(`Sorry ${player.getName()}, I am already talking to a customer. Please wait`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
