import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Dallheim's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.healHealth = function(player) {
  return 65;
}

NPCScript.prototype.healHealthy = function(player) {
  return "You aren't looking really bad. Sorry, I can't help you.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say("<nods silently>");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Bye.");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {
    let input = yield;

    if(this.matches(input, "heal")) {
      this.healPlayer(context.player);
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("Dallheim.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the bridgeguard. I defend Rookgaard against the beasts from the wilderness and the dungeons!");
      continue;
    }
    if(this.matches(input, "advice")) {
      this.say(context.player.getLevel() < 4 ? "Be careful out there and avoid the dungeons." : "Be careful out there.");
      continue;
    }
    if(this.matches(input, "wilderness")) {
      this.say("There are wolves, bears, snakes, deers, and spiders. You can find some dungeon entrances there, too.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Fine.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I sell nothing.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("No idea.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I have to stay here, sorry, but I can heal you if you are wounded.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("I will crush all monsters who dare to attack our base.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Dungeons are dangerous, be prepared.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("In the sewers there are some rats, fine targets for young heroes.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I am a follower of Banor.");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("The great one! Read books to learn about him.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("HAIL TO THE KING!");
      continue;
    }
    if(this.matches(input, "seymour")) {
      this.say("Leave me alone with this whimp.");
      continue;
    }
    if(this.matches(input, "willie")) {
      this.say("A fine cook and farmer he is.");
      continue;
    }
    if(this.matches(input, "amber")) {
      this.say("I don't trust her.");
      continue;
    }
    if(this.matches(input, "hyacinth")) {
      this.say("Strange Fellow, hides somewhere in the mountains of the isle.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("With my spikesword I slice even a cyclops in pieces.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("Not interested in such party tricks.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("A nice place for a hero, but nothing for whelps.");
      continue;
    }

  }

}

NPCScript.prototype.onIdle = function(player) {
  this.say("Hm.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Hm.");
}

NPCScript.prototype.onBusy = function() {
  this.say("Not now.");
}

export { NPCScript };
