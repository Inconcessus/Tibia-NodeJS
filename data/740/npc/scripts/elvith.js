import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Elvith's lightweight conversation script.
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
      this.say("I am Elvith Rollingstone.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell musical instruments of many kinds.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time has its own song. Close your eyes and listen to the symphony of the seasons.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin is a city that thrives for a harmony it can never achive.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I heared about Thais and id did not sound like a place I'd want to visit.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("By all what I heared this city is not only built into a swamp but its a swamp of intrigue and corruption itself.");
      continue;
    }
    if(this.matches(input, "roderick")) {
      this.say("This man trys too hard not to offend someone.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("He appreciates my music and allthough he is loud and clumsy as all humans it seems not everything is lost.");
      continue;
    }
    if(this.matches(input, "music")) {
      this.say("Music is an attempt to condensate emotions in harmonies and save them for the times to come.");
      continue;
    }
    if(this.matches(input, "elven", "poetry") || this.matches(input, "song", "forest")) {
      this.say("Sorry, I have no issue of this book left.");
      continue;
    }
    if(this.matches(input, "harmonies") || this.matches(input, "melodies") || this.matches(input, "harmony") || this.matches(input, "melody") || this.matches(input, "song")) {
      this.say("Everything is a song. Life, death, history ... everything. To listen to the song of something is the first step to understand it.");
      continue;
    }
    if(this.matches(input, "sing")) {
      this.say("Sorry, but there is a melody in my heart that wants to be born. I would loose it before by singing right now.");
      continue;
    }
    if(this.matches(input, "elf") || this.matches(input, "elves")) {
      this.say("We are the most graceful of all races. We feel the music of the universe in our hearts and souls.");
      continue;
    }
    if(this.matches(input, "dwarf")) {
      this.say("They could at least use their picks and hammers with more rythm.");
      continue;
    }
    if(this.matches(input, "human")) {
      this.say("They are too loud and don't even understand the concept of a melody.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("I went down to the mines and tried to lighten up their spirit, the foolish creatures did not listen to my songs, though.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("The Cenath think they know the 'art' but the only true art is the music.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("They could dig some halls for a big musical event, but they won't listen to me about that matter.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("The other deraisim are too much concerned with mastering the nature so they don't listen to its music anymore.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("The wanderers have no patience. You need patience and passion to create and to enjoy music.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("I bet they were great musicians.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Only humans made songs about him and his evil deeds.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("That is some god the humans worship. Our pople are not interested in this gods anymore.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("There are too many songs about that weapon to retell them all. Most of them are human and therefore quite crude anyways.");
      continue;
    }
    if(this.matches(input, "spell") || this.matches(input, "magic")) {
      this.say("Sorry, I don't feel like teaching magic today.");
      continue;
    }
    if(this.matches(input, "hellsgate")) {
      this.say("For the worst of crimes the criminals are cast into hellgate. Its said noone can return from there. Since it is not forbidden to enter hellgate you might convince Elathriel to grant you entrance.");
      continue;
    }
    if(this.matches(input, "elathriel")) {
      this.say("He is a kuridai and the local Az'irel. Something like the head of the human townsguards.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "instrument")) {
      this.say("I sell lyres, lutes, drums, and simple fanfares.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
