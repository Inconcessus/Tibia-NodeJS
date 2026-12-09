import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { PostOfficeClerk } from "#npc/npc-trait-postman.js";
import { MEASUREMENTS, POSTMAN, RANK } from "#data/player-storage/quests/postman.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Wally's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: post-office information and stationery sales
Object.assign(NPCScript.prototype, PostOfficeClerk.prototype);

NPCScript.prototype.onFocus = function() {
  this.say("Be greeted, traveller.");
}

NPCScript.prototype.onDefocus = function() {
  this.say("It was a pleasure to help you.");
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {
    let input = yield;

    let stationery = this.postOfficeStationeryState(input);

    if(stationery !== null) {
      return stationery;
    }

    if(this.matches(input, "mission")) {
      this.say("Ask Mr. Postner about your current missions.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I'm Wally the post officer.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am working here at the post office for Kevin.");
      continue;
    }
    if(this.matches(input, "kevin")) {
      this.say("Oh, our boss is upstairs. Better only disturb him with important issues though.");
      continue;
    }
    if(this.matches(input, "postner")) {
      this.say("Oh, our boss is upstairs. Better only disturb him with important issues though.");
      continue;
    }
    if(this.matches(input, "postmasters", "guild")) {
      this.say("We are an organization of importance for the whole of Tibia. Even kings tremble before our might.");
      continue;
    }
    if(this.matches(input, "join")) {
      this.say("You have to talk with the exalted archpostman Kevin Postner if you want to join our prestigeous guild.");
      continue;
    }
    if(this.matches(input, "markwin")) {
      this.say("This minotaur is quite moody. Better make sure not to anger him. He's likely to call for his guards as soon as he notices a stranger, so you are on tough luck if you ever find him.");
      continue;
    }
    if(this.matches(input, "santa", "claus")) {
      this.say("This old whitebeard lives on some hill on the western coast of Vega as far as I know.");
      continue;
    }
    if(this.matches(input, "uniform")) {
      if(POSTMAN.getMeasurements(player) >= MEASUREMENTS.COMPLETE) {
        this.say("Oh thank you, this new uniform I just got suits me well!");
      } else {
        this.say("We could badly need new uniforms.");
      }
      continue;
    }
    if(this.matches(input, "waldo")) {
      if(POSTMAN.getAvailableRank(player) < RANK.SPECIAL_OPERATIONS) {
        this.say("Waldo is an explorer. We allways feared he might one day take a risk too great for him. I hope he is ok though.");
      } else {
        this.say("To hear about Waldos death strikes my heart with grief. We did not only loose our greatest explorer but a dear friend.");
      }
      continue;
    }
    if(this.matches(input, "mail")) {
      this.say("Our mail system is unique! And everyone can use it. Do you want to know more about it?");
      return this.postOfficeMailState;
    }
    if(this.matches(input, "depot")) {
      this.say("The depots are very easy to use. Just step in front of them and you will find your items in them. They are free for all tibian citizens.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling letters and parcels.");
      continue;
    }
    if(this.matches(input, "brassacres")) {
      this.say("This guy might be hard to find. Hes likely disguising himself. If you see someone suspicious, try to ask other people who are around about him. That might give you some clue.");
      continue;
    }
    if(this.matches(input, "ben")) {
      this.say("Old Ben lost some of his marbles in some battle long ago. He is still a quite capable postman though ... on second thought thats some disturbing fact.");
      continue;
    }
    if(this.matches(input, "lokur")) {
      this.say("Dwarfs make quite good postmen. They are stubborn, strong and ... sturdy. Its a waste that he prefers a job behind the counter.");
      continue;
    }
    if(this.matches(input, "dove")) {
      this.say("Dove is as good as a dozend pigeons. He He He.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("This Olrik was made postman only for convenience. He is quite aware that his attitude and affiliation with the thaian government makes it impossible for him to rise in rank. This leads only to him behaving even worse tough.");
      continue;
    }
    if(this.matches(input, "liane")) {
      this.say("Although I never met her in person we became penpals over the time.");
      continue;
    }
    if(this.matches(input, "wally")) {
      this.say("Yes, thats me, Wally!");
      continue;
    }
    if(this.matches(input, "advancement")) {
      this.say("The exalted archpostman Kevin Postner alone decides about advancement of our members. All ranks come with certain privileges.");
      continue;
    }
    if(this.matches(input, "privileges")) {
      this.say("Our privileges are top secret, other people envy us enough already for beeing members in this splendid guild.");
      continue;
    }
    if(this.matches(input, "dress", "pattern")) {
      this.say("I vaguely remember the last dress pattern of our uniforms was dependend on certain key elements. It had some technical gadgets, a special smell and was uniquely colored.");
      continue;
    }
    if(this.matches(input, "crowbar")) {
      this.say("Most general stores should sell crowbars. I think the store in Edron sells some for instance.");
      continue;
    }
    if(this.matches(input, "hint")) {
      this.say("I can't help you much with your missions. Of course we tell you everything we know and do't make our missions needlesly difficult.");
      continue;
    }
    if(this.matches(input, "headquarter")) {
      this.say("Its humble and practical. Considering we have bases all over the known world we don't need a bigger base anyways. On the other hand Mr. Postner is dreaming about a postman academy now and then.");
      continue;
    }
    if(this.matches(input, "bones")) {
      this.say("If I would be looking for bones I'd inspect some skeletons ... If I weren't so affraid of them that is.");
      continue;
    }
    if(this.matches(input, "banana", "skin")) {
      this.say("Uh? How disgusting. Look for this rubbish in some places where waste is dumped .. and don't ever tell me what you need it for.");
      continue;
    }
    if(this.matches(input, "fur")) {
      this.say("As far as I heard some of the minor orcs carry a pice of fur as a fetish or lucky charm with them.");
      continue;
    }
    if(this.matches(input, "moldy", "cheese")) {
      this.say("What a disgusting taste you have. Like those Goblins who carry this stuff with them.");
      continue;
    }
    if(this.matches(input, "noodles")) {
      this.say("This dog is his majestys most priced possesion and heavily guarded. Anger the dog and you anger the king.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("One of the oldest holdings of humanity that still exist and the heart of the biggest kingdom in the known world.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin is an upcoming power in theese days. Albeit its ambitions it still dwarfs the old kingdom of thais in power and influence.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("I think no longer is king Tibianus reigning this city, nor are the merchants ruling it, regardless what they might think. The true monarch before whom all there bow is the money.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("I gues Edron isn't the source of wealth and rescources as the thaians hoped. The defection of those knights did cause the expansion and exploitation there to an halt.");
      continue;
    }
    if(this.matches(input, "defection")) {
      this.say("I know nothing special about that story. I only heared that a good part of the knightly order the king sent there succumbed to their lust for wealth and power and turned against their swordbrethren.");
      continue;
    }
    if(this.matches(input, "darama") || this.matches(input, "darashia")) {
      this.say("A far away place with strange customs and an even stranger philosophy. One day I might travel there to see it on my own.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel") || this.matches(input, "elf") || this.matches(input, "elven")) {
      this.say("Elven volunteers for becoming a postofficer are quite rare. We had to rely on a human living there to ensure our postsystems function. Most elvish members of the guild prefer to work as courriers.");
      continue;
    }
    if(this.matches(input, "dwarf") || this.matches(input, "dwarves") || this.matches(input, "dwarfs") || this.matches(input, "kazordoon")) {
      this.say("The city of the dwarfs is a bit hidden and new postoficers often get lost while looking for it. Just look for a hidden passage to a western valley in the mountaion called the big old one.");
      continue;
    }
    if(this.matches(input, "big", "old", "one")) {
      this.say("Its a huge Mountain, north of here, just across the river.");
      continue;
    }
    if(this.matches(input, "posthorn")) {
      this.say("A posthorn is a postmens bride ... or a postwomans husband. The only true friend a lonly postofficer has in the foregin lands and dangerous places he has to visit.");
      continue;
    }
    if(this.matches(input, "cap")) {
      this.say("A cap is what shows you are a postofficer. But your heart and your state of mind are what you makes a postofficer.");
      continue;
    }
    if(this.matches(input, "mailbox")) {
      this.say("Our mailboxes are quite reliable but know and then one has to be fixed. Especually in the more rough climates.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Please wait in line.");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("How rude!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("How rude!");
}

export { NPCScript };
