import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { CURRENCY } from "#data/items/identifiers.js";
import { PostOfficeClerk } from "#npc/npc-trait-postman.js";
import { MEASUREMENT, POSTMAN } from "#data/player-storage/quests/postman.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Olrik's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: post-office information and stationery sales
Object.assign(NPCScript.prototype, PostOfficeClerk.prototype);

NPCScript.prototype.onFocus = function(player) {
  if(player.getSex().isFemale()) {
    this.say(`Greetings, ${player.getName()}. May I help you?`);
  } else {
    this.say(`Greetings, ${player.getName()}.`);
  }
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Farewell.");
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {
    let input = yield;

    let stationery = this.postOfficeStationeryState(input);

    if(stationery !== null) {
      return stationery;
    }

    if(this.matches(input, "measurements")) {
      if(POSTMAN.hasStartedMeasurements(player) && !POSTMAN.hasMeasurement(player, MEASUREMENT.OLRIK)) {
        this.say("My measurements? Listen, lets make that a bit more exciting ... No, no, not what you think! I mean let's gamble. I will roll a dice. If I roll a 6 you win and I'll tell you what you need to know, else I win and get 5 gold. Deal?");
        context.measurementRoll = Math.floor(Math.random() * 6) + 1;
        return this.measurementsState;
      }
      continue;
    }
    if(this.matches(input, "mail")) {
      this.say("Our mail system is unique! And everyone can use it. Do you want to know more about it?");
      return this.postOfficeMailState;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Olrik.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a servant of the ambassador and running the post office. Ask me if you have questions about the Royal Tibia Mail System.");
      continue;
    }
    if(this.matches(input, "kevin") || this.matches(input, "postner")) {
      this.say("He is the boss. Ther is allways some boss, so I don't bother about that.");
      continue;
    }
    if(this.matches(input, "postmasters", "guild")) {
      this.say("Ah, they pay me and I do my work and thats it. Its some nice extra cash but I don't care much about that guild.");
      continue;
    }
    if(this.matches(input, "join")) {
      this.say("If you realy think you have to join the postmasters guild ask Kevin Postner at the headquarter.");
      continue;
    }
    if(this.matches(input, "headquarter")) {
      this.say("The postmasters guild headquarter is located south of the mountain known as the big old one, were the city of kazordoon can be found.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("What a noble and graceful race.");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("Uhm, let's say I prefer the company of elves.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("A city full of women who surly only see whimps instead of real men like me has some appeal.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("Those generous merchants are charming people. I am always looking forward their visits.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("I feel so clumsy around those elves.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("What nasty creatures.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("They are so wise and have an aura of mystic around them.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("They are so diligent in the things they do and such awesome fighters.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("They are so familiar with the woods and move with unparalleled grace.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("I look forward to meet them one day.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("I wonder where they have gone.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I heared he is dead, which is a good thing.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("I honor all gods.");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("He is our beloved ruler.");
      continue;
    }
    if(this.matches(input, "roderick")) {
      this.say("The ambassador is the best choice for this position of responsibility.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Pardon?");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("We learn few important things about the tides of time here.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("You should talk to the elves about that.");
      continue;
    }
    if(this.matches(input, "depot")) {
      this.say("The depots are very easy to use. Just step in front of them and you will find your items in them. They are free for all tibian citizens.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling letters and parcels.");
      continue;
    }

  }

}

NPCScript.prototype.rollMeasurements = function(player, roll) {

  if(!gameServer.world.exchangeSystem.hasGold(player, 5)) {
    this.say("I am sorry, but you don't have so much money.");
    return false;
  }

  if(roll === 6) {
    this.say("Ok, here we go ... 6! You have won! How lucky you are! So listen ...<tells you what you need to know>");
    POSTMAN.recordMeasurement(player, MEASUREMENT.OLRIK);
    return true;
  }

  gameServer.world.exchangeSystem.takeGold(player, 5);
  this.say(`Ok, and its ... ${roll}! You have lost. He he. Another game?`);

  return null;

}

NPCScript.prototype.measurementsState = function*(context) {

  let { player } = context;
  let input = yield;

  if(input === "no") {
    this.say("This way you'll never get my measurements.");
    return this.baseState;
  }

  let outcome = this.rollMeasurements(player, context.measurementRoll);

  if(outcome !== null) {
    return this.baseState;
  }

  if(!this.isConfirmation(yield)) {
    this.say("This way you'll never get my measurements.");
    return this.baseState;
  }

  this.say("Ok, no weights in the dice, no dirty tricks, are you ready?");

  while(true) {
    context.measurementRoll = Math.floor(Math.random() * 6) + 1;
    input = yield;

    if(input === "no") {
      this.say("This way you'll never get my measurements.");
      return this.baseState;
    }

    outcome = this.rollMeasurements(player, context.measurementRoll);

    if(outcome !== null) {
      return this.baseState;
    }

    if(!this.isConfirmation(yield)) {
      this.say("This way you'll never get my measurements.");
      return this.baseState;
    }

    this.say("Ok, no weights in the dice, no dirty tricks, are you ready?");
  }

}

NPCScript.prototype.onBusy = function(player) {
  if(player.getSex().isFemale()) {
    this.say(`${player.getName()}! A moment please, my lady. I look forward to talk to you soon.`);
  } else {
    this.say(`A moment please, ${player.getName()}.`);
  }
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
