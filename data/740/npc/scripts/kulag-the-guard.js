import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Kulag, The Guard's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: insult handling
Object.assign(NPCScript.prototype, InsultHandler.prototype);

NPCScript.prototype.insultBurnOptions = function(player) {
  return { "ticks": 5 };
}

NPCScript.prototype.onFocus = function(player) {
  this.say("LONG LIVE THE KING!");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("LONG LIVE THE KING!");
}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * Every answer of his is a plain keyword: what is left for the script is his temper
   */

  while(true) {
    let input = yield;

    if(this.isInsult(input)) {
      this.punishInsult(player);
      continue;
    }

    if(this.matches(input, "news")) {
      this.say("I am busy. Please ask the citizens for news.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I am healthy and vigilant.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("Visit Tibia's shopkeepers to buy their fine wares.");
      continue;
    }
    if(this.matches(input, "tibianus") || this.matches(input, "king") || this.matches(input, "leader")) {
      this.say("Tibianus III is our beloved king!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("It's my duty to protect the city.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Of course we guards are members of the army.");
      continue;
    }
    if(this.matches(input, "red", "guard")) {
      this.say("We of the red guard are the special forces.");
      continue;
    }
    if(this.matches(input, "silver", "guard")) {
      this.say("Only the best of the best serve as silver guards.");
      continue;
    }
    if(this.matches(input, "guard")) {
      this.say("I am a guard and proud of it.");
      continue;
    }
    if(this.matches(input, "battlegroups")) {
      this.say("Ask higher officials about that, please.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The castle is at the west of the city.");
      continue;
    }
    if(this.matches(input, "dogs", "of", "war")) {
      this.say("Brave warriors, indeed.");
      continue;
    }
    if(this.matches(input, "knights", "of", "noodles")) {
      this.say("Every guard dreams of becoming one of them one day.");
      continue;
    }
    if(this.matches(input, "secret", "police")) {
      this.say("Ask a higher offical about that.");
      continue;
    }
    if(this.matches(input, "city")) {
      this.say("Behave while in the city or we get you! Do you want to know where to find a shop or a guild?");
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("There's a smith, a provisioner, and a tavern.");
      continue;
    }
    if(this.matches(input, "guild")) {
      this.say("In the city you will find the guildhouses of the knights, paladins, druids, and sorcerers.");
      continue;
    }
    if(this.matches(input, "scum")) {
      this.say("We will get rid of all scum.");
      continue;
    }
    if(this.matches(input, "stutch") || this.matches(input, "harsky")) {
      this.say("He is a soldier in the silver guard.");
      continue;
    }
    if(this.matches(input, "baxter")) {
      this.say("He is a role model for us.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("The royal jester.");
      continue;
    }
    if(this.matches(input, "harkath") || this.matches(input, "bloodblade") || this.matches(input, "general")) {
      this.say("The royal general. A warrior worth Banor's blessings.");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("Praise Banor! May the great warrior be with us!");
      continue;
    }
    if(this.matches(input, "sam") || this.matches(input, "smith") || this.matches(input, "weapon") || this.matches(input, "armor")) {
      this.say("Sam is our blacksmith. You'll find him north of the main crossroads. His shop is to the left.");
      continue;
    }
    if(this.matches(input, "gorn") || this.matches(input, "provision")) {
      this.say("Gorn is our provisioner. You'll find him north of the main crossroads. His shop is to the right.");
      continue;
    }
    if(this.matches(input, "frodo") || this.matches(input, "tavern")) {
      this.say("Frodo runs the local tavern. You'll find it at the main crossroads to the north-west.");
      continue;
    }
    if(this.matches(input, "benjamin") || this.matches(input, "post")) {
      this.say("Benjamin was a brave fighter. He runs the post office in the west of the city.");
      continue;
    }
    if(this.matches(input, "depot")) {
      this.say("The depot is at the post office in the west of the city.");
      continue;
    }
    if(this.matches(input, "muriel") || this.matches(input, "sorcerer")) {
      this.say("Muriel is the head of the local sorcerers' guild. You'll find it in the south-west of the city");
      continue;
    }
    if(this.matches(input, "elane") || this.matches(input, "paladin")) {
      this.say("Elane is responsible for the local paladins' guild. It's in the west of the town, directly south of the post office.");
      continue;
    }
    if(this.matches(input, "marvik") || this.matches(input, "druid")) {
      this.say("Marvik is the great druid of the local guild. You'll find him by climbing up the citywalls at the east.");
      continue;
    }
    if(this.matches(input, "gregor") || this.matches(input, "knight")) {
      this.say("The high knight of the knights' guild. It is in north-east of the town.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("I am busy right now!.");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Hrmpf!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Hrmpf!");
}

export { NPCScript };
