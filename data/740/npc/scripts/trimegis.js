import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { VOCATION } from "#player/vocation.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Trimegis's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  if(player.getVocation().getBaseVocation() !== VOCATION.SORCERER) {
    this.say(`<mumbles> Greetings, ${player.getName()}.`);
    return;
  }

  let title = player.getSex().isFemale() ? "sister" : "brother";
  this.say(`<mumbles> Greetings, ${title} ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Farewell.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am the kings new courtmage and advisor in arcane matters.");
      continue;
    }
    if(this.matches(input, "courtmage")) {
      this.say("The last courtmage was killed by Ferumbras in one of his attacks.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am commonly known as Trimegis.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time does not matter in the end.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Our king frequently relies on my divinations and spells of protection.");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("He's quite good in magical theories, but lacks practice in the field.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("Mixing up magic with religion can't do any good.");
      continue;
    }
    if(this.matches(input, "lynda")) {
      this.say("Gods are not as reliable as something you mastered on your own.");
      continue;
    }
    if(this.matches(input, "harkath") || this.matches(input, "general")) {
      this.say("The king listens to the advice of this swordsman far too often.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("In the long run, it would pay off to focus all resources on a magicians corps, but the king is not convinced of that. Not yet.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He failed in his quest for power since he ultimately forfeited greater powers for a quick but limited powerboost by enslaving himself to some dark entities.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("A man as mundane as a rock.");
      continue;
    }
    if(this.matches(input, "xodet")) {
      this.say("He made the best he could of his limited abilities.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("A bar is fine to distract the mundanes from doing something foolish.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("Paladins are another example that diversing one's resources between goods, mundane weapons, and magic does not make a good mixture.");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("Limited in his vision as all knights are.");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say("Since intelligence can't be substituted by passion, all druids are nothing but hedgemages.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("At least one mundane who knows his proper place.");
      continue;
    }
    if(this.matches(input, "baxter")) {
      this.say("Brawns but no brain.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("A truly disgusting fellow.");
      continue;
    }
    if(this.matches(input, "sherry") || this.matches(input, "donald") || this.matches(input, "mcronald")) {
      this.say("I have certainly no business with such persons.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("Another bogeyman. Who's afraid of someone who is that 'powerful' that he hides in some dirthole?");
      continue;
    }
    if(this.matches(input, "lungelen")) {
      this.say("She has the 'know how', but sadly does not really know how to use it efficitenly.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("The only weapon I need is my magic.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I don't care about mundane gossip.");
      continue;
    }
    if(this.matches(input, "pits", "inferno") || this.matches(input, "nightmare", "pit")) {
      this.say("Some dumb holes for adventurers seeking trouble.");
      continue;
    }
    if(this.matches(input, "wisdom")) {
      this.say("Wisdom is only an excuse for the lack of consequence.");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("Many call themselves a sorcerer, but only a few truly understand what that means.");
      continue;
    }
    if(this.matches(input, "power")) {
      this.say("Power comes to those who have the intelligence to claim it.");
      continue;
    }
    if(this.matches(input, "rune")) {
      this.say("I have no need for runes anymore. Runes are tools for beginners.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("My spells are my personal secret.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
