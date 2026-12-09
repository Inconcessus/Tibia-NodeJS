import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Blossom Bonecrusher's lightweight conversation script.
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

NPCScript.prototype.onFocus = function() {
  this.say("LONG LIVE THE QUEEN!");
}

NPCScript.prototype.onDefocus = function() {
  this.say("LONG LIVE THE QUEEN!");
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
      this.say("Visit Carlin's shopkeepers to buy their fine wares.");
      continue;
    }
    if(this.matches(input, "queen") || this.matches(input, "leader")) {
      this.say("Queen Eloise is our beloved sovereign!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("It's my duty to protect our fair city.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Of course, we guards are members of the army.");
      continue;
    }
    if(this.matches(input, "guard")) {
      this.say("I am a guard and proud of it.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("It's Miss Bonecrusher to you!");
      continue;
    }
    if(this.matches(input, "bonecrusher")) {
      this.say("The bonecrusher family has been serving in the army of Carlin for generations. My sister Bunny is the general of our army.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The castle is in the northwest corner of the city.");
      continue;
    }
    if(this.matches(input, "green", "ferrets")) {
      this.say("Brave warriors, indeed.");
      continue;
    }
    if(this.matches(input, "knights", "of", "noodles")) {
      this.say("WOOF! WOOF! Go away with theese puny king's puppys.");
      continue;
    }
    if(this.matches(input, "secret", "police")) {
      this.say("Ask a higher offical about that.");
      continue;
    }
    if(this.matches(input, "city")) {
      this.say("Behave well, while in the city, or we'll get you! Do you want to know where to find a shop or a guild?");
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("There's a smith, a provisioner, a tavern, a magic shop, and the royal post office, of course.");
      continue;
    }
    if(this.matches(input, "guild")) {
      this.say("In the city you will find the guildhouses of the Knights, the Paladins, the Druids, and the Sorcerers.");
      continue;
    }
    if(this.matches(input, "scum")) {
      this.say("We will get rid of all scum.");
      continue;
    }
    if(this.matches(input, "barbara") || this.matches(input, "fenbala")) {
      this.say("Fine warrioress, even if not of our family.");
      continue;
    }
    if(this.matches(input, "bunny")) {
      this.say("My sister is in charge of our mighty army.");
      continue;
    }
    if(this.matches(input, "busty") || this.matches(input, "bambi") || this.matches(input, "blossom")) {
      this.say("We are Bonecrushers. Mess with one of us, and we all will come for you!");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("Praise Banor! May the great warrior be with us!");
      continue;
    }
    if(this.matches(input, "graveyard") || this.matches(input, "crypt")) {
      this.say("Stay away from the graveyard, it's haunted!");
      continue;
    }
    if(this.matches(input, "haunted")) {
      this.say("Strange things happen in our graveyard, and sometimes there are .. noises.");
      continue;
    }
    if(this.matches(input, "noise")) {
      this.say("I never heared them myself, but people, one can trust, did.");
      continue;
    }
    if(this.matches(input, "male")) {
      this.say("Bah! Who cares about males? Let them do males' work, cleaning the sewers for example.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("Sewers are filthy and disgusting. We let the men take care of them.");
      continue;
    }
    if(this.matches(input, "rebellion") || this.matches(input, "resistance")) {
      this.say("What a joke. The men have no guts for a rebellion.");
      continue;
    }
    if(this.matches(input, "tod")) {
      this.say("There once was an adventurer with this name in town, made some trouble, got kicked out. No big deal.");
      continue;
    }
    if(this.matches(input, "ghostlands")) {
      this.say("In theory the ghostlands are of limits. But we don't enforce that. Anyone stupid enough to go there will meet his deserved fate.");
      continue;
    }
    if(this.matches(input, "fletcher") || this.matches(input, "smith") || this.matches(input, "weapon") || this.matches(input, "armor")) {
      this.say("You can find the weapon and armour shops just west of the towncenter.");
      continue;
    }
    if(this.matches(input, "sarina") || this.matches(input, "provision")) {
      this.say("Sarina is our provisioner. You can find her in the towncenter, south of the weaponshops.");
      continue;
    }
    if(this.matches(input, "dane") || this.matches(input, "tavern")) {
      this.say("Dane runs the local tavern and hotel. You can find it at the southwest beach of Carlin.");
      continue;
    }
    if(this.matches(input, "liane") || this.matches(input, "post")) {
      this.say("Liane is a kind person. She runs the post office in the town's center.");
      continue;
    }
    if(this.matches(input, "depot")) {
      this.say("We have some depots in our town. You can't miss them.");
      continue;
    }
    if(this.matches(input, "lea") || this.matches(input, "sorcerer")) {
      this.say("Lea is the head of the local sorcerers guild. You can find it south of the towncenter at the magic shop of Rachel.");
      continue;
    }
    if(this.matches(input, "legola") || this.matches(input, "paladin")) {
      this.say("Legola runs the local paladins guild, it's near the westgate.");
      continue;
    }
    if(this.matches(input, "padreia") || this.matches(input, "druid")) {
      this.say("Padreia is the greatest druid of the continent. You find the guild of the benevolent druids in the southwest of the city.");
      continue;
    }
    if(this.matches(input, "trisha") || this.matches(input, "knight")) {
      this.say("Trisha is the leader of our knights guild. It is in the north of the town, near the gate.");
      continue;
    }
    if(this.matches(input, "rachel") || this.matches(input, "magic") || this.matches(input, "spell")) {
      this.say("Rachel sells equipment for all magic users in her shop. There is also the sorcerer guild in the second floor.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("I am busy right now!");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Hrmpf!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Hrmpf!");
}

export { NPCScript };
