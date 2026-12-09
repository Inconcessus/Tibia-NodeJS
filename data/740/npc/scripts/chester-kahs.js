import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

const ITEM_ID = Object.freeze({
  LIFE_CRYSTAL: 2177,
  LIFE_RING: 2168
});

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Chester Kahs's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say("Salutations, stranger.");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Take care out there!");
}

NPCScript.prototype.baseState = function*() {

  while(true) {

    let input = yield;

    if(this.matches(input, "gamel", "rebel")) {
      this.say("Are you saying that Gamel is a member of the rebellion?");
      return this.rebellionState;
    }
    if(this.matches(input, "heal")) {
      this.say("Do you need the healing now?");
      return this.healingState;
    }
    if(this.matches(input, "news")) {
      this.say("Sorry, almost news that are a little interesting are confidential.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I am troubled by all the mysteries out there.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I am no tradesman, sorry.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("King Tibianus III is our leader and my direct superior.");
      continue;
    }
    if(this.matches(input, "superior")) {
      this.say("I report directly to the king himself.");
      continue;
    }
    if(this.matches(input, "report")) {
      this.say("My reports are confidential and for the ears and eyes of the king only.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the head of the TBI.");
      continue;
    }
    if(this.matches(input, "tbi")) {
      this.say("The Tibian Bureau of Investigation, the secret service of His Royal Highness.");
      continue;
    }
    if(this.matches(input, "investigation") || this.matches(input, "bureau")) {
      this.say("We collect information about people and incidents.");
      continue;
    }
    if(this.matches(input, "people")) {
      this.say("We know much about the citizens and some other people.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("I only can give you some official information about our citizens. About whom do you wish to talk?");
      continue;
    }
    if(this.matches(input, "incident")) {
      this.say("There are things that must be kept secret.");
      continue;
    }
    // "secret police" before "secret", which would otherwise shadow it
    if(this.matches(input, "secret", "police")) {
      this.say("Are you joking? What's secret in Tibia at all?");
      continue;
    }
    if(this.matches(input, "secret")) {
      this.say("Certain information is not for the eyes and ears of everyone. Please understand that.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Our army might be infested with spies already.");
      continue;
    }
    if(this.matches(input, "spies")) {
      this.say("Polymorphed Minotaurs, shapechanging demons, possessed innocents ... who can tell for sure.");
      continue;
    }
    // "red guard" and "silver guard" before "guard", which would otherwise shadow them
    if(this.matches(input, "red", "guard")) {
      this.say("They are at my command now and then ... but it's a mistake to rely on anyone except yourself.");
      continue;
    }
    if(this.matches(input, "silver", "guard")) {
      this.say("The king's best. But is the best good enough to fight what stalks the nights?");
      continue;
    }
    if(this.matches(input, "guard")) {
      this.say("I think we can't trust the guards anymore.");
      continue;
    }
    if(this.matches(input, "trust")) {
      this.say("Too many possibilities to become a servant of darkness to trust ANYONE!");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The castle isn't safe! I warned them of the entrance to the dungeons, but no one is litstening. How many people have to die before they do something about that?");
      continue;
    }
    if(this.matches(input, "dogs", "of", "war")) {
      this.say("Even they can't stop a handful of demons.");
      continue;
    }
    if(this.matches(input, "city")) {
      this.say("The city is open to almost everyone. That literally opens doors for all kinds of criminals and fiends.");
      continue;
    }
    if(this.matches(input, "criminal")) {
      this.say("There are so many murderers and thiefs out there that I wonder if there is some greater force of evil subtly encouraging that.");
      continue;
    }
    if(this.matches(input, "fiend")) {
      this.say("Not everything that walks our streets is human ... or even living.");
      continue;
    }
    if(this.matches(input, "stutch") || this.matches(input, "harsky")) {
      this.say("He is one of the few people I can trust.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("He isn't the fool he pretends to be. So to what is he up to?");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("I say it was a mistake to rely on a single person for such vital services but having those venoreans here is even worse.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("A man too concerned about profit to be trustworthy. This kind of man sells his soul to the highest bidder. It's just a question if he has done it already or will do it soon.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("Have you noticed how easy it would be to poison his supplies and kill a great deal of people with ease?");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("Something happened to him that snapped his mind. Can we be sure what more might have happened to him unnoticed?");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("At least you KNOW that you have to expect only evilness from this guy and that's the best one can say about him.");
      continue;
    }
    if(this.matches(input, "gods")) {
      this.say("We are just the pawns of the gods. The best we can expect is that our play amuses them enough to keep their interest in us so we might live a day or two longer.");
      continue;
    }
    if(this.matches(input, "lynda")) {
      this.say("She puts her trust in the help of beings she can't comprehend. Think by yourself if that's clever.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("A peaceful man. But in our days peace is just an illusion. We are surrounded by enemies and dangers.");
      continue;
    }
    if(this.matches(input, "enemy") || this.matches(input, "enemies")) {
      this.say("The people of the northern city, the minotaurs, the followers of Zathroth, the demons, and countless others!");
      continue;
    }
    if(this.matches(input, "danger")) {
      this.say("Danger is common like day and night for a Tibian, who keeps his eyes open.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Monsters lurk in each corner of the dungeons, which spread beneath us, breeding in the shadows and plotting to destroy us all.");
      continue;
    }
    // "berfasmur is ferumbras" before "ferumbras", which would otherwise shadow it
    if(this.matches(input, "berfasmur", "is", "ferumbras")) {
      this.say("Yes, thats what I figured out, too. Just one of his disguises.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Some say he's the avatar of Zathroth himself, but perhaps the truth about him is even darker then the worst rumours can imagine.");
      continue;
    }
    if(this.matches(input, "demon")) {
      this.say("They say there are just two of them in the underground ruins! These damned fools! There are dozens of them! And the two they already saw are only some of the weakest of demonkind!");
      continue;
    }
    if(this.matches(input, "underground", "ruin")) {
      this.say("We have no clue what happened to the civilization that once dwelled underground, but their complete extinction should be a warning for us!");
      continue;
    }
    if(this.matches(input, "mcronald")) {
      this.say("Have you ever wondered what these caves under their farm are good for? And have you noticed how many adventurers go down there and never return? Well, think about it!");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("I don't know where they got their secret spells in the first place, nor did most of them know ... If I were a sorcerer that would be a fact to give me nightmares.");
      continue;
    }
    if(this.matches(input, "knight")) {
      this.say("It's too easy to become a knight. They take almost everyone. And if you look in the streets you can see what happens if you give training and a flashy title to almost everyone.");
      continue;
    }
    if(this.matches(input, "paladin")) {
      this.say("They should be noble warriors, but does it take bravery to shoot someone from a certain distance? The former paladins were virtuous heroes, the ones you meet today are just simple treasure hunters.");
      continue;
    }
    if(this.matches(input, "druid")) {
      this.say("It is said that druids are preservers of life and good aligned, but let me ask you if it's so 'good' to sell runes to the highest bidder, no matter who that might be? I think you get the point!");
      continue;
    }
    if(this.matches(input, "truth")) {
      this.say("The dungeons are full of hideous monsters, unnamed terrors, unsolved riddles ... and maybe some answers. Believe me! The truth is down there ... somewhere!");
      continue;
    }
    if(this.matches(input, "ruthless", "seven")) {
      this.say("We know little about them. But even that gives me nightmares! But it's your lucky day, since this information is confidential, and so it can't bother you.");
      continue;
    }
    if(this.matches(input, "aruda")) {
      this.say("This woman is a clever thief, so watch out when you are talking to her.");
      continue;
    }
    if(this.matches(input, "partos")) {
      this.say("This criminal was wanted for many crimes. At last he got caught and put to jail.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("We are surrounded by myths, living and dead. How can someone doubt that there IS something like Excalibug somewhere?");
      continue;
    }
    if(this.matches(input, "necromant", "nectar")) {
      this.say("Followers of evil are investigating about that, though I guess even they don't know what it's good for. Perhaps just a myth of evil.");
      continue;
    }
    if(this.matches(input, "rebellion")) {
      this.say("I have far too few information about the rebellion, but we suspect the followers of Zathroth behind it.");
      continue;
    }
    if(this.matches(input, "berfasmur")) {
      this.say("Strange name, isn't it? Play around with the letters and you are in for a surprise.");
      continue;
    }

  }

}

NPCScript.prototype.rebellionState = function*() {

  if(!this.isConfirmation(yield)) {
    this.say("Then don't bother me with that. I am a busy man.");
    return this.baseState;
  }

  this.say("Do you know what his plans are about?");
  return this.rebellionPlanState;

}

NPCScript.prototype.rebellionPlanState = function*() {

  while(true) {
    if(this.matches(yield, "magic", "crystal", "lugri", "deathcurse")) {
      this.say("That is terrible! Will you give me the crystal?");
      return this.crystalState;
    }

    this.say("Tell me precisely what he asked you to do! What, to whom, and what for! It's important!");
  }

}

NPCScript.prototype.crystalState = function*({ player }) {

  while(true) {
    switch(yield) {
      case "no":
        this.say("Traitor!");
        gameServer.world.exchangeSystem.takeItems(player, ITEM_ID.LIFE_CRYSTAL, 1);
        gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.EXPLOSIONHIT);
        gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);
        this.applyCondition(player, new Condition(CONST.CONDITION.BURN, 25, 9000));
        return;
      case "yes":
        if(!gameServer.world.exchangeSystem.takeItems(player, ITEM_ID.LIFE_CRYSTAL, 1)) {
          this.say("Sorry, you have none.");
          return this.baseState;
        }

        gameServer.world.exchangeSystem.giveItems(player, ITEM_ID.LIFE_RING, 1);
        this.say("Thank you! Take this ring. If you ever need a healing, come, bring the scroll, and ask me to 'heal'.");
        return this.baseState;
    }
  }

}

NPCScript.prototype.healingState = function*({ player }) {

  while(true) {
    switch(yield) {
      case "no":
        this.say("As you whish.");
        return this.baseState;
      case "yes":
        if(!gameServer.world.exchangeSystem.takeItems(player, ITEM_ID.LIFE_RING, 1)) {
          this.say("Sorry, you are not worthy!");
          return this.baseState;
        }

        player.setHealth(1000, this.npc);
        gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
        this.say("So be healed!");
        return this.baseState;
    }
  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry, I am very busy ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
