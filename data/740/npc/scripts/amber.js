import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const ITEM_ID = Object.freeze({
  NOTEBOOK: 1955,
  SHORT_SWORD: 2406,
  SALMON: 2668
});

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Amber's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Oh hello, nice to see you ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("See you later.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "how", "are", "you")) {
      this.say("I am recovering from a sea journey.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I explore and seek adventure.");
      continue;
    }
    if(this.matches(input, "explore")) {
      this.say("I have been almost everywhere in Tibia.");
      continue;
    }
    if(this.matches(input, "adventure")) {
      this.say("I fought fierce monsters, climbed the highest mountains, and crossed the sea on a raft.");
      continue;
    }
    if(this.matches(input, "sea")) {
      this.say("My trip over the sea was horrible. The weather was bad, the waves high and my raft quite simple.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Sorry, I lost my watch in a storm.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I can't help you much beyond information.");
      continue;
    }
    if(this.matches(input, "information")) {
      this.say("Just ask and I'll try to answer.");
      continue;
    }
    if(this.matches(input, "book") || this.matches(input, "notebook")) {
      this.say("Do you bring me my notebook?");
      return this.notebookState;
    }
    if(this.matches(input, "orcish") || this.matches(input, "language") || this.matches(input, "prisoner")) {
      this.say("I speak some orcish words, not much though, just 'yes' and 'no' and such basic.");
      return this.orcishState;
    }
    if(this.matches(input, "salmon")) {
      this.say("Yeah! If you give me some salmon I will tell you more about the orcish language.");
      return this.salmonState;
    }
    if(this.matches(input, "dungeon")) {
      this.say("I have not had the time to explore the dungeons of this isle, but I have seen two big caves in the east, and there is a ruined tower in the northwest.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("I like sewers. I made my very first battle experience in the Thais sewers. The small sewersystem of Rookgaard has some nasty rats to fight.");
      continue;
    }
    if(this.matches(input, "assistant")) {
      this.say("I have a job of great responsibility. Mostly I keep annoying persons away from my boss.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Oh, I fought orcs, cyclopses, minotaurs, and even green dragons.");
      continue;
    }
    if(this.matches(input, "cyclops") || this.matches(input, "minotaur") || this.matches(input, "dragon")) {
      this.say("Horrible monsters they are.");
      continue;
    }
    if(this.matches(input, "raft") || this.matches(input, "quest") || this.matches(input, "mission")) {
      this.say("I left my raft at the south eastern shore. I forgot my private notebook on it. If you could return it to me I would be very grateful.");
      continue;
    }
    if(this.matches(input, "seymour")) {
      this.say("I think this poor guy was a bad choice as the head of the academy.");
      continue;
    }
    if(this.matches(input, "academy")) {
      this.say("A fine institution, but it needs definitely more funds from the king.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("King Tibianus is the ruler of Thais.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("A fine city, but the king has some problems enforcing the law.");
      continue;
    }
    if(this.matches(input, "cipfried")) {
      this.say("A gentle person. You should visit him, if you have problems.");
      continue;
    }
    if(this.matches(input, "dallheim")) {
      this.say("An extraordinary warrior. He's the first and last line of defense of Rookgaard.");
      continue;
    }
    if(this.matches(input, "hyacinth")) {
      this.say("Hyacinth is a great healer. He lives somewhere hidden on this isle.");
      continue;
    }
    if(this.matches(input, "willie")) {
      this.say("He's funny in his own, gruffy way.");
      continue;
    }
    if(this.matches(input, "obi")) {
      this.say("He's a funny little man.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("The best weapons on this isle are just toothpicks, compared with the weapons warriors of the mainland wield.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("You can learn spells only in the guildhalls of the mainland.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I try to explore each spot of Tibia, and one day I will succeed.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("If you travel to Thais, you really should visit the marvelous castle.");
      continue;
    }
    if(this.matches(input, "orc")) {
      this.say("Not the nicest guys you can encounter. I had some clashes with them and was prisoner of the orcs for some months.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("My favorite dish is salmon. Oh please, bring me some of it.");
      continue;
    }

  }

}

NPCScript.prototype.notebookState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Too bad.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeItems(player, ITEM_ID.NOTEBOOK, 1)) {
    this.say("Hm, you don't have it.");
    return this.baseState;
  }

  gameServer.world.exchangeSystem.giveItems(player, ITEM_ID.SHORT_SWORD, 1);
  this.say("Excellent. Here, take this short sword, that might serve you well.");
  return this.baseState;

}

NPCScript.prototype.orcishState = function*() {

  while(true) {
    switch(yield) {
      case "yes":
        this.say("It's 'mok' in orcish. I help you more about that if you have some food.");
        return this.baseState;
      case "no":
        this.say("In orcish that's 'burp'. I help you more about that if you have some food.");
        return this.baseState;
    }
  }

}

NPCScript.prototype.salmonState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Ok, then I don't tell you more about the orcish language.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeItems(player, ITEM_ID.SALMON, 1)) {
    this.say("You don't have one!");
    return this.baseState;
  }

  this.say("Thank you. Orcs call arrows 'pixo'.");
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Sorry, I'm already talking to someone.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
