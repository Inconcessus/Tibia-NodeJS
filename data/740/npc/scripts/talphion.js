import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import CONST from "#const/constants.json" with { "type": "json" };
import { MISSION, POSTMAN, UNIFORM } from "#data/player-storage/quests/postman.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Talphion's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "HERE YOU ARE.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "NOT ENOUGH MONEY. SORRY.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "PERHAPS NEXT TIME.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`HIHOOOO ${player.getName()}! <waves his hands>`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("YEAH, GO AWAY!");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "dress pattern") && POSTMAN.getMission(player, MISSION.UNIFORMS) === UNIFORM.ASK_TALPHION) {
      this.say("DRESS FLATTEN? WHO WANTS ME TO FLATTEN A DRESS?");
      return this.dressPatternState;
    }

    if(this.matches(input, "job")) {
      this.say("WHERE SHOULD I HOP?");
      return this.jobState;
    }
    if(this.matches(input, "name")) {
      this.say("I HAVE NO TIME FOR A GAME!");
      return this.nameState;
    }
    if(this.matches(input, "kazordoon")) {
      this.say("WHAT?");
      return this.kazordoonState;
    }
    if(this.matches(input, "heal")) {
      if(player.hasCondition(CONST.CONDITION.BURN)) {
        this.say("YOU ARE BURNING! THAT'S FUN, HOW DO YOU DO THAT?");
      } else if(player.hasCondition(CONST.CONDITION.POISON)) {
        this.say("YOU ARE POISONED! HAVE YOU DRUNK THE STUFF IN A GREEN BOTTLE? THAT'S SUPERGLUE, NOT SUPPER-GLUE, STUPID!");
      } else {
        this.say("I AM AN ENGINEER, NOT A DOCTOR!");
      }
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("WHOM YOU ARE CALLING A WHELP, YOU &$(&*#!");
      continue;
    }
    if(this.matches(input, "hall", "ancients")) {
      this.say("JUST A BUNCH OF BONES.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("CAN'T TELL MUCH ABOUT IT. SELDOM GET OUT HERE, I AM A BUSY DWARF.");
      continue;
    }
    if(this.matches(input, "big", "old")) {
      this.say("THIS IS THE NAME OF THIS MOUNTAIN!");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("NO. I DON'T NEED ANY SHELVES!");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("A PROMISING RACE, SOME OF THEM ACTUALLY ADMIRE MECHANICS.");
      continue;
    }
    if(this.matches(input, "orcs") || this.matches(input, "minotaurs")) {
      this.say("LET THEM COME, I AM WORKING ON A LITTLE SURPRISE FOR THEM! <chukles madly>");
      continue;
    }
    if(this.matches(input, "pyromancer") || this.matches(input, "geomancer")) {
      this.say("OLD FOOLS, TO MUCH CONCERNED ABOUT TRADITION.");
      continue;
    }
    if(this.matches(input, "technomancer")) {
      this.say("WE ARE THE FUTURE. WE WILL BECOME A MAJOR POWER IN DWARFEN SOCIETY SOON! THEY WILL SEE, THEY WILL ALL SEE! <chuckles and rolls his eyes>");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("GODS, WHO NEEDS GODS, WHEN WE CAN BUILD THE CORRECT MACHINE FOR EVERY OCCASION?");
      continue;
    }
    if(this.matches(input, "fire") || this.matches(input, "flame")) {
      this.say("NICE RESOURCE FOR OUR MACHINES, BUT NO NEED TO MAKE A BIG DEAL ABOUT IT, JAWOLL!");
      continue;
    }
    if(this.matches(input, "earth")) {
      this.say("SORRY, BUT JUST DUST AND MUD TO ME.");
      continue;
    }
    if(this.matches(input, "durin")) {
      this.say("I AM SURE HE WOULD BE SMART ENOUGH TO SEE THE CHANCES WE PROVIDE FOR DWARFENHOOD.");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("WHAT HIVE?");
      continue;
    }
    if(this.matches(input, "plant")) {
      this.say("HEY! HOW DID YOU LEARN ABOUT OUR SECRET PLANT?");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("YOU CAN BECOME CITIZEN IN THE HALL OF ANCIENTS.");
      continue;
    }
    if(this.matches(input, "kroox")) {
      this.say("WE COULD TEACH HIM MUCH IF HE LISTENED.");
      continue;
    }
    if(this.matches(input, "jimbin")) {
      this.say("HIS BREWERY SAVED OUR DAY MORE THEN ONCE IN MANY WAYS.");
      continue;
    }
    if(this.matches(input, "maryza")) {
      this.say("LOVELY, BUT PREDJUDICED AS MOST DWARFS ARE.");
      continue;
    }
    if(this.matches(input, "bezil") || this.matches(input, "nezil")) {
      this.say("BEZIL AND NEZIL ARE RUNNING A SHOP.");
      continue;
    }
    if(this.matches(input, "uzgod")) {
      this.say("WE COULD MAKE FOR HIM MACHINES TO DO HIS WORK IN HALF THE TIME I BET.");
      continue;
    }
    if(this.matches(input, "etzel")) {
      this.say("WHO NEEDS MAGIC? PAH!");
      continue;
    }
    if(this.matches(input, "duria")) {
      this.say("KNIGHTS DO NOT HAVE THE BRAIN TO EVEN UNDERSTAND WHAT WE ARE OFFERING THEM.");
      continue;
    }
    if(this.matches(input, "offering")) {
      this.say("YES, THE MOST SOPHISTICATED ITEMS THEY BUY ARE CROSSBOWS.");
      continue;
    }
    if(this.matches(input, "emperor") || this.matches(input, "kruzak")) {
      this.say("AT LEAST HES SMART ENOUGH TO LEAVE US ALONE, SO THERES HOPE FOR HIM.");
      continue;
    }
    if(this.matches(input, "motos") || this.matches(input, "general")) {
      this.say("STUPID IDIOT, WITH SOME MORE RESOURCES I COULD BUILD FOR HIM WARMACHINES BEYOND HIS WILDEST DREAMS! <insane laughter>");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("ONE DAY OUR MACHINES WILL CHANGE THE ARMY STRUCTURES DRASTICALLY, JAWOLL!");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I BET I COULD BUILD A MACHINE TO SHRED HIM INTO PIECES!");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("OLD FASHIONED BUTTERKNIFE! IF THEY LET ME, I WOULD CREATE WEAPONS THAT LEVEL ENTIRE CITIES!");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("ASK JIMBIN ABOUT HIS BREWS, NOT ME!");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("I COULDN'T CARE LESS ABOUT THEM.");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "task") || this.matches(input, "what", "do")) {
      this.say("BRING ME THE SCREWDRIVER OF KURIK AND I WILL REWARD YOU WITH A STEAMPOWERED SPIKESWORD!");
      continue;
    }
    if(this.matches(input, "gold") || this.matches(input, "money")) {
      this.say("DONATIONS ARE ALWAYS WELCOME!");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("YOU ARE TOO STUPID FOR MOST OF OUR STUFF, BUT I COULD SELL YOU SOME CROSSBOWS.");
      continue;
    }
    if(this.matches(input, "fight")) {
      this.say("NO, DONT SWITCH OUT THE LIGHT.");
      continue;
    }
    if(this.matches(input, "technical", "details")) {
      this.say("TECH DETAILS ABOUT WHAT???");
      continue;
    }
    if(this.matches(input, "uniform")) {
      this.say("NO, HERE IS NO UNICORN!");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("ONE DAY I WILL CREATE A CLOCK FOR THE COLOSSUS");
      continue;
    }
    if(this.matches(input, "colossus")) {
      this.say("NICE PIECE OF WORK. WOULD BE MORE FUN IF IT COULD MOVE AROUND... WE HAVE PLANS...");
      continue;
    }

  }

}

NPCScript.prototype.jobState = function*() {

  while((yield) !== "job") {
    // The source has no catch-all response in this topic.
  }

  this.say("OH, JOB? I AM THE CHIEF TECHNOMANCER!");
  return this.baseState;

}

NPCScript.prototype.nameState = function*() {

  while((yield) !== "name") {
    // The source has no catch-all response in this topic.
  }

  this.say("I AM TALPHION SPARKBENDER, SON OF THE MACHINE, FROM THE SAVAGE AXES.");
  return this.baseState;

}

NPCScript.prototype.kazordoonState = function*() {

  while((yield) !== "kazordoon") {
    // The source has no catch-all response in this topic.
  }

  this.say("WHOS DOOMED?");

  while((yield) !== "kazordoon") {
    // The source has no catch-all response in this topic.
  }

  this.say("OH, THE CITY? NICE, ISN'T IT?");
  return this.baseState;

}

NPCScript.prototype.dressPatternState = function*({ player }) {

  const ANSWERS = Object.freeze([
    "A PRESS LANTERN? NEVER HEARD ABOUT IT!",
    "CHESS? I DONT PLAY CHESS!",
    "A PATTERN IN THIS MESS?? HEY DON'T INSULT MY MACHINEHALL!",
    "AH YES! I WORKED ON THE DRESS PATTERN FOR THOSE UNIFORMS. STAINLESS TROUSERS, STEAM DRIVEN BOOTS! ANOTHER MARVEL TO BEHOLD! I'LL SEND A COPY TO KEVIN IMEDIATELY!"
  ]);

  for(let answer of ANSWERS) {
    while(!this.matches(yield, "dress pattern")) {
      continue;
    }

    this.say(answer);
  }

  POSTMAN.setMission(player, MISSION.UNIFORMS, UNIFORM.REPORT_TALPHION);

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("NOT NOW! TALKING! STAND IN LINE!.");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("HEY! CAREFUL WHERE YOU STEP!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("HEY! CAREFUL WHERE YOU STEP!");
}

export { NPCScript };
