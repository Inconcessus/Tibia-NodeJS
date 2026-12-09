import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Phillip's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  if(player.getLevel() < 4) {
    this.say(`Hello, pupil ${player.getName()}. I hope I can help you on your quest for knowledge.`);
  } else if(player.getLevel() < 15) {
    this.say(`Hello, seeker of knowledge ${player.getName()}. How may I assist you?`);
  } else if(player.getLevel() < 25) {
    this.say(`Hello, mighty adventurer ${player.getName()}. Can I teach you something you don't know?`);
  } else {
    this.say(`Hello, famous ${player.getName()}. It should be you teaching me!`);
  }
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Go and be careful. Remember what you have learned!");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "help")) {
      this.say("I will provide you with all knowledge I have.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Phillip.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am honored to be teacher in this school.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Monsters come in different shape and power. It's said there is a zoo in the dwarfs' town.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say(player.getSex().isFemale()
        ? "The sewers of Carlin are a disgusting place. Better never crawl around in these stinking tunnels."
        : "An interesting place you should consider to visit.");
      continue;
    }
    if(this.matches(input, "gods")) {
      this.say("To learn about gods, visit the temples and talk to the priests.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("This weapon is said to be very powerful and unique. It was hidden in ancient times and now is thought to be lost.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He is a follower of evil. His powers were boosted by a sinister force and he is beyond human restrictions now.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I am fine, thank you very much.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("My business is knowlegde and it is for free.");
      continue;
    }
    if(this.matches(input, "teacher")) {
      this.say("I run this school, there are other travelling teachers who we call Loremasters.");
      continue;
    }
    if(this.matches(input, "loremaster")) {
      this.say("If you are lucky you'll meet one in your journeys.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Dungeons are places of danger and puzzles. In some of them a bright mind will serve you more then a blade.");
      continue;
    }
    if(this.matches(input, "thank", "you")) {
      this.say("You don't have to thank me, it's only my duty.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("To learn about gods, visit the temples and talk to the priests.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "queen")) {
      this.say("The southern king is called Tibianus. He and our queen Eloise are in a constant struggle.");
      continue;
    }
    if(this.matches(input, "rumour") || this.matches(input, "gossip") || this.matches(input, "news")) {
      this.say("I don't like rumours.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("To learn about weapons read appropriate books or talk to the smiths.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("To learn about magic talk to the guild leaders.");
      continue;
    }
    if(this.matches(input, "rebellion")) {
      this.say("Rebellion? What for? We are contend with our situation.");
      continue;
    }
    if(this.matches(input, "in", "tod", "we", "trust")) {
      this.say("Tod will come and save us all. He will bring freedom and beer to the men of Carlin.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("This servant of evil is protected by the dark gods and can't be harmed.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Patience, ${player.getName()}. Listen to my words and learn.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Did the bell ring?");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Did the bell ring?");
}

export { NPCScript };
