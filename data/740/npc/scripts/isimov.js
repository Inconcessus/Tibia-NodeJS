import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Isimov's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.healWounds = function(player) {
  return "Let me see what I can do, kid.";
}

NPCScript.prototype.healHealthy = function(player) {
  return "Stop the whining, kid, that are only some scratches. Dwarfenheart knows no pain.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hiho ${player.getName()} and greetings my child!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Take care, ${player.getName()}!`);
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "heal")) {
      this.healPlayer(player);
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the master of the hall of the ancients.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Isimov Dustbearer, Son of Fire and Earth, from the Molten Rock.");
      continue;
    }
    if(this.matches(input, "hall", "ancients")) {
      this.say("The burial chamber of our ancestors. All of the firstborn of our race are there .. all but Durin.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("A world of dangers, a world of wonders.");
      continue;
    }
    if(this.matches(input, "kazordoon")) {
      this.say("The last haven for dwarfenkind. Our last hope for our survival.");
      continue;
    }
    if(this.matches(input, "big", "old")) {
      this.say("This mountain is as old as the world. The first dwarfs were born here.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("Bah, squirrels, hedgehogs, rabbits, elves ... who cares.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("A young and greedy race, though more noble. They remind me of orcs sometimes.");
      continue;
    }
    if(this.matches(input, "orcs")) {
      this.say("The greenskins are after all of us. Beware! Beware!");
      continue;
    }
    if(this.matches(input, "minotaurs")) {
      this.say("They leave us alone, we leave them alone, that's the way of our people.");
      continue;
    }
    if(this.matches(input, "pyromancer")) {
      this.say("They whorship the elemental forces of fire.");
      continue;
    }
    if(this.matches(input, "geomancer")) {
      this.say("They whorship the elemental forces of earth.");
      continue;
    }
    if(this.matches(input, "technomancer")) {
      this.say("Strange, are they still around? Well, give them one or two hundred years and they are gone again, jawoll.");
      continue;
    }
    if(this.matches(input, "god") || this.matches(input, "keeper") || this.matches(input, "shepherd")) {
      this.say("The gods abandoned us, we abandoned the gods. That's it, no big deal I tell ya, jawoll.");
      continue;
    }
    if(this.matches(input, "fire")) {
      this.say("It's warm, it's useful, we use it. We decide when or how, jawoll.");
      continue;
    }
    if(this.matches(input, "earth")) {
      this.say("Gives us food and shelter, quite useful isn't it?");
      continue;
    }
    if(this.matches(input, "durin")) {
      this.say("Ah yes, the first born. He became a higher entity to protect us. His mortal remains were buried at a remote spot where only pilgrims disturb their peace now and then.");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("Life is easy to understand, you have birth, you have death. Simple stuff, even elves could grasp the concept.");
      continue;
    }
    if(this.matches(input, "plant")) {
      this.say("Don't know much about this stuff. Find them in a soup sometimes.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("You can become citizen of Kazordoon by the power of our ancestors.");
      continue;
    }
    if(this.matches(input, "kroox")) {
      this.say("What a hasty fellow. Can't be healthy to live in such a hurry, jawoll.");
      continue;
    }
    if(this.matches(input, "jimbin")) {
      this.say("Isn't that the kid that took over the Jolly Axeman tavern? Far too young for such a job, but did anyone ask me? No!");
      continue;
    }
    if(this.matches(input, "maryza")) {
      this.say("How could she marry this Jimbin? I mean, they are kids! Know nothing about life and stuff. Couldn't they wait at least hundred years or so?");
      continue;
    }
    if(this.matches(input, "bezil") || this.matches(input, "nezil")) {
      this.say("Bezil and Nezil are typical profiteers. Fine new breed of dwarfs we raised, pah.");
      continue;
    }
    if(this.matches(input, "uzgod")) {
      this.say("Has hardly a beard and already forgotten the traditions of his ancestors. Modern techniques ... almost like one of these technomancers.");
      continue;
    }
    if(this.matches(input, "etzel")) {
      this.say("Etzel, good old Etzel. I was his tutor long ago. Now he's running a guild ... they grow so fast ... so fast, jawoll.");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("Never heared that word. What's a gregor?");
      continue;
    }
    if(this.matches(input, "duria")) {
      this.say("Could become a great warrior one day. Still needs to learn so much.");
      continue;
    }
    if(this.matches(input, "emperor") || this.matches(input, "kruzak")) {
      this.say("The emperor resides far above us in the upper caves. Sometimes I wonder if it's good that the emperor is that much away from the temples.");
      continue;
    }
    if(this.matches(input, "motos") || this.matches(input, "general")) {
      this.say("Must admit there were worse generals in the years before, jawoll.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("<sigh> A bunch of kids playing war. May the elements help us.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I have seen many of his type coming and going. He will fall and anotherone will take his place.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Ahhh! Whan I was a little dwarf I was on a quest to find it. I was almost literally digging up the ghostlands for it and now only one thing is sure: It must be elsewere, jawoll.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("News? I heard there's a new human settlement in the south, called Thai...something.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Only another nuisance.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Can't you kids do anything on your own?");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "task") || this.matches(input, "what", "do")) {
      this.say("You are too young for quests, jawoll.");
      continue;
    }
    if(this.matches(input, "gold") || this.matches(input, "money")) {
      this.say("Greed for gold could blind your sight for the important.");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("Go and buy some.");
      continue;
    }
    if(this.matches(input, "fight")) {
      this.say("The life ot a dwarf is an eternal struggle. It hardens us and makes us the fine race we are, jawoll.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I think it's the fourth age of the yellow flame, isn't it?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please be patient, ${player.getName()}. I'll be with you in moment.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("No patience, no manners.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("No patience, no manners.");
}

export { NPCScript };
