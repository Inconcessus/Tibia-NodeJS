import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Promotion } from "#npc/npc-trait-promotion.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes King Tibianus's lightweight conversation script.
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
  this.say(`Good bye, ${player.getName()}!`);
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("It's hard to believe that you don't know your own king!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am your sovereign, King Tibianus III, and it's my duty to provide justice and guidance for my subjects.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Visit Quentin, the monk, for help.");
      continue;
    }
    if(this.matches(input, "promotion")) {
      return this.promotionState;
    }
    if(this.matches(input, "justice")) {
      this.say("I try my best to be just and fair to our citizens. The army and the TBI are a great help for fulfilling this duty.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("The latest news are usually brought to our magnificent town by brave adventurers. They spread tales of their journeys at Frodo's tavern.");
      continue;
    }
    if(this.matches(input, "tibia") || this.matches(input, "land")) {
      this.say("Soon the whole land will be ruled by me once again!");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Thank you, I'm fine.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("Rain Castle is my home.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("Sell? Sell what? My kingdom isn't for sale!");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("Honor the gods and pay your taxes.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("Please ask a priest about the gods.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("The citizens of Tibia are my subjects. Ask the old monk Quentin to learn more about them.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("He is a skilled blacksmith and a loyal subject.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("He is the owner of Frodo's Hut and a faithful tax-payer.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He was once one of Tibia's greatest fighters. Now he is selling equipment.");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("He was once my greatest general. Now he is very old and senile but we entrusted him with work for the Royal Tibia Mail.");
      continue;
    }
    if(this.matches(input, "harkath") || this.matches(input, "bloodblade") || this.matches(input, "general")) {
      this.say("Harkath Bloodblade is the general of our glorious army.");
      continue;
    }
    if(this.matches(input, "noodles") || this.matches(input, "treasure")) {
      this.say("The royal poodle Noodles is my greatest treasure!");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He is a follower of the evil god Zathroth and responsible for many attacks on us. Kill him on sight!");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("He is my royal jester and cheers me up now and then.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Go and hunt them! For king and country!");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "mission")) {
      this.say("I will call for heroes as soon as the need arises again and then reward them appropriately.");
      continue;
    }
    if(this.matches(input, "tax", "collector")) {
      this.say("He has been lazy lately. I bet you have not payed any taxes at all.");
      continue;
    }
    if(this.matches(input, "gold") || this.matches(input, "money") || this.matches(input, "tax")) {
      this.say("To pay your taxes, visit the royal tax collector.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("What a disgusting topic!");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Dungeons are no places for kings.");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("Feel free to buy it in our town's fine shops.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Ask the royal cook for some food.");
      continue;
    }
    if(this.matches(input, "time") || this.matches(input, "heroes") || this.matches(input, "hero") || this.matches(input, "adventurer")) {
      this.say("It's a time for heroes, that's for sure!");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("I am the king, so mind your words!");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Ask the soldiers about that topic.");
      continue;
    }
    if(this.matches(input, "enemy") || this.matches(input, "enemies")) {
      this.say("Our enemies are numerous. The evil minotaurs, Ferumbras, and the renegade city of Carlin to the north are just some of them.");
      continue;
    }
    if(this.matches(input, "city", "north") || this.matches(input, "carlin")) {
      this.say("They dare to reject my reign over the whole continent!");
      continue;
    }
    if(this.matches(input, "thais") || this.matches(input, "city")) {
      this.say("Our beloved city has some fine shops, guildhouses, and a modern system of sewers.");
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("Visit the shops of our merchants and craftsmen.");
      continue;
    }
    if(this.matches(input, "merchant") || this.matches(input, "craftsmen")) {
      this.say("Ask around about them.");
      continue;
    }
    if(this.matches(input, "guild")) {
      this.say("The four major guilds are the knights, the paladins, the druids, and the sorcerers.");
      continue;
    }
    if(this.matches(input, "minotaur")) {
      this.say("Vile monsters, but I must admit they are strong and sometimes even cunning ... in their own bestial way.");
      continue;
    }
    if(this.matches(input, "paladin") || this.matches(input, "elane")) {
      this.say("The paladins are great protectors for Thais.");
      continue;
    }
    if(this.matches(input, "knight") || this.matches(input, "gregor")) {
      this.say("The brave knights are necessary for human survival in Thais.");
      continue;
    }
    if(this.matches(input, "sorcerer") || this.matches(input, "muriel")) {
      this.say("The magic of the sorcerers is a powerful tool to smite our enemies.");
      continue;
    }
    if(this.matches(input, "druid") || this.matches(input, "marvik")) {
      this.say("We need the druidic healing powers to fight evil.");
      continue;
    }
    if(this.matches(input, "good")) {
      this.say("The forces of good are hard pressed in these dark times.");
      continue;
    }
    if(this.matches(input, "evil")) {
      this.say("We need all strength we can muster to smite evil!");
      continue;
    }
    if(this.matches(input, "order")) {
      this.say("We need order to survive!");
      continue;
    }
    if(this.matches(input, "chaos")) {
      this.say("Chaos arises from selfishness, and that's its weakness.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("It's the sword of the kings. If you could return this weapon to me I would reward you beyond your dreams.");
      continue;
    }
    if(this.matches(input, "reward")) {
      this.say("Well, if you want a reward, go on a quest to bring me Excalibug!");
      continue;
    }
    if(this.matches(input, "chester")) {
      this.say("A very competent person. A little nervous but very competent.");
      continue;
    }
    if(this.matches(input, "tbi")) {
      this.say("This organisation is important in holding our enemies in check. Its headquarter is located in the bastion in the northwall.");
      continue;
    }
    if(this.matches(input, "eremo")) {
      this.say("It is said that he lives on a small island near Edron. Maybe the people there know more about him.");
      continue;
    }

  }

}

NPCScript.prototype.onIdle = function(player) {
  this.say("What a lack of manners!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("What a lack of manners!");
}

export { NPCScript };
