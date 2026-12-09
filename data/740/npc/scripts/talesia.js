import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Talesia's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Salutation, ${player.getName()}! `);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Fare thee well.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Talesia De'Mir, owner of Crunor's Finest Warehouse.");
      continue;
    }
    if(this.matches(input, "warehouse")) {
      this.say("My warehouse is only one of many. We merchants hold this city together and lead it to prosperity.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I hope they live well from our taxes...");
      continue;
    }
    if(this.matches(input, "king", "tibianus")) {
      this.say("We pay this man enough to live here undisturbed of major interventions.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("We pay this man enough to live here undisturbed of major interventions.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a the owner of Crunor's Finest Warehouse of course.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("We pay this man enough to live here undisturbed of major interventions.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("At least they are useful, but we pay enough taxes to supply the entire Thaian army.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I hope he is aware that his enemies live elsewhere.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I am contend with my familysword meloncutter.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is a treasure chest for those of knowledge and skill.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("They are a bit problematic as business partners, but their independence from Thais is... interesting.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Even bad news can be good news, if you play your cards well.");
      continue;
    }
    if(this.matches(input, "tax")) {
      this.say("Venore is the major tax payer in the whole realm. So we more than deserve the privileges the king granted us.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("A god worth to worship. At least he gives something useful back to the faithful.");
      continue;
    }
    if(this.matches(input, "privilege")) {
      this.say("We are alowed to trade with anyone, Thaian subject or not, have no Thaian noble as governor, and own the exclusive gambling license.");
      continue;
    }
    if(this.matches(input, "gambling")) {
      this.say("I don't care much about it, though others profit greatly.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Come back later, I am talking.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
