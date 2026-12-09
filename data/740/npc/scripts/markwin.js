import CONST from "#const/constants.json" with { "type": "json" };

import { Condition } from "#combat/condition.js";
import { MONSTER } from "#data/monsters/definitions.js";
import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { MISSION, POSTMAN, STAGE } from "#data/player-storage/quests/postman.js";

// The bodyguards the king calls when a human first walks into his hall
const BODYGUARDS = Object.freeze([
  MONSTER.MINOTAUR_ARCHER,
  MONSTER.MINOTAUR_ARCHER,
  MONSTER.MINOTAUR_ARCHER,
  MONSTER.MINOTAUR_ARCHER,
  MONSTER.MINOTAUR_GUARD,
  MONSTER.MINOTAUR_GUARD,
  MONSTER.MINOTAUR_MAGE
]);

const MARKWIN_LETTER = 2333;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Markwin, the old king of the minotaurs of Mintwallin
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.callBodyguards = function() {

  /*
   * NPCScript.callBodyguards
   * Puts the king's guard around him: the spawn itself finds each one a free tile nearby
   */

  for(let bodyguard of BODYGUARDS) {
    gameServer.world.creatureHandler.spawnMonster(bodyguard, this.npc.getPosition());
  }

}

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Calls the guard on the first human to find him, and talks only once they are beaten
   */

  if((player.storage.getStorage(PLAYER_STORAGE.MINTWALLIN_MARKWIN_BODYGUARDS) ?? 0) < 1) {

    this.say("No! The hornless have reached my city! BODYGUARDS TO ME!");

    player.setStorage(PLAYER_STORAGE.MINTWALLIN_MARKWIN_BODYGUARDS, 1);
    this.callBodyguards();

    return null;

  }

  if(POSTMAN.getMission(player, MISSION.MARKWIN_LETTER) === STAGE.COMPLETE) {
    this.say("Oh, it's you again. What do you want, hornless messenger?");
    return;
  }

  this.say("Well ... you defeated my guards! Now everything is over! I guess I will have to answer your questions now.");

}

NPCScript.prototype.onBusy = function(player) {
  this.say("One more human. I hate them.");
}

NPCScript.prototype.onDefocus = function(player) {

  /*
   * NPCScript.onDefocus
   * Sets the departing guest on fire, which is as close to a farewell as he gets
   */

  if(POSTMAN.getMission(player, MISSION.MARKWIN_LETTER) === STAGE.COMPLETE) {
    this.say("Hm ... good bye.");
    return;
  }

  this.say("Go to hell! Burn!");

  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.EXPLOSIONHIT);
  this.applyCondition(player, new Condition(CONST.CONDITION.BURN, 20, 9000));

}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {

    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am the king of all minotaurs. I have been the king for more than 320 years.");
      continue;
    }
    if(this.matches(input, "real")) {
      this.say("Yes, I am the real king. Palkar is the leader of the outcasts.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Markwin, the old and real king of this city.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Don't ask me such stupid questions. My time is over right now.");
      continue;
    }
    if(this.matches(input, "tibianus") || this.matches(input, "king")) {
      this.say("I am the real king!");
      continue;
    }
    if(this.matches(input, "outcast")) {
      this.say("Those are no minos any longer. They left the city and killed their brothers. And they stole the key to my secret lab.");
      continue;
    }
    if(this.matches(input, "mintwallin") || this.matches(input, "city")) {
      this.say("The former glorious city lies in the dirt. It is my home. I founded it about 180 years ago, when we found this lovely place.");
      continue;
    }
    if(this.matches(input, "chronicle") || this.matches(input, "books")) {
      this.say("I am one of the minotaurs that are able to write. So I wrote most of the history of my beloved city Mintwallin in some books.");
      continue;
    }
    if(this.matches(input, "prisoner")) {
      this.say("He is totally mad. I don't know how he could find the way through the labyrinth. I arrested him in the prison.");
      continue;
    }
    if(this.matches(input, "human")) {
      this.say("I hate them all. Minotaurs have no own spelling, so I used the speech of the humans. Once I was a prisoner of them. Since then I hate them - and since then I can speak and write in their language.");
      continue;
    }
    if(this.matches(input, "labyrinth")) {
      this.say("It protected us for a long time. There are lots of traps in it. And many long tunnels. There haven't been many foes that found their way through it. Only that prisoner once arrived.");
      continue;
    }
    if(this.matches(input, "kaplar")) {
      this.say("I really don't know what it means. But ALL minos say it! Terrible!");
      continue;
    }
    if(this.matches(input, "secret", "lab")) {
      this.say("Hehe - you will never find a way to enter it. The outcast stole the key. You are too weak to conquer it. HARHARHAR.");
      continue;
    }
    if(this.matches(input, "enter", "lab")) {
      this.say("First of all you will need a second fellow to help you.");
      continue;
    }
    if(this.matches(input, "enter")) {
      this.say("To enter the laboratory is pretty difficult.");
      continue;
    }
    if(this.matches(input, "second", "fellow")) {
      this.say("Yeah - he has to step on a special tile and an entrance will appear at a very poisenous place!");
      continue;
    }
    if(this.matches(input, "place")) {
      this.say("Na! You will have to find it yourself!");
      continue;
    }
    if(this.matches(input, "second")) {
      this.say("After you entered the first area you will need the key from the outcasts.");
      continue;
    }
    if(this.matches(input, "minotaurs") || this.matches(input, "minos")) {
      this.say("My fellows all are minotaurs. It is my folk. I am the king of all minos.");
      continue;
    }
    if(this.matches(input, "key")) {
      this.say("There are many keys. The outcast stole the key to our secret lab! They should burn!");
      continue;
    }
    if(this.matches(input, "demon")) {
      this.say("He was the beginning of our end. He is mighty and powerful. He killed many brave minos and after his arrival we weren't able to go up to the surface.");
      continue;
    }
    if(this.matches(input, "light") || this.matches(input, "sun") || this.matches(input, "surface")) {
      this.say("I would like to see the light of the sun again, but you will probably kill me. Go away!");
      continue;
    }
    if(this.matches(input, "palkar")) {
      this.say("He is the leader of the outcast. In former times he was my best warrior, but now he is my worst enemy.");
      continue;
    }
    if(this.matches(input, "riddle")) {
      this.say("Riddle? I don't know riddles!");
      continue;
    }
    if(this.matches(input, "karl")) {
      this.say("The man who explored this part of the map first. Strange guy. He likes to be announced as hunter. I don't like him. He is a human.");
      continue;
    }
    if(this.matches(input, "milk")) {
      this.say("No! I won't tell you the powers of our milk!");
      continue;
    }

    if(this.matches(input, "letter") && POSTMAN.getMission(player, MISSION.MARKWIN_LETTER) === STAGE.STARTED) {
      this.say("A letter from my Moohmy?? Do you have a letter from my Moohmy to me?");
      return this.letterState;
    }

  }

}

NPCScript.prototype.letterState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Uh? What??");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeItems(player, MARKWIN_LETTER, 1)) {
    this.say("Don't mock the king of the minotaurs or you will regret that!");
    return this.baseState;
  }

  this.say("Uhm, well thank you, hornless beeing.");
  POSTMAN.completeMission(player, MISSION.MARKWIN_LETTER);

  return this.baseState;

}

NPCScript.prototype.onIdle = function(player) {
  this.say("Yes! Leave me alone. Vanish to dust.");
}

NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;

export { NPCScript };
