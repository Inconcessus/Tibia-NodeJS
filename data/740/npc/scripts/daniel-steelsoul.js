import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";
import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Daniel Steelsoul's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: insult handling
Object.assign(NPCScript.prototype, InsultHandler.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings and Banor with you, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("PRAISE TO BANOR!");
}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The grandmaster burns for the name of the dark one as readily as for an insult
   */

  while(true) {

    let input = yield;

    if(this.isInsult(input)) {
      this.punishInsult(player);
      continue;
    }

    if(this.matches(input, "zathroth")) {
      this.say("Do not mention the name of the cursed one!");
      gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.EXPLOSIONAREA);
      gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.YELLOW_RINGS);
      this.applyCondition(player, new Condition(CONST.CONDITION.BURN, 10, 9000));
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("Are you suggesting I am corruptible?");
      return this.corruptibleState;
    }
    if(this.matches(input, "news")) {
      this.say("Nothing new from the north.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("LONG LIVE THE KING!");
      continue;
    }
    if(this.matches(input, "leader")) {
      this.say("King Tibianus III is our wise and just leader.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Sir Daniel Steelsoul of the Sacred Order of Banor's Blood.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the governor of this isle, Edron, and grandmaster of the Knights of Banor's Blood.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I did not have much sleep lately, but I am fine.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "guard")) {
      this.say("The army protects the Thaian realm. The order of the Knights of Banor's Blood supports them with all our skills.");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("Harkath Bloodblade declined the governorship because he's needed more in Thais.");
      continue;
    }
    if(this.matches(input, "enemies") || this.matches(input, "enemy")) {
      this.say("Evil challenges the forces of good in any shape. Be it the claws of vicious monsters or the seductive dark secrets of rotten power.");
      continue;
    }
    if(this.matches(input, "banors", "blood")) {
      this.say("We believe that the blood of Banor runs through the veins of all humans. Therefore, we are responsible to live up to Banors standards and not to stain his legacy with sinful acts.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The castle was built on elder foundations we found on this isle.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("This isle is rumoured to have been the home of a powerful ancient race which became extinct before the corpsewars. It was up to King Tibianus III to reclaim it for humanity and to found this colony.");
      continue;
    }
    if(this.matches(input, "colony")) {
      this.say("With the Thaian army bound to other duties, our order was entrusted to secure the area. We defeated the evil minotaurs living right here and cleansed the isle of their unholy presence.");
      continue;
    }
    if(this.matches(input, "minotaur")) {
      this.say("The minotaurs, though evil, were worthy opponents. After the treason of the man who is now known as Kaine Kinslayer, we lack the manpower to crush their cyclopean allies, too.");
      continue;
    }
    if(this.matches(input, "cyclop") || this.matches(input, "allies")) {
      this.say("They live in an underground city, known as cyclopolis in the north of the isle. Constantly forging weapons for the servants of darkness.");
      continue;
    }
    if(this.matches(input, "kaine")) {
      this.say("He was my second in command. After learning about the forbidden ruins, he, the priestess Agaltha, and their followers freed the criminals we brought here as workers and headed to the north.");
      continue;
    }
    if(this.matches(input, "ruins")) {
      this.say("An ancient taboo forbids to enter the northern ruins.");
      continue;
    }
    if(this.matches(input, "taboo")) {
      this.say("We thought it was only superstition and no one bothered that Kaine and his friends went there to hunt servants of evil that might have hidden there. So we did not notice the dark cult they started.");
      continue;
    }
    if(this.matches(input, "cult")) {
      this.say("We know only little about them. Kaine and his fallen knights were joined by criminal scum and remaining forces of darkness that escaped us. They were joined by some ominous dark monks.");
      continue;
    }
    if(this.matches(input, "monk")) {
      this.say("We don't know if they came here or already hid in the ruins as we arrived. Maybe they seduced Kaine or Agaltha, maybe they were theirs for years.");
      continue;
    }
    if(this.matches(input, "agaltha")) {
      this.say("She was beautiful but seemed cold hearted. She spoke little to me, prefered the company of Kaine.");
      continue;
    }
    if(this.matches(input, "eremo")) {
      this.say("Eremo is a very wise man. I visit him sometimes on his little island near Edron. Just ask a fisherman for a passage.");
      continue;
    }
    if(this.matches(input, "fisherman")) {
      this.say("Pemaret is a fisherman on Cormaya.");
      continue;
    }
    if(this.matches(input, "cormaya")) {
      this.say("It is a peaceful isle next to Edron with a nice village. There, you should visit the wonderful garden.");
      continue;
    }
    if(this.matches(input, "falk")) {
      this.say("A promising young fellow.");
      continue;
    }
    if(this.matches(input, "horn", "plenty") || this.matches(input, "mirabell")) {
      this.say("I hardly find the time to visit the tavern.");
      continue;
    }
    if(this.matches(input, "willard")) {
      this.say("When he was young, Willard served in the royal army.");
      continue;
    }
    if(this.matches(input, "weapon") || this.matches(input, "armor")) {
      this.say("Look for Willard, our local blacksmith.");
      continue;
    }
    if(this.matches(input, "academy")) {
      this.say("After the treason of Kaine, we observe these mages closely. If even a knight falls prey to the seduction of the forbidden ruins, no one can tell how easy some of these mystics might betray his people.");
      continue;
    }
    if(this.matches(input, "amanda")) {
      this.say("I think this nun might be a bit young for this position, but I won't question the decisions of the church of Banor's Blood.");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("He and his men fought against Ferumbras somewhere in the north of this isle, long before there were even plans of a colony. Only old Ben returned alive from the battle, but his mind was broken.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He searched something in the north of the isle years ago. Probably he needed something from the forbidden ruins. He was chased and fought by the troops of General Benjamin.");
      continue;
    }
    if(this.matches(input, "join")) {
      this.say("You may join the order of Banor's blood if you prove your honor.");
      continue;
    }
    if(this.matches(input, "honor") || this.matches(input, "piety") || this.matches(input, "bravery")) {
      this.say("Only those who live a life of bravery, honor, and piety may join our sacred order.");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "mission")) {
      this.say("A life in bravery, honor, and piety should be every man's most important quest.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I worship Banor, the first champion of good!");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("His spirit and blood are within us. Honor this fact or be cast into hell.");
      continue;
    }
    if(this.matches(input, "brog")) {
      this.say("The rotten cyclopses whorship the raging giant of hell.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("We cleansed the south of any major enemy, but watch out while travelling the north.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("With this weapon in my hand, I would teach the servants of darkness the true meaning of the word fear.");
      continue;
    }
    if(this.matches(input, "kazordoon") || this.matches(input, "dwarf")) {
      this.say("Now and then a dwarf comes to this isle. Most behave secretive about their reason to come here. As far as I can tell they are looking for some dwarfish artifact which was lost in ancient times.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I belong to a sacred order and don't bother about mundane politics.");
      continue;
    }

  }

}

NPCScript.prototype.corruptibleState = function*({ player }) {

  /*
   * NPCScript.corruptibleState
   * Saying yes to that is worth a burn
   */

  if((yield) === "yes") {
    this.punishInsult(player);
    return this.baseState;
  }

  this.say("Then be more careful with your words!");

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Shut up! I am talking already!");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
