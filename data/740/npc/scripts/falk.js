import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Falk's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: insult handling
Object.assign(NPCScript.prototype, InsultHandler.prototype);

NPCScript.prototype.onFocus = function() {
  this.say("LONG LIVE KING TIBIANUS! Welcome to the isle of Edron!");
}

NPCScript.prototype.onDefocus = function() {
  this.say("LONG LIVE THE KING!");
}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * Every answer of his is a plain keyword: what is left for the script is his temper
   */

  while(true) {
    let input = yield;

    if(this.isInsult(input)) {
      this.punishInsult(player);
      continue;
    }

    if(this.matches(input, "news")) {
      this.say("Sorry, that's confidential.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I'm well prepared for my duty.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("Visit the shopkeepers to buy their fine wares.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "leader")) {
      this.say("LONG LIVE THE KING!");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I'm Lieutenant Falk.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm the Edron harbour guard. I protect Edron castle and inform visitors about this building and Edron itself.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "guard")) {
      this.say("The local army consists only of the Knights of Banor's Blood.");
      continue;
    }
    if(this.matches(input, "battlegroup")) {
      this.say("There are the Dogs of War, the Red Guards, and the Silver Guards.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The Edron castle is the home of many shops, a tavern, a bank, a depot, a post office and the temple of Banor's blood.");
      continue;
    }
    if(this.matches(input, "subject")) {
      this.say("We all live under the benevolent guidance of our king.");
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("The shops are on the eastern side of the castle. Upstairs you'll find a tailor, a blacksmith, and an equipment store.");
      continue;
    }
    if(this.matches(input, "tavern")) {
      this.say("The tavern is called the Horn of Plenty, and it's located upstairs in the southwest corner of the castle.");
      continue;
    }
    if(this.matches(input, "bank")) {
      this.say("You'll find the bank in the southwest of the castle. Look for Ebenizer, you can't miss him.");
      continue;
    }
    if(this.matches(input, "post")) {
      this.say("The post office, run by the lovely Chrystal is in the southwest corner of the castle, near the Royal Bank.");
      continue;
    }
    if(this.matches(input, "temple") || this.matches(input, "citizen")) {
      this.say("The temple can be found underground, in the southeast corner of the castle. There you can become a citizen of Edron");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("The mysterious isle has many secrets and sights outside the castle. The areas of interest are in the west, the southwest, the north, and the northwest.");
      continue;
    }
    if(this.matches(input, "southwest")) {
      this.say("There are rumours of orc buildings in the southeast. They say some daring fellows found a passage to this area in an old cavern beneath the Edron flats.");
      continue;
    }
    if(this.matches(input, "northwest")) {
      this.say("Don't even think about going there. Renegade Knights of Banor's Blood went there to unearth forbidden secrets in an ancient ruin.");
      continue;
    }
    if(this.matches(input, "north")) {
      this.say("In the north, there is an ancient city of cyclopses, called the cyclopolis. They are wary of us, but trade with servants of evil from any known race.");
      continue;
    }
    if(this.matches(input, "west")) {
      this.say("There are rumours of two tribes of minor monsters who battle each other for dominance over the area. Not worth to crawl the sewers to get there.");
      continue;
    }
    if(this.matches(input, "city")) {
      this.say("In the city there is a furniture store and a jeweller. The Noodles Academy and the cemetary are outside.");
      continue;
    }
    if(this.matches(input, "academy")) {
      this.say("The Noodles Academy of the magic arts is in the east of Edron city.");
      continue;
    }
    if(this.matches(input, "cemetary")) {
      this.say("The cemetary is north of the hamlet of Stonehome, which is at the east coast, northeast of Edron city. The cemetary is rumoured to be haunted.");
      continue;
    }
    if(this.matches(input, "work") || this.matches(input, "mission") || this.matches(input, "quest")) {
      this.say("Explore the isle and destroy any enemy forces encountered. The honor shall be your reward.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Can't you see I am busy?!.");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("What a lack of manners!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("What a lack of manners!");
}

export { NPCScript };
