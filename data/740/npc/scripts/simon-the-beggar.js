import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const ITEM_ID = Object.freeze({ WOODEN_KEY: 2087 });
const HOT_KEY_ACTION_ID = 3940;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Simon the Beggar's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello ${player.getName()}. I am a poor man. Please help me.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Have a nice day.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I have no job. I am a beggar.");
      continue;
    }
    if(this.matches(input, "beggar")) {
      this.say("I have no gold and no job, so I am a beggar.");
      continue;
    }
    if(this.matches(input, "gold")) {
      this.say("I need gold. I love gold. I need help.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Simon. I am a very poor man.");
      continue;
    }
    if(this.matches(input, "simon")) {
      this.say("I am Simon. The poorest human all over the continent.");
      continue;
    }
    if(this.matches(input, "dermot")) {
      this.say("The magistrate of the village. I heard he is selling something for the Fibula Dungeon.");
      continue;
    }
    if(this.matches(input, "village")) {
      this.say("To the north is the village Fibula. A very small village.");
      continue;
    }
    if(this.matches(input, "key")) {
      this.say("Key? There are a lot of keys. Please change the topic.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I need gold. Can you spend me 100 gold pieces?");
      return this.firstDonationState;
    }
    if(this.matches(input, "dungeon")) {
      this.say("I heard a lot about the Fibula Dungeon. But I never was there.");
      continue;
    }
    if(this.matches(input, "fibula")) {
      this.say("I hate Fibula. Too many wolves are here.");
      continue;
    }
    if(this.matches(input, "timur")) {
      this.say("I hate Timur. He is too expensive. But sometimes I find maces and hatchets. Timur is buying these items.");
      continue;
    }
    if(this.matches(input, "wolf")) {
      this.say("Please kill them ... ALL.");
      continue;
    }
    if(this.matches(input, "flute")) {
      this.say("Har, har. The stupid Dermot lost his flute. I know that some minotaurs have it in their treasure room.");
      continue;
    }
    if(this.matches(input, "minotaurs") || this.matches(input, "minos")) {
      this.say("Very rich monsters. But they are too strong for me. However, there are even stronger monsters.");
      continue;
    }
    if(this.matches(input, "treasure")) {
      this.say("I know there are two rooms. And I know you can pass only the first door. The second door can't be opened.");
      continue;
    }
    if(this.matches(input, "giant", "spider")) {
      this.say("I know that terrible monster. It killed the fishers on the isle to the north.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("The strongest monster I know is the giant spider.");
      continue;
    }
    if(this.matches(input, "jetty")) {
      this.say("I hate this jetty. I have never seen a ship here.");
      continue;
    }
    if(this.matches(input, "ship")) {
      this.say("There is a large sea-monster outside. I think there is no gritty captain to sail in this quarter.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Hehe, do you have a shovel? I can sell you a shovel if you want to return to Tibia.");
      continue;
    }

  }

}

NPCScript.prototype.firstDonationState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Hmm, maybe next time.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, 100)) {
    this.say("You've not enough money for me.");
    return this.baseState;
  }

  this.say("Thank you very much. Can you spend me 500 more gold pieces? I will give you a nice hint.");
  return this.secondDonationState;

}

NPCScript.prototype.secondDonationState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("It was your decision.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, 500)) {
    this.say("Sorry, that's not enough.");
    return this.baseState;
  }

  this.say("That's great! I have stolen something from Dermot. You can buy it for 200 gold. Do you want to buy it?");
  return this.hotKeyState;

}

NPCScript.prototype.hotKeyState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Ok. No problem. I'll find another buyer.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, 200)) {
    this.say("Pah! I said 200 gold. You don't have so much.");
    return this.baseState;
  }

  let key = gameServer.database.createThing(ITEM_ID.WOODEN_KEY);

  if(key === null) {
    return this.baseState;
  }

  key.setActionId(HOT_KEY_ACTION_ID);

  if(!gameServer.world.questSystem.addQuestReward(player, key)) {
    key.cleanup();
    return this.baseState;
  }

  this.say("Now you own the hot key.");
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
