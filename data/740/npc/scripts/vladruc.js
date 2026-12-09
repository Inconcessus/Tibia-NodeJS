import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const GARLIC_NECKLACE = 2199;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Vladruc Urghain, the reclusive merchant of Venore who keeps odd hours
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * Everything he answers, and nothing else
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Vladruc Urghain. Welcome to my house!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a humble merchant of little importance to the beautiful Venore.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Sadly only through books I have come to know your great Thais, and to know her is to love her.");
      continue;
    }
    if(this.matches(input, "books")) {
      this.say("These companions have been good friends and teachers to me.");
      continue;
    }
    if(this.matches(input, "adventure")) {
      this.say("The time I sought out adventure is long gone indeed.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("What a wonderful world we do live in ... so full of life.");
      continue;
    }
    if(this.matches(input, "shop") || this.matches(input, "market")) {
      this.say("Ah, feel free to browse and buy in my humble shop below.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("I am of noble blood myself. I have been so long master that none other should be master of me.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("Our ways are not your ways, and there shall be to you many strange things.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("The Thaian garrsion serves its purpose very well.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("You think he is of ancient evil? Little you know about ancientness or evilness.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("A terrifying weapon if it does exist at all.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I am a reclusive person and learn little of the local gossip of the peasants.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I am sorry, but I can't be of much assistance to you.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Oh yes, the children of the night ... you dwellers in the city cannot enter into the feelings of the hunter.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Such lovely places, unjustly shunned by the people.");
      continue;
    }
    if(this.matches(input, "vampire")) {
      this.say("Please don't talk about such creatures. You are scaring me.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("That's nothing worth to be mentioned.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("Please check my humble market downstairs for the wares that are offered.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("Magic is a tool to be mastered.");
      continue;
    }
    if(this.matches(input, "spells")) {
      this.say("I know a spell or two. You might want to buy some spells downstairs in the market.");
      continue;
    }
    if(this.matches(input, "alchemy")) {
      this.say("You can buy some potions downstairs.");
      continue;
    }
    if(this.matches(input, "blood")) {
      this.say("I like blood ... only the color, that is, of course ... <chuckles>");
      continue;
    }
    if(this.matches(input, "undead")) {
      this.say("It is not dead, which can eternal lie, and in strange aeons, even death may die.");
      continue;
    }
    if(this.matches(input, "necroman")) {
      this.say("Death is the final frontier. Necromancers boldly go, where no one has gone before.");
      continue;
    }
    if(this.matches(input, "coffin")) {
      this.say("The final restingplace for all of us, isn't it?");
      continue;
    }

  }

}

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Suddenly finds himself busy when his guest smells of garlic
   */

  if(player.equipment.carriesItem(GARLIC_NECKLACE)) {
    this.say("Chhhh ... Sorry, I'm busy. <cough>");
    return null;
  }

  this.say(`I am Vladruc Urghain and welcome you, ${player.getName()}, to my house.`);

}

NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Keeps a second visitor waiting, or turns them away for the same reason
   */

  if(player.equipment.carriesItem(GARLIC_NECKLACE)) {
    this.say("Sorry, I'm busy.");
    return;
  }

  this.say(`Please be seated and wait, ${player.getName()}.`);

}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Go safely, and leave something of the happiness you bring!");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
