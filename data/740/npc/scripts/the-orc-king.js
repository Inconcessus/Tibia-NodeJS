import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { MONSTER } from "#data/monsters/definitions.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { DJINN_WAR } from "#data/player-storage/quests/djinn-war.js";

const ITEM_ID = Object.freeze({ GEMMED_LAMP: 2344 });

const AMBUSH = Object.freeze([
  { monsterId: MONSTER.ORC_WARLORD, offset: [ -3, 1 ] },
  { monsterId: MONSTER.ORC_WARLORD, offset: [ 3, 1 ] },
  { monsterId: MONSTER.ORC_LEADER, offset: [ -2, 2 ] },
  { monsterId: MONSTER.ORC_LEADER, offset: [ 0, 2 ] },
  { monsterId: MONSTER.ORC_LEADER, offset: [ 2, 2 ] },
  { monsterId: MONSTER.SLIME, offset: [ -3, 3 ] },
  { monsterId: MONSTER.SLIME, offset: [ 0, 3 ] },
  { monsterId: MONSTER.SLIME, offset: [ 3, 3 ] }
]);

const spawnAmbush = function(npc) {

  /*
   * spawnAmbush
   * Spawns the Orc King's guards in the open part of the throne room. If one of the
   * placements fails, remove the others so another greeting can retry the complete ambush.
   */

  // Anchor the formation to the throne room even if the king wandered before being greeted.
  let origin = npc.spawnPosition ?? npc.getPosition();
  let spawned = new Array();

  for(let { monsterId, offset } of AMBUSH) {
    let position = origin.addVector(offset[0], offset[1], 0);
    let monster = gameServer.world.creatureHandler.spawnMonster(monsterId, position);

    if(monster === null) {
      for(let creature of spawned) {
        gameServer.world.creatureHandler.removeCreatureFromWorld(creature);
      }

      return false;
    }

    spawned.push(monster);
  }

  return true;

}

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes The Orc King's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Sets his guards on a first visitor and taunts anyone who returns
   */

  if(player.storage.getStorage(PLAYER_STORAGE.AB_DENDRIEL_ORC_KING_FIRST_GREETING) !== null) {
    this.say("Harrrrk! You think you are strong now? You shall never escape my wrath! I am immortal!");
    return;
  }

  this.say("Arrrrgh! A dirty paleskin! To me my children! Kill them my guards!");
  player.setStorage(PLAYER_STORAGE.AB_DENDRIEL_ORC_KING_FIRST_GREETING, 1);
  spawnAmbush(this.npc);

  return null;

}

NPCScript.prototype.onDefocus = function() {

  /*
   * NPCScript.onDefocus
   * Promises to meet the player again
   */

  this.say("We will meet again.");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The slime-cursed orc king who still holds Fa'hradin's lamp
   */

  while(true) {
    let input = yield;

    if(this.matches(input, "lamp")) {
      if(DJINN_WAR.isSeekingLamp(player) && !DJINN_WAR.hasOrcKingLamp(player)) {
        this.sayAll([
          "I can sense your evil intentions to imprison a djinn! You are longing for the lamp, which I still possess. ...",
          "Who do you want to trap in this cursed lamp?"
        ]);
        return this.lampState;
      }

      this.say("For Eons he was trapped in an enchanted lamp by some ancient race. Now he's free to roam the world again. Although he cheated me I appreciate what he and his brethren will do to this world, now it's the time of the Djinn again!");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Charkahn the Slayer! The immortal father of the orcs and master of this hive.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am Charkahn the Slayer! The immortal father of the orcs and master of this hive.");
      continue;
    }
    if(this.matches(input, "hive")) {
      this.say("I can sense the presence and the feelings of my underlings and minions. I embrace the rage of the horde.");
      continue;
    }
    if(this.matches(input, "minion")) {
      this.say("The orcish horde of this hive is under my control. I sense their emotions and their needs and provide them with the leadership they need to focus their hate and rage.");
      continue;
    }
    if(this.matches(input, "underling")) {
      this.say("The orcish horde of this hive is under my control. I sense their emotions and their needs and provide them with the leadership they need to focus their hate and rage.");
      continue;
    }
    if(this.matches(input, "horde")) {
      this.say("The orcish horde of this hive is under my control. I sense their emotions and their needs and provide them with the leadership they need to focus their hate and rage.");
      continue;
    }
    if(this.matches(input, "hate")) {
      this.say("Hate and rage are the true blessings of Blog, since they are powerful weapons. They give the hive strength. I provide them with direction and focus.");
      continue;
    }
    if(this.matches(input, "rage")) {
      this.say("Hate and rage are the true blessings of Blog, since they are powerful weapons. They give the hive strength. I provide them with direction and focus.");
      continue;
    }
    if(this.matches(input, "direction") || this.matches(input, "focus")) {
      this.say("To conquer, to destroy and to dominate. Orcs are born to rule the world.");
      continue;
    }
    if(this.matches(input, "blog")) {
      this.say("The Raging One blessed us with his burning hate. We are truly his children and therefore divine.");
      continue;
    }
    if(this.matches(input, "divine") || this.matches(input, "orc")) {
      this.say("The orcs are the bearers of Blogs rage. This makes us the ultimate fighters and the most powerful of all races.");
      continue;
    }
    if(this.matches(input, "slime")) {
      this.say("Pah! Don't mock me, mortal! This shape is a curse which the evil djinn bestowed upon me!");
      continue;
    }
    if(this.matches(input, "good", "djinn") || this.matches(input, "awaken")) {
      this.say("I will not share anything more about that topic with you paleskins.");
      continue;
    }
    if(this.matches(input, "djinn") || this.matches(input, "malor")) {
      this.say("This cursed djinn king! I set him free from an enchanted lamp, and he cheated me!");
      continue;
    }
    if(this.matches(input, "cheat")) {
      this.say("Because I freed him he granted me three wishes. He was true to his word in the first two wishes.");
      continue;
    }
    if(this.matches(input, "wish")) {
      this.say("He built this fortress over Uldrek's grave within a single night. Also, he granted me my second wish and gave me immortality. Test it and try to kill me if you want. Har Har!");
      continue;
    }
    if(this.matches(input, "third")) {
      this.say("I wished to father more healthy and fertile children as any orc has ever done. But the djinn cheated me and made me a slime! Then he laughed at me and left for his abandoned fortress in the Deathwish Mountains.");
      continue;
    }
    if(this.matches(input, "deathwish") || this.matches(input, "abandoned")) {
      this.say("His ancient fortress on Darama was deserted as the evil Djinn fled this world after his imprisonment. Now the time has come for the evil Djinns to return to their master although this will certainly awaken the good Djinn too.");
      continue;
    }
    if(this.matches(input, "paleskins")) {
      this.say("You are as ugly as maggots, although not quite as as tasty.");
      continue;
    }

  }

}

NPCScript.prototype.lampState = function*({ player }) {

  /*
   * NPCScript.lampState
   * Hands over Fa'hradin's lamp to whoever names Malor as the djinn to trap
   */

  if((yield) !== "malor") {
    this.say("I don't know your enemy, paleskin! Begone!");
    return;
  }

  this.say("I was waiting for this day! Take the lamp and let Malor feel my wrath!");
  gameServer.world.exchangeSystem.giveItems(player, ITEM_ID.GEMMED_LAMP, 1);
  DJINN_WAR.claimOrcKingLamp(player);
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Snarls at a waiting player
   */

  this.say("Harrrk!");

}
NPCScript.prototype.onIdle = function(player) {

  /*
   * NPCScript.onIdle
   * Swears revenge on a player who fled
   */

  this.say("Yes, flee this place, but you will never escape my revenge!");

}
NPCScript.prototype.onAbandon = function(player) {

  /*
   * NPCScript.onAbandon
   * Swears revenge on a player who fled
   */

  this.say("Yes, flee this place, but you will never escape my revenge!");

}

export { NPCScript };
