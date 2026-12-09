import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { MISSION, POSTMAN, UNIFORM } from "#data/player-storage/quests/postman.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Hugo's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Be greeted, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}.`);
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {

    let input = yield;

    if(this.matches(input, "real", "name")) {
      this.say("Uhm, well it's Oscar Savage, but who can become famous, especially as an artist, with a name like that I ask you?");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am known as Hugo Chief.");
      continue;
    }
    if(this.matches(input, "hugo")) {
      this.say("Well it's not my real name. I took it because people think it's scaring and manly. I hate people doubting my manhood for being a tailor, you know.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am tailor and designer extraordinaire.");
      continue;
    }
    if(this.matches(input, "warehouse")) {
      this.say("I would call it a 'wearhouse'.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Sorry, a watch would ruin my stylish outfit.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("He does not care much about us, we don't care much about him. I consider that a fair deal.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I think they should not wear that ugly armor in town. I will see to assure that will be changed soon.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("The ferumbras-bad-ass-fashion is incredibly outdated since years.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I don't care for such fairytales.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is kind of a fashion hell. If there was an award for the most ugly citizens, it would go to Thais.");
      continue;
    }
    if(this.matches(input, "tibia") || this.matches(input, "uglyness") || this.matches(input, "punished")) {
      this.say("A world filled with ugly dressed people needs the skills of a fashion-hero.");
      continue;
    }
    if(this.matches(input, "fashion", "hero")) {
      this.say("One day Captain Catwalk will punish all crimes to fashion and bring all ugly people to justice.");
      continue;
    }
    if(this.matches(input, "captain", "catwalk")) {
      this.say("He's a supermodel! No one knows his secret identity!");
      continue;
    }
    if(this.matches(input, "supermodel")) {
      this.say("A model with incredible superpowers. Do you think they call them supermodels for nothing?");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Women should know better than to hide in ugly armor. Like all followers of ugliness they will be punished one day.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("My newest models are top secret, sorry.");
      continue;
    }
    if(this.matches(input, "tax")) {
      this.say("I don't care about such mundane things like 'taxes'.");
      continue;
    }
    if(this.matches(input, "privilege")) {
      this.say("The city was granted a few privileges by the king. I can't even tell which. They don't affect me that much.");
      continue;
    }
    if(this.matches(input, "gambling")) {
      this.say("I too love to gamble now and then in the Hard Rock tavern.");
      continue;
    }

    if(this.matches(input, "uniform")) {
      if(POSTMAN.getMission(player, MISSION.UNIFORMS) === UNIFORM.ASK_HUGO) {
        this.say("A new uniform for the post officers? I am sorry but my dog ate the last dress pattern we used. You need to supply us with a new dress pattern.");
      } else {
        this.say("I don't get it, what uniforms you are talking about.");
      }
      continue;
    }

    if(!this.matches(input, "dress pattern")) {
      continue;
    }

    let stage = POSTMAN.getMission(player, MISSION.UNIFORMS);

    if(stage === UNIFORM.ASK_HUGO) {
      this.say("It was ... wonderous beyond wildest imaginations! I have no clue where Kevin Postner got it from. Better ask him.");
      POSTMAN.setMission(player, MISSION.UNIFORMS, UNIFORM.ASK_KEVIN_ABOUT_PATTERN);
    } else if(stage > UNIFORM.ASK_HUGO && stage < UNIFORM.ORDER_FROM_HUGO) {
      this.say("I already told you to ask your boss about that issue.");
    } else if(stage === UNIFORM.ORDER_FROM_HUGO) {
      this.say("By the gods of fashion! Didn't it do that I fed the last dress pattern to my poor dog? Will this mocking of all which is taste and fashion never stop?? Ok, ok, you will get those ugly, stinking uniforms and now get lost, fashion terrorist.");
      POSTMAN.setMission(player, MISSION.UNIFORMS, UNIFORM.COMPLETE);
      return null;
    }
  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Perhaps we can chat later, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
