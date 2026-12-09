import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { DJINN_WAR, FACTION } from "#data/player-storage/quests/djinn-war.js";

// The answers he gives in more than one line, in the order the source speaks them
const SEQUENCES = new Map([
  [ "job", [
    "I am a merchant. Though I have not chosen this position for myself I have accepted the task with humility and devotion. ...",
    "If you have the permission of Gabel to trade with me, I can sell you some useful magical equipment."
  ] ],
  [ "trade", [
    "It is my mission to trade items on behalf of our community. ...",
    "Just ask me for my current offers."
  ] ],
  [ "merchant", [
    "It is my mission to trade items on behalf of our community. ...",
    "Just ask me for my current offers."
  ] ],
  [ "gabel", [
    "He is our leader. Not because he desires power or distinction, of course, but because the community needs a guide in spiritual and in worldly matters. ...",
    "He has accepted this burden with the modesty that is required of a true follower of Daraman."
  ] ],
  [ "djinn", [
    "That is my race. I like to compare it to iron. It has the potential to be forged into the finest steel, but it does need a lot of work and devotion. ...",
    "Without that it is nothing but worthless scrap metal. Like our master said in the scriptures: Forge thyself! Be a blade of the true creed! (Book VI, chapter 14, verses 3 and 4)."
  ] ],
  [ "ashta'daramai", [
    "This is the name of the humble abode you are currently visiting. After Daraman had shown him the true way Gabel decided to tear down his former palace and to erect the present structure. ...",
    "Its name is meant as a tribute to the invaluable service Daraman has done to our race."
  ] ],
  [ "human", [
    "Back in the dark days we used to be enemies, the humans and us. But then a human came and radically changed the way we see things. ...",
    "He taught us to see your race as brothers. Of course... of course we still have lessons to learn, I suppose."
  ] ],
  [ "zathroth", [
    "An evil, evil god. He was the creator of my race, but he rejected us because we were not evil enough and far too independent to his taste. For this reason the djinn do not worship him anymore, not even those depraved efreet. ...",
    "It is difficult, you know. We djinn had to learn to find our own way, to create a destiny of our own. And although we are not evil by nature the fact that we were created by this fiend was lying like a curse on us. ...",
    "For a long time we walked in darkness, filled with hate of ourselves and of all creation. But then everything changed. A human came and made us realise how blind we were. ...",
    "Praise the gods who have spoken to us through Daraman! That human taught us how we could overcome our grim heritage and heal the scars that marred our souls. Humility and asceticism are the keys to a fuller existence. ...",
    "The task may be tedious, but the price that awaits the disciples of the true creed is worth it all."
  ] ],
  [ "tibia", [
    "Despite all the evil that stalks this world it is still a source of endless marvel and joy to me. Like the master said: ...",
    "'Look at the world and reflect in admiration. For there is peace in a sunset and wisdom in the ocean's neverending melody.' (Book I, chapter 3, verses 2 and 3)."
  ] ],
  [ "daraman", [
    "How could my unworthy tongue ever find words to praise the enlightened one the way he deserves to be praised? Daraman took the veil from our eyes. He made us realise the extent of our misery. ...",
    "However, he did much more than that. He showed us a way out. He gave meaning to our lives. The service he has done to my race will never be forgotten."
  ] ],
  [ "kha'zeel", [
    "The Kha'zeel mountains have been created by the gods as a vantage point from where they could watch their creation. ...",
    "Isn't it uplifting to think that even now we are standing on ground that was blessed by the great creators."
  ] ],
  [ "kha'labal", [
    "Kha'labal. It makes me sad just to hear that name. Long, long time ago this used to be a garden, you know? ...",
    "You should have seen it then. You should have seen the springs and the meadows and the flowers. It was a paradise. <sighs>. Oh, this terrible war."
  ] ],
  [ "melchior", [
    "I remember Malchior. I used to meet him regularly, but strictly in matters of business. He was not really a likeable fellow then. ...",
    "All money and profit he was, and not as quite as clever as he thought. He made quite a pretty penny by doing business both with us and the efreet. ...",
    "He thought we wouldn't notice, but the truth is we just chose to look the other way."
  ] ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Haroun's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {

  /*
   * NPCScript.tradeSuccess
   * Thanks the player after a purchase
   */

  return "Thank you. May it bring you luck!";

}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {

  /*
   * NPCScript.tradeNotEnoughMoney
   * Turns away a purchase the player cannot afford
   */

  return "I hate to disappoint you, but it seems you do not have enough gold.";

}

NPCScript.prototype.tradeDecline = function(player, item) {

  /*
   * NPCScript.tradeDecline
   * Answers a declined trade
   */

  return "I understand. Perhaps another time then.";

}

NPCScript.prototype.tradeDeclineSell = NPCScript.prototype.tradeDecline;

NPCScript.prototype.tradeSuccessSell = function(player, item) {

  /*
   * NPCScript.tradeSuccessSell
   * Pays the player after a sale
   */

  return "Thank you. Here is your money.";

}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {

  /*
   * NPCScript.tradeNotEnoughItems
   * Turns away a sale of a single item the player does not carry
   */

  return "You do not have one.";

}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {

  /*
   * NPCScript.tradeNotEnoughItemsPlural
   * Turns away a sale of more items than the player carries
   */

  return "You do not have that many.";

}

NPCScript.prototype.canTrade = function(player) {

  /*
   * NPCScript.canTrade
   * Only deals with players who completed Gabel's lamp mission
   */

  return DJINN_WAR.isTrusted(player, FACTION.MARID);

}

NPCScript.prototype.tradeRefused = function(player, item) {

  /*
   * NPCScript.tradeRefused
   * Refuses any answer to an offer while the player lacks Gabel's permission
   */

  return "I'm sorry, human. But you need Gabel's permission to trade with me.";

}

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Only greets humans sworn to the Marid
   */

  if(!DJINN_WAR.serves(player, FACTION.MARID)) {
    return null;
  }

  this.say(`Be greeted, human ${player.getName()}. How can a humble djinn be of service?`);

}

NPCScript.prototype.onDefocus = function(player) {

  /*
   * NPCScript.onDefocus
   * Blesses the player on leaving
   */

  this.say("Farewell! May the serene light of the enlightened one rest shine on your travels.");

}

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * The devout Marid merchant who sells magical equipment to the trusted
   */

  while(true) {
    let input = yield;

    let sequence = this.findSequence(input, SEQUENCES);

    if(sequence !== null) {
      this.sayAll(sequence);
      continue;
    }

    if(this.matches(input, "name")) {
      this.say("My name is Haroun. At your service.");
      continue;
    }
    if(this.matches(input, "haroun")) {
      this.say("That is the name my honourable father chose for me.");
      continue;
    }
    if(this.matches(input, "permission")) {
      this.say("I am not allowed to trade with you unless Gabel gave you the permission to trade with us.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("We do not have kings. Of the members of our community, Gabel is closest to being what you would consider a leader, but he would resent being called by that presumptuous title.");
      continue;
    }
    if(this.matches(input, "efreet")) {
      this.say("Daraman has taught us restraint. But I am sure one day those apostates will pay dearly for their sinful rebellion!");
      continue;
    }
    if(this.matches(input, "marid")) {
      this.say("We are the chosen ones. Those who walk the path to enlightenment with serenity and humility.");
      continue;
    }
    if(this.matches(input, "malor")) {
      this.say("That filthy heretic! To me he is the very embodiment of all the evilness and the baseness we djinn must leave behind.");
      continue;
    }
    if(this.matches(input, "mal", "ouquah")) {
      this.say("That is the name of the Efreets' hideout. It certainly is one filthy hotbed of vice and degeneration.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("I understand the humans living there are self-indulgent and decadent. I am sure Daraman would disapprove of their ways.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("The scarab is an ancient species. It's chitinous shell can be turned into excellent armour.");
      continue;
    }
    if(this.matches(input, "edron") || this.matches(input, "thais") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "carlin") || this.matches(input, "ab", "dendriel")) {
      this.say("They say the humans have founded impressive communities to the north. I hope their spiritual integrity matches their entrepreneurial spirit.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("Ankrahmun has a venerable tradition, but now that heretic fool has acceeded to the throne it has degenerated into a breeding place for wicked heresy.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("I have heard many a gruesome stories about this presumptuous fool, who calls himself a pharaoh. Such hubris! Daraman himself, who was certainly the most divine mortal that ever walked Tibia, would never have dared to call himself a god.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("I am a peaceful djinn, but with all those stories I have heard I really feel like visiting the palace and to cleanse this place from all the evil and the misbelief infesting that place.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("I have heard this is what the pharaoh has promised his followers. It is sad to see this wicked sinner is still allowed to spread his heresy!");
      continue;
    }
    if(this.matches(input, "rah") || this.matches(input, "uthun") || this.matches(input, "akh")) {
      this.say("Another one of the pharaoh's confused ideas.");
      continue;
    }
    if(this.matches(input, "alesar")) {
      this.say("Who? Yes, I... I have never... I mean, I don't know who that is.");
      continue;
    }
    if(this.matches(input, "fa", "hradin")) {
      this.say("Fa'hradin is a learned man, and this alone is enough to make me respect him. However, I sometimes can't help the feeling that he is lacking spiritual strength.");
      continue;
    }
    if(this.matches(input, "bo", "ques")) {
      this.say("Bo'ques is a cook. Cooking! What a useless craft. If I were Gabel I would have little use for a cook such as him, but perhaps not all djinns are as spiritual as Daraman would have them be.");
      continue;
    }
    if(this.matches(input, "lamp")) {
      this.say("The lamp is a djinn's resting place of choice.");
      continue;
    }
    if(this.matches(input, "weapon") || this.matches(input, "armor") || this.matches(input, "armour")) {
      this.say("I'm afraid I do not trade with weapons or armour. Nah'bob only deals with magical equipment.");
      continue;
    }
    if(this.matches(input, "wares") || this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "equipment") || this.matches(input, "magical") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I only deal with magical equipment. Our range of goods include amulets, rings and some special items.");
      continue;
    }
    if(this.matches(input, "amulets")) {
      this.say("I'm selling and buying bronze amulets, stone skin amulets, elven amulets and garlic necklaces.");
      continue;
    }
    if(this.matches(input, "rings")) {
      this.say("I'm selling and buying stealth rings, power rings, sword rings, axe rings, and club rings.");
      continue;
    }
    if(this.matches(input, "special")) {
      this.say("I'm currently looking for mind stones, life crystals and orbs.");
      continue;
    }

  }

}

NPCScript.prototype.onIdle = function(player) {

  /*
   * NPCScript.onIdle
   * Dismisses a player who walked away
   */

  this.say("Farewell, human.");

}
NPCScript.prototype.onAbandon = function(player) {

  /*
   * NPCScript.onAbandon
   * Dismisses a player who walked away
   */

  this.say("Farewell, human.");

}
NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Asks a waiting player to hold on
   */

  this.say(`Please wait, human ${player.getName()}. I'll be with you in a minute.`);

}

export { NPCScript };
