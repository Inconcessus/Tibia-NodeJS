import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes the Cipfried script with the base NPC script behaviour.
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

  /*
   * NPCScript.onFocus
   * Welcomes a player when Cipfried accepts the conversation focus.
   */

  this.say(`Hello, ${player.getName()}! Feel free to ask me for help.`);

}

NPCScript.prototype.onDefocus = function(player) {

  /*
   * NPCScript.onDefocus
   * Handles the focused player explicitly ending the conversation.
   */

  this.say(`Farewell, ${player.getName()}!`);

}

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * His healing is the only thing he decides anything about: the rest of him is keywords
   */

  while(true) {
    let input = yield;

    if(this.matches(input, "heal")) {
      this.healPlayer(context.player);
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am just a humble monk. Ask me if you need help or healing.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Cipfried.");
      continue;
    }
    if(this.matches(input, "monk")) {
      this.say("I sacrifice my life to serve the good gods of Tibia.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("That's where we are. The world of Tibia.");
      continue;
    }
    if(this.matches(input, "rookgaard")) {
      this.say("The gods have chosen this isle as the point of arrival for the newborn souls.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("They created Tibia and all life on it. Visit our library and learn about them.");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("The gods decorated Tibia with various forms of life. Plants, the citizens, and even the monsters.");
      continue;
    }
    if(this.matches(input, "plant")) {
      this.say("Just walk around. You will see grass, trees, and bushes.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("Only few people live here. Walk around and talk to them.");
      continue;
    }
    if(this.matches(input, "obi") || this.matches(input, "al", "dee")) {
      this.say("He is a local shop owner.");
      continue;
    }
    if(this.matches(input, "seymour")) {
      this.say("Seymour is a loyal follower of the king and responsibe for the academy.");
      continue;
    }
    if(this.matches(input, "academy")) {
      this.say("You should visit Seymour in the academy and ask him about a mission.");
      continue;
    }
    if(this.matches(input, "willie")) {
      this.say("He is a fine farmer. The farm is located to the left of the temple.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("They are a constant threat. Learn to fight by hunting rabbits, deers and sheeps. Then try to fight rats, bugs and perhaps spiders.");
      continue;
    }
    if(this.matches(input, "help") || this.matches(input, "hint") || this.matches(input, "quest") || this.matches(input, "task") || this.matches(input, "what", "do")) {
      this.say("First you should try to get some gold and buy better equipment.");
      continue;
    }
    if(this.matches(input, "gold")) {
      this.say("You have to slay monsters and take their gold. Or sell food at Willie's farm.");
      continue;
    }
    if(this.matches(input, "money")) {
      this.say("If you need money, you have to slay monsters and take their gold. Look for spiders and rats.");
      continue;
    }
    if(this.matches(input, "rat") || this.matches(input, "sewer")) {
      this.say("In the north of this temple you find a sewer grate. Use it to enter the sewers if you feel prepared. Don't forget a torch; you'll need it.");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("First you need some armor and perhaps a better weapon or a shield. A real adventurer needs a rope, a shovel, and a fishing pole, too.");
      continue;
    }
    if(this.matches(input, "fight") || this.matches(input, "slay")) {
      this.say("Take a weapon in your hand, activate your combat mode, and select a target. After a fight you should eat something to heal your wounds.");
      continue;
    }
    if(this.matches(input, "eat") || this.matches(input, "food")) {
      this.say("If you want to heal your wounds you should eat something. Willie sells excellent meals. But if you are very weak, come to me and ask me to heal you.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now, it is ${gameServer.world.clock.getTimeString()}, my child.`);
      continue;
    }

  }

}

NPCScript.prototype.onIdle = function(player) {
  this.say("Well, bye then.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Well, bye then.");
}
NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait, ${player.getName()}. I already talk to someone!`);
}

export { NPCScript };
