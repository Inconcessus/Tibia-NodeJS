import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Anerui's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Thank you. Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe you will buy it another time.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ashari ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Asha Thrazi.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Anerui Mourningleaf.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the mistress of the hunt. At this place you may buy the food our hunts provide.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I sell meat and ham.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Watch the sky, it will tell you.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin needs our protection and resources. Of course they will turn on us as soon as they feel strong enough.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is to far away to prove a threat but also is of little help if problems should occur.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("Venore profits greatly from the trade with Ab'Denriel. I see those traders as leeches that suck away our resources.");
      continue;
    }
    if(this.matches(input, "roderick")) {
      this.say("He is our contact person to the thaian kingdom and a necessary evil.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("He would love to be an elf but still is more kind of a pale orc.");
      continue;
    }
    if(this.matches(input, "hunter")) {
      this.say("Hunters live a life of freedom and closeness to nature, unlike a simple farmer or bugherder.");
      continue;
    }
    if(this.matches(input, "hunt") || this.matches(input, "game") || this.matches(input, "prey")) {
      this.say("Hunting is an art, practiced too often by diletantes. Every fool with a bow or a spear considers himself a hunter.");
      continue;
    }
    if(this.matches(input, "forest")) {
      this.say("The forests are the gardens of life. Nature provides enough for everyone's need, but not enough for everyone's greed.");
      continue;
    }
    if(this.matches(input, "nature")) {
      this.say("Nature is not a friend but an unforgiving teacher, and the lessons we have to learn are endless.");
      continue;
    }
    if(this.matches(input, "teacher")) {
      this.say("Most lessons nature teaches are about life and death.");
      continue;
    }
    if(this.matches(input, "life") || this.matches(input, "death")) {
      this.say("Life and death are significant parts of the balance.");
      continue;
    }
    if(this.matches(input, "balance")) {
      this.say("The balance of nature, of course. It's everywhere, so don't ask but observe and learn.");
      continue;
    }
    if(this.matches(input, "bugherder")) {
      this.say("Well, a person who herds bugs of course.");
      continue;
    }
    if(this.matches(input, "bugs")) {
      this.say("The bugs provide us with chitin for equipment, bugmilk, and bugmeat.");
      continue;
    }
    if(this.matches(input, "bugmilk")) {
      this.say("It's delicious. Brasith sells it in his store.");
      continue;
    }
    if(this.matches(input, "bow") || this.matches(input, "arrow") || this.matches(input, "spear")) {
      this.say("Bow, arrow, and spear are the hunters' best friends. In the northeast of the town one of us may sell such tools.");
      continue;
    }
    if(this.matches(input, "elf") || this.matches(input, "elves")) {
      this.say("That is the race to which I belong.");
      continue;
    }
    if(this.matches(input, "dwarf")) {
      this.say("I will never understand these little people of the mountains.");
      continue;
    }
    if(this.matches(input, "human")) {
      this.say("The humans are a loud and ugly race. They lack any grace and are more kin to the orcs then to us.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("I despise their presence in our town, but it may be a necessary evil.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("The magic they wield is all that matters to them.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("The Kuridai are too agressive not only to people but also to the enviroment. They lack any understanding of the balance that we know as nature.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("We try to live in harmony with the forces of nature, may they be living or unliving.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("The Abdaisim are our brothers and sisters in spirit. We stay in contact with them, exchanging news and items.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("If they ever existed they are gone now.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("The defiler. I will not talk about him.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("I guess it's a human god for the human sight of nature. I have not much knowledge of this entity.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "food")) {
      this.say("I sell meat and ham.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
