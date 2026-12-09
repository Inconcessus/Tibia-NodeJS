import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { DJINN_WAR, MISSION, THIEF } from "#data/player-storage/quests/djinn-war.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Partos's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Welcomes the player to his cell
   */

  this.say(`Welcome to my little kingdom, ${player.getName()}.`);

}

NPCScript.prototype.onDefocus = function(player) {

  /*
   * NPCScript.onDefocus
   * Asks the player to visit again
   */

  this.say("Good bye, visit me again. I will be here, promised.");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The prisoner of Thais, who ran the caravans to Ankrahmun until they locked him up and who
   * gives his name to anyone patient enough to ask after his old trade
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Partos, but you can call me Party.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.sayAll([
        "Guess it! I give you a hint: I am not in this cell to clean it up! ...",
        "I wished, I would have never left Ankrahmun."
      ]);
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.sayAll([
        "Yes, I've lived in Ankrahmun for quite some time. Ahh, good old times! ...",
        "Unfortunately I had to relocate. <sigh> ...",
        "Business reasons - you know."
      ]);
      continue;
    }
    if(this.matches(input, "djinn") || this.matches(input, "baa", "leal") || this.matches(input, "supplies") || this.matches(input, "mal", "ouquah")) {
      if(DJINN_WAR.getMission(player, MISSION.EFREET_THIEF) === THIEF.SEARCHING) {
        DJINN_WAR.setMission(player, MISSION.EFREET_THIEF, THIEF.FOUND);
        return this.dismiss([
          "What!? I bet, Baa'leal sent you! ...",
          "I won't tell you anything! Shove off!"
        ]);
      }

      this.say("I won't talk about that.");
      continue;
    }
    if(this.matches(input, "prison")) {
      this.say("You mean that's a JAIL? They told me it's the finest hotel in town! THAT explains the lousy roomservice!");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I hardly hear any news down here.");
      continue;
    }
    if(this.matches(input, "party")) {
      this.say("Yeah! Come in and let's have a party.");
      continue;
    }
    if(this.matches(input, "thais") || this.matches(input, "city")) {
      this.say("I love the city. I just wish I could see some other part of it now and then.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I love this world. I just wish I could see some other part of it now and then.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I am great! Free food, free room, and now and then someone coming down here to ask me silly questions. Wouldn't you love that, too?");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I would like to sell you a secret, but I'm out of business for too long.");
      continue;
    }
    if(this.matches(input, "jail")) {
      this.say("You mean that's a JAIL? They told me it's the finest hotel in town! THAT explains the lousy roomservice!");
      continue;
    }
    if(this.matches(input, "crime") || this.matches(input, "criminal")) {
      this.say("Bah, I did nothing serious. I just had a little fun. In Ankrahmun nobody would have cared about these kind of things...");
      continue;
    }
    if(this.matches(input, "god") || this.matches(input, "gods")) {
      this.say("The gods seldom show up down here, so don't ask me.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("Rich enough to spare a little, don't you agree? Well, they didn't agree.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Yeah, a king is a man that can rob people by law, and not by night like me.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("At least I am safe from them down here.");
      continue;
    }
    if(this.matches(input, "gold") || this.matches(input, "money")) {
      this.say("Gold got me in here.");
      continue;
    }
    if(this.matches(input, "fight") || this.matches(input, "slay")) {
      this.say("Hey, most people I killed were even worse than me.");
      continue;
    }
    if(this.matches(input, "noodles")) {
      this.say("I bet one could get some fine ransom, if he dognappes this furball.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("By the gods, he visits us 'criminals' now and then to 'save' us. Who is going to save me from this boredom on two legs?");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Bah, the king's pawns. I spit on them.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Geee, someone stole my watch. Bad company down here.");
      continue;
    }
    if(this.matches(input, "waterpipe")) {
      this.say("My waterpipe? I lost it. But it doesn't matter. I quit smoking anyway.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Asks a waiting player not to go away
   */

  this.say(`Wait ${player.getName()}, don't go away, I am ready soon and don't get visitors often.`);

}
NPCScript.prototype.onIdle = function(player) {

  /*
   * NPCScript.onIdle
   * Envies a player who walked away
   */

  this.say("I wish I could do that, too.");

}
NPCScript.prototype.onAbandon = function(player) {

  /*
   * NPCScript.onAbandon
   * Envies a player who walked away
   */

  this.say("I wish I could do that, too.");

}

export { NPCScript };
