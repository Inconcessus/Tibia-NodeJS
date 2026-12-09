import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { MONSTER } from "#data/monsters/definitions.js";
import { BILL, MISSION, POSTMAN } from "#data/player-storage/quests/postman.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes the stranger in Edron, who is David Brassacres the magnificent and would rather
   * nobody worked that out
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say("Uh? What do you want?!");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good riddance.");
}

NPCScript.prototype.getStage = function(player) {

  /*
   * NPCScript.getStage
   * How far along the hat has given him away, or zero while nobody has asked
   */

  return POSTMAN.getMission(player, MISSION.BRASSACRES_BILL);

}

NPCScript.prototype.pullRabbitsOut = function() {

  /*
   * NPCScript.pullRabbitsOut
   * The hat gives him away: four rabbits, one after another
   */

  // What the hat is hiding, and how many of them come out of it
  const RABBITS = 4;

  for(let count = 0; count < RABBITS; count++) {
    gameServer.world.creatureHandler.spawnMonster(MONSTER.RABBIT, this.npc.getPosition());
  }

}

NPCScript.prototype.answerName = function(player) {

  /*
   * NPCScript.answerName
   * He denies the name until the hat has already given him away
   */

  if(this.getStage(player) > BILL.ASKED) {
    this.say("Yes, yes... Its me .. you exposed me! Stop nagging me with that.");
    return;
  }

  this.say("I never heard that name and now get lost.");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The hat, the name he denies, and the bill he is dreading
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "david") || this.matches(input, "brassacres")) {
      this.answerName(player);
      continue;
    }
    if(this.matches(input, "bill")) {
      if(this.getStage(player) !== BILL.EXPOSED) {
        this.say("Thats not my concern, you are probably looking for someone else and now get lost!");
        return null;
      }

      this.say("A bill? Oh boy so you are delivering another bill to poor me?");
      return this.billState;
    }
    if(this.matches(input, "hat")) {
      if(this.getStage(player) === BILL.ASKED) {
        this.say("What? My hat?? Theres... nothing special about it!");
        return this.hatState;
      }

      this.say("Get lost!");
      return null;
    }
    if(this.matches(input, "name")) {
      this.say("My name is not of your concern.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("That's only my business, not yours.");
      continue;
    }

  }

}

NPCScript.prototype.hatState = function*({ player }) {

  /*
   * NPCScript.hatState
   * Three more mentions of the hat and he gives up the act
   */

  // Each mention of the hat after the first, up to the one that gives him away
  let protests = new Array(
    "Stop bugging me about that hat, do you listen?",
    "Hey! Don't touch that hat! Leave it alone!!! Don't do this!!!!",
    "Noooooo! Argh, ok, ok, I guess I can't deny it anymore, I am David Brassacres, the magnificent, so what do you want?"
  );

  for(let protest of protests) {

    // Each of his topics has no catch-all: anything but the hat leaves him exactly where he was
    while((yield) !== "hat") {
      continue;
    }

    this.say(protest);

  }

  this.pullRabbitsOut();
  POSTMAN.setMission(player, MISSION.BRASSACRES_BILL, BILL.EXPOSED);

  return this.baseState;

}

NPCScript.prototype.billState = function*({ player }) {

  /*
   * NPCScript.billState
   * He is delighted when the bill turns out not to exist
   */

  if(!this.isConfirmation(yield)) {
    this.say("Hoooraaaay! Uhm... I mean, thats fine...");
    return this.baseState;
  }

  // Take bill item
  if(!gameServer.world.exchangeSystem.takeItems(player, 2329, 1)) {
    this.say("Ha Ha! You have none!! Naanaanaanaaanaaaa!");
    return null;
  }

  this.say("Ok, ok, I'll take it. I guess I have no other choice anyways. And now leave me alone in my misery please.");
  POSTMAN.setMission(player, MISSION.BRASSACRES_BILL, BILL.BILLED);

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Just wait a minute!");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Still I am better in vanishing!");
}
NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;

export { NPCScript };
