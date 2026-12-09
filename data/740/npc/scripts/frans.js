import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Frans's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "And here it isssss! Almost like magiiiic, isn't it?";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, too many buttonssss and not enough gold in your pursssse.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Better not annoy a FRANS if you don't want to deeeeal with him!";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Beeee Greeeeted ${player.getName()}. What is your neeeed?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am a FRANS.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am selliiiing blank ruuuunes and spellbooooooks.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("What do youuuu think I am? A lousy barberrrr? I'm selliiiing blank ruuuunes and spellboooooks.");
      continue;
    }
    if(this.matches(input, "frans")) {
      this.say("Floating ReeeeAnimated Necromantic Seeeervant ... FRANS.");
      continue;
    }
    if(this.matches(input, "sorcerer") || this.matches(input, "druid")) {
      this.say("Sorcerorssss, druidssss, they all come to ussss.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("Is aaaall about magic more or lesssss, isn't it?");
      continue;
    }
    if(this.matches(input, "vladruc") || this.matches(input, "urghain")) {
      this.say("Heeee is the bossss. Better don't messss with him!");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Wouldn't he beeee the perfect FRANS?");
      continue;
    }
    if(this.matches(input, "market")) {
      this.say("Yes, that's a market heeeere, smarty ... Nice to seeeee I am not the only one without a braiiiin here.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("We FRANSes don't liiiike any bugssss.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("What do youuuu think I am? A lousy barberrrr? I'm selliiiing blank ruuuunes and spellboooooks.");
      continue;
    }
    if(this.matches(input, "rune")) {
      this.say("I sell blank ruuuuunes.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`${player.getName()}, I am veeeerry busy. Unfoooortunately you will have to waiiiit.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
