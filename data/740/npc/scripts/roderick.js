import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Roderick's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Salutations ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Farewell.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am ambassador of our beloved king, Tibianus III.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Roderick of Thais, commoner.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Ask someone else.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("Though there are differences, I am sure we can live in peace and harmony with that noble race.");
      continue;
    }
    if(this.matches(input, "dwarfs") || this.matches(input, "kazordoon")) {
      this.say("The dwarfs are verry dilligent and crafty people. Our contracts with kazordoon asure the best for both of our races.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("Though there are differences to other races, I am sure we can live in peace and harmony with them.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("I heared about them working in the local mines. I am not sure if i like the concept of having such creatures within the walls of a city.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("We are watching their relations with Ab'Denriel closely.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("The tradesmen of venore show great interest in trade cotracts with the elves.");
      continue;
    }
    if(this.matches(input, "cenath") || this.matches(input, "kuridai") || this.matches(input, "deraisim")) {
      this.say("I look forward to improve our relations with them.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("Unfortunately I've had no contact with them yet.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("They hardly seem more then an elven myth.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("A threat to all free races.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("I am not familiar enough with the different faithes to discuss them properly.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("A nice myth but nothing more.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("We don't hear much at this place.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("I am impressed by the magic the elves are able to wield. Many of them can cast and even teach spells.");
      continue;
    }
    if(this.matches(input, "druid")) {
      this.say("The elven magic is somewhat similar to that of the druids.");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("Perhaps Thaian sorcerers can teach the elves their magic in exchange for knowledge of that noble race.");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("Our beloved ruler seeks friendship and peace with the elves of Ab'Dendriel.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("He is my servant and responsible for the mail. I wish he would not spent so much time with elven ladies and work harder.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait ${player.getName()}!`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
