import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { PostOfficeClerk } from "#npc/npc-trait-postman.js";
import { MEASUREMENT, POSTMAN } from "#data/player-storage/quests/postman.js";

const ARROW = 2544;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Liane's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: post-office information and stationery sales
Object.assign(NPCScript.prototype, PostOfficeClerk.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello ${player.getName()}. May I help you?`);
}

NPCScript.prototype.onDefocus = function(player) {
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

    if((this.matches(input, "measurements") || this.matches(input, "arrows"))
      && POSTMAN.hasStartedMeasurements(player)
      && !POSTMAN.hasMeasurement(player, MEASUREMENT.LIANE)) {
      this.say(this.matches(input, "arrows")
        ? "Do you have 12 arrows with you?"
        : "I have more urgent problem to attend then that. Those hawks are hunting my carrier pigeons. Bring me 12 arrows and I'll see if I have the time for this nonsense. Do you have 12 arrows with you?");
      return this.measurementsState;
    }

    if(this.matches(input, "mail")) {
      this.say("Our mail system is unique! And everyone can use it. Do you want to know more about it?");
      return this.postOfficeMailState;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling letters and parcels.");
      continue;
    }
    if(this.matches(input, "kevin") || this.matches(input, "postner")) {
      this.say("Kevin Postner was already leader of the guild as I joined. I can't imagine anyone better for that position.");
      continue;
    }
    if(this.matches(input, "postmasters", "guild")) {
      this.say("Our guild relys heavily on the honor and trustworthyness of its members.");
      continue;
    }
    if(this.matches(input, "join")) {
      this.say("You might apply for a membership in our haedquarter.");
      continue;
    }
    if(this.matches(input, "headquarter")) {
      this.say("Its just south oh Kazordoon. Follow the road and you will run right into it.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am working here at the post office. If you have questions about the Royal Carlin Mail System or the depots ask me.");
      continue;
    }
    if(this.matches(input, "office")) {
      this.say("I rarely leave my office. You are welcome at any time.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Liane.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now it's ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "queen")) {
      this.say("Our Queen's rule makes Carlin prosper.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Our wonderful town is protected by the wise Queen Eloise.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("A town ruled by men, a dangerous place. Anyway, we bring also letters and parcels there.");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("He is the postman in Thais and somewhat stupid. But he never sents wrong letters or parcels.");
      continue;
    }
    if(this.matches(input, "ghostlands")) {
      this.say("We don't deliver letters or parcels there, sorry.");
      continue;
    }
    if(this.matches(input, "wally")) {
      this.say("Wally and I became pen-pals in the course of years.");
      continue;
    }
    if(this.matches(input, "depot")) {
      this.say("The depots are very easy to use. Just step in front of them and you will find your items in them. They are free for all tibian citizens.");
      continue;
    }

  }

}

NPCScript.prototype.measurementsState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Don't waste my time.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeItems(player, ARROW, 12)) {
    this.say("Fool, you have no 12 arrows.");
    return this.baseState;
  }

  this.say("Great! Now I'll teach them a lesson ... For those measurements ... <tells you her measurements>");
  POSTMAN.recordMeasurement(player, MEASUREMENT.LIANE);

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a minute, ${player.getName()}. I am busy.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
