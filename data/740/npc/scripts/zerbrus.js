import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Zerbrus's lightweight conversation script.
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
  this.say("Greetings young traveller.");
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
      this.say("Zerbrus at your service.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the bridgeguard. I defend Rookgaard against the beasts of the wilderness and the dungeons!");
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
      this.say("Ask the shopowners for their wares.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("My duty is eternal. Time is of no importance.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I have to stay here, sorry, but I can heal you if you are wounded.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("I will slay all monsters who dare to attack this little town.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Dungeons are dangerous, be prepared.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("In the sewers are crowded with rats. They make fine targets for young heroes.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I am a follower of Banor.");
      continue;
    }
    if(this.matches(input, "dallheim")) {
      this.say("He does a fine job.");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("The heavenly warrior! Read books to learn about him.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("HAIL TO THE KING!");
      continue;
    }
    if(this.matches(input, "seymour")) {
      this.say("His job to teach the young heroes is important for our all survival.");
      continue;
    }
    if(this.matches(input, "willie")) {
      this.say("He can swear and curse as good as the rowdyest seaman I met.");
      continue;
    }
    if(this.matches(input, "amber")) {
      this.say("Shes verry attractive. To bad my duty leaves me no time to date her.");
      continue;
    }
    if(this.matches(input, "hyacinth")) {
      this.say("One of theese reclusive druids.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("My weapon is property of the royal army. Find your own one.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("You will learn about magic soon enough.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("In the world of tibia many challenges await the brave adventurers.");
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
