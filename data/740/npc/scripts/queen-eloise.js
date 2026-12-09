import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Promotion } from "#npc/npc-trait-promotion.js";
import { MISSION, POSTMAN, UNIFORM } from "#data/player-storage/quests/postman.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Queen Eloise's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: vocation promotion
Object.assign(NPCScript.prototype, Promotion.prototype);

NPCScript.prototype.onFocus = function() {
  this.say("I greet thee, my loyal subject.");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Farewell, ${player.getName()}!`);
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {
    let input = yield;

    if(this.matches(input, "uniform") || this.matches(input, "uniforms")) {
      if(POSTMAN.getMission(context.player, MISSION.UNIFORMS) === UNIFORM.ASK_ELOISE) {
        this.say("I remember about those uniforms, they had a camouflage inlay so they could be worn the inside out too. I will send some colorsamples via mail to Mr. Postner.");
        POSTMAN.setMission(context.player, MISSION.UNIFORMS, UNIFORM.REPORT_ELOISE);
      } else {
        this.say("The uniforms of our guards and soldiers are of unparraleled quality of course.");
      }
      continue;
    }

    if(this.matches(input, "name")) {
      this.say("I am Queen Eloise. For you it's 'My Queen' or 'Your Majesty', of course.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am Queen Eloise. It is my duty to reign over this marvellous city and the lands of the north.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Visit the church or the townguards for help.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say(context.player.getSex().isFemale()
        ? "I beg you pardon? A queen that sells things? Be serious!"
        : "Sell? Your question shows that you are a typical member of your gender!");
      continue;
    }
    if(this.matches(input, "promotion")) {
      return this.promotionState;
    }
    if(this.matches(input, "justice")) {
      this.say("We women try to bring justice and wisdom to all, even to males.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I don't care about gossip like a simpleminded male would do.");
      continue;
    }
    if(this.matches(input, "tibia") || this.matches(input, "land")) {
      this.say("Soon the whole land will be ruled by women at last!");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Thank you, I'm fine.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("It's my humble domain.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("We honor the gods of good in our fair city, especially Crunor, of course.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("All citizens of Carlin are my subjects. I see them more as my childs, though, epecially the male population.");
      continue;
    }
    if(this.matches(input, "noodles")) {
      this.say("This beast scared my cat away on my last diplomatic mission in this filthy town.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He is the scourge of the whole continent!");
      continue;
    }
    if(this.matches(input, "treasure")) {
      this.say("The royal treasure is hidden beyond the grasps of any thieves by magical means.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Go and hunt them! For queen and country!");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "mission")) {
      this.say("I will call for heroes as soon as the need arises again.");
      continue;
    }
    if(this.matches(input, "tax", "collector")) {
      this.say("The taxes in Carlin are not high, more a symbol than a sacrifice.");
      continue;
    }
    if(this.matches(input, "gold") || this.matches(input, "money") || this.matches(input, "tax")) {
      this.say("Our city is rich and prospering.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("I don't want to talk about 'sewers'.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Dungeons are places where males crawl around and look for trouble.");
      continue;
    }
    if(this.matches(input, "equipment") || this.matches(input, "food")) {
      this.say("Feel free to visit our town's magnificent shops.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Don't worry about time in the presence of your Queen.");
      continue;
    }
    if(this.matches(input, "hero") || this.matches(input, "adventurer")) {
      this.say("We need the assistance of heroes now and then. Even males prove useful now and then.");
      continue;
    }
    if(this.matches(input, "queen")) {
      this.say("I am the Queen, the only rightful ruler on the continent!");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Ask one of the soldiers about that.");
      continue;
    }
    if(this.matches(input, "enemy") || this.matches(input, "enemies")) {
      this.say("Our enemies are numerous. We have to fight vile monsters and have to watch this silly king in the south carefully.");
      continue;
    }
    if(this.matches(input, "thais") || this.matches(input, "city", "south")) {
      this.say("They dare to reject my reign over them!");
      continue;
    }
    if(this.matches(input, "carlin") || this.matches(input, "city")) {
      this.say("Isn't our city marvellous? Have you noticed the lovely gardens on the roofs?");
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("My subjects maintain many fine shops. Go and have a look at their wares.");
      continue;
    }
    if(this.matches(input, "merchant") || this.matches(input, "craftsmen")) {
      this.say("Ask around about them.");
      continue;
    }
    if(this.matches(input, "guild")) {
      this.say("The four major guilds are the Knights, the Paladins, the Druids, and the Sorcerers.");
      continue;
    }
    if(this.matches(input, "minotaur")) {
      this.say("They havn't troubled our city lately. I guess, they fear the wrath of our druids.");
      continue;
    }
    if(this.matches(input, "paladin") || this.matches(input, "legola")) {
      this.say("The paladins are great hunters.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("It's a shame that the High Paladin does not reside in Carlin.");
      continue;
    }
    if(this.matches(input, "knight") || this.matches(input, "trisha")) {
      this.say("The knights of Carlin are the bravest.");
      continue;
    }
    if(this.matches(input, "sorceror") || this.matches(input, "lea")) {
      this.say("The sorcerers have a small isle for their guild. So if they blow something up it does not burn the whole city to ruins.");
      continue;
    }
    if(this.matches(input, "druid") || this.matches(input, "padreia")) {
      this.say("The druids of Carlin are our protectors and advisors. Their powers provide us with wealth and food.");
      continue;
    }
    if(this.matches(input, "good")) {
      this.say("Carlin is a center of the forces of good, of course.");
      continue;
    }
    if(this.matches(input, "evil")) {
      this.say("The forces of evil have a firm grip on this puny city to the south.");
      continue;
    }
    if(this.matches(input, "order")) {
      this.say("The order, Crunor gives the world, is essential for survival.");
      continue;
    }
    if(this.matches(input, "chaos")) {
      this.say("Chaos is common in the southern regions, where they allow a man to reign over a realm.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("A mans tale ... that means 'nonsense', of course.");
      continue;
    }
    if(this.matches(input, "reward")) {
      this.say("If you want a reward, go and bring me something this silly King Tibianus wants dearly!");
      continue;
    }
    if(this.matches(input, "tbi")) {
      this.say("A dusgusting organisation, which could be only created by men.");
      continue;
    }
    if(this.matches(input, "eremo")) {
      this.say("It is said that he lives on a small island near Edron. Maybe the people there know more about him.");
      continue;
    }

  }

}

NPCScript.prototype.onIdle = function(player) {
  this.say(player.getSex().isFemale() ? "What a strange behaviour for a lady!" : "Typical behaviour for males!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say(player.getSex().isFemale() ? "What a strange behaviour for a lady!" : "Typical behaviour for males!");
}

export { NPCScript };
