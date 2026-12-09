import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Loui's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function() {
  this.say("BEWARE! Beware of that hole!");
}

NPCScript.prototype.onDefocus = function() {
  this.say("May the gods protect you! And stay away from that hole!");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "bye")) {
      this.say("May the gods protect you! And stay away from that hole!");
      continue;
    }
    if(this.matches(input, "farewell")) {
      this.say("May the gods protect you! And stay away from that hole!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a monk, collecting healing herbs.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Loui.");
      continue;
    }
    if(this.matches(input, "monk")) {
      this.say("I am a humble servant of the gods.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Everything around us, that is Tibia.");
      continue;
    }
    if(this.matches(input, "rookgaard")) {
      this.say("This is the place where everything starts.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("They created Tibia and all lifeforms. Talk to other monks and priests to learn more about them.");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("The gods blessed Tibia with abundant forms of life.");
      continue;
    }
    if(this.matches(input, "herb")) {
      this.say("I was looking for some herbs as I foolishly entered this unholy hole.");
      continue;
    }
    if(this.matches(input, "obi") || this.matches(input, "al", "dee")) {
      this.say("He owns a shop in the town.");
      continue;
    }
    if(this.matches(input, "seymour")) {
      this.say("Seymour is the headmaster of the local academy.");
      continue;
    }
    if(this.matches(input, "academy")) {
      this.say("Most adventurers take their first steps there.");
      continue;
    }
    if(this.matches(input, "willie")) {
      this.say("The gods may protect me from his foul language.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("There must be an army of them, just down this hole.");
      continue;
    }
    if(this.matches(input, "rabbit")) {
      this.say("So it must have been some magic wielding beasts using creature illusion. Good thing you escaped.");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "task")) {
      this.say("I have no quests but to stay away from that hole and I'd recomend you to do the same.");
      continue;
    }
    if(this.matches(input, "gold") || this.matches(input, "money")) {
      this.say("I am pennyless and poor as it is fit for a humble monk like me.");
      continue;
    }
    if(this.matches(input, "rat")) {
      this.say("The good thing is, those horrible rats stay in the town mostly. The bad thing is, they do so because outside the bigger Monsters devour them.");
      continue;
    }
    if(this.matches(input, "hole") || this.matches(input, "story")) {
      this.say("While looking for herbs I found that hole. I went down though I had no torch. And then I heard THEM! There must be dozens!");
      continue;
    }
    if(this.matches(input, "them")) {
      this.say("They were so many, EVERYWHERE! I could barely escape alive. I have no clue what THEY were but one more second down there and I'd be dead!");
      continue;
    }
    if(this.matches(input, "heal")) {
      this.say("Sorry I am out of mana and ingredients, please visit Cipfried in the town.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now, it is ${gameServer.world.clock.getTimeString()}, my child.`);
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Please wait, you may listen to the frightening story I am telling!");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("STAY AWAY FROM THAT HOLE!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("STAY AWAY FROM THAT HOLE!");
}

export { NPCScript };
