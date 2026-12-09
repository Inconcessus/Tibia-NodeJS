import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { PostOfficeClerk } from "#npc/npc-trait-postman.js";
import { MEASUREMENT, POSTMAN } from "#data/player-storage/quests/postman.js";

const GRAPES = 2681;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Dove's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: post-office information and stationery sales
Object.assign(NPCScript.prototype, PostOfficeClerk.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Be greeted, noble ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Come back soon, noble ${player.getName()}.`);
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {
    let input = yield;

    let stationery = this.postOfficeStationeryState(input);

    if(stationery !== null) {
      return stationery;
    }

    if(this.matches(input, "measurements") || this.matches(input, "grapes")) {
      if(POSTMAN.hasStartedMeasurements(player) && !POSTMAN.hasMeasurement(player, MEASUREMENT.DOVE)) {
        this.say(this.matches(input, "grapes")
          ? "Do you happen to have some grapes with you?"
          : "Oh no! I knew that day would come! I am slightly above the allowed weight and if you can't supply me with some grapes to slim down I will get fired. Do you happen to have some grapes with you?");
        return this.measurementsState;
      }
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Dove.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am responsible for this post office. If you have questions about the mail system or the depots, just ask me.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling letters and parcels.");
      continue;
    }
    if(this.matches(input, "mail")) {
      this.say("Our mail system is unique! And everyone can use it. Do you want to know more about it?");
      return this.postOfficeMailState;
    }
    if(this.matches(input, "kevin") || this.matches(input, "postner")) {
      this.say("Mr. Postner is one of the most honorable men I know.");
      continue;
    }
    if(this.matches(input, "postmasters", "guild")) {
      this.say("As long as everyone lives up to our standarts our guild will be fine.");
      continue;
    }
    if(this.matches(input, "join")) {
      this.say("We are always looking able recruits. Just speak to Mr.Postner in our headquarter.");
      continue;
    }
    if(this.matches(input, "headquarter")) {
      this.say("Its easy to be found. Its on the road from Thais to Kazordoon and Ab'dendriel.");
      continue;
    }
    if(this.matches(input, "dove")) {
      this.say("Yes, like the bird. <giggles>");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now it's ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Even the king can be reached by the mailsystem.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("The soldiers get a lot of letters and parcels from Thais each week.");
      continue;
    }
    if(this.matches(input, "ferumbras") || this.matches(input, "general")) {
      this.say("Try to contact him by mail.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("Ham? No thanks, I ate fish already.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("If i find it in an undeliverable parcel, I will contact you.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Well, there are rumours about the swampelves and the amazons, as usual.");
      continue;
    }
    if(this.matches(input, "thais") || this.matches(input, "carlin")) {
      this.say("All cities are covered by our mail system.");
      continue;
    }
    if(this.matches(input, "swampelves")) {
      this.say("They live somewhere in the swamp and usually stay out of our city. Only now and then some of them dare to interfere with us.");
      continue;
    }
    if(this.matches(input, "amazon")) {
      this.say("These women are renegades from Carlin, and one of their hidden villages or hideouts might be in the swamp.");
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
    this.say("Oh, no! I might loose my job.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeItems(player, GRAPES, 1)) {
    this.say("Don't tease me! You don't have any.");
    return this.baseState;
  }

  this.say("Oh thank you! Thank you so much! So listen ... <whispers her measurements>");
  POSTMAN.recordMeasurement(player, MEASUREMENT.DOVE);

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a moment, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
