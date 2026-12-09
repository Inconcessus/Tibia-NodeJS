import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";
import { ISLE_OF_KINGS, ITEM, PASSAGE } from "#data/player-storage/quests/isle-of-kings.js";

const ROUTES = new TravelRoutes(new Map([
  [ "passage", {
    "port": "Isle of the Kings",
    "destination": WAYPOINTS.BOAT_KINGS_ISLE,
    "fare": 20,
    "level": 0,
    "premium": false,
    "blockedByCombat": true,
  } ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Dalbrect's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

NPCScript.prototype.travelOffer = function(player, travelOffer) {

  if(ISLE_OF_KINGS.getPassage(player) === PASSAGE.FRIEND) {
    return `Since you are my friend now I will sail you to the isle of the kings for ${travelOffer.fare} gold. Is that okay for you?`;
  }

  return `Since you have the abbot's permission I can sail you to the isle of the kings for ${travelOffer.fare} gold. Is that ok for you?`;
}

NPCScript.prototype.travelDecline = function(player, travelOffer) {
  return "Well, I'll be here if you change your mind.";
}

NPCScript.prototype.travelSuccess = function(player, travelOffer) {
  return "Have a nice trip!";
}

NPCScript.prototype.onFocus = function(player) {

  if(ISLE_OF_KINGS.isIntruder(player)) {
    if(ISLE_OF_KINGS.isDalbrectFriend(player)) {
      this.say("Sorry my friend, the monks don't allow me to talk to you because of your intrusion in their chambers. Unless you plea to the abbot for absolution I can do nothing for you.");
    } else {
      this.say("The monks forbid me to talk to you for you evil deeds.");
    }

    return null;
  }

  this.say("Be greeted, traveler.");
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye. You are welcome.");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {
    let input = yield;

    if(this.matches(input, "passage")) {
      let permission = ISLE_OF_KINGS.getPassage(context.player);

      if(!ISLE_OF_KINGS.hasPassage(context.player)) {
        this.say("You do not have the abbot's permission, and I won't risk angering the monks because of some guy I do not even know.");
        continue;
      }

      let travelOffer = ROUTES.getOffer(context.player, "passage");

      if(permission === PASSAGE.FRIEND) {
        travelOffer.fare = 10;
      }

      context.travelOffer = travelOffer;
      return this.travelState;
    }

    if(this.matches(input, "brooch")) {
      if(ISLE_OF_KINGS.isDalbrectFriend(context.player)) {
        this.say("You have recovered my brooch! I shall forever be in your debt, my friend!");
        continue;
      }

      this.say("What? You want me to examine a brooch?");
      return this.broochState;
    }

    if(this.matches(input, "name")) {
      this.say("My name is Dalbrect Windtrouser, of the once proud windtrouser family.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am merely a humble fisher now that nothing is left of my noble legacy.");
      continue;
    }
    if(this.matches(input, "captain")) {
      this.say("I am merely a humble fisher now that nothing is left of my noble legacy.");
      continue;
    }
    if(this.matches(input, "ship")) {
      this.say("My ship is my only pride and joy.");
      continue;
    }
    if(this.matches(input, "ferry")) {
      this.say("My ship is my only pride and joy.");
      continue;
    }
    if(this.matches(input, "legacy")) {
      this.say("Once my family was once noble and wealthy, but fate turned against us and threw us into poverty.");
      continue;
    }
    if(this.matches(input, "family")) {
      this.say("Once my family was once noble and wealthy, but fate turned against us and threw us into poverty.");
      continue;
    }
    if(this.matches(input, "nobility")) {
      this.say("Once my family was once noble and wealthy, but fate turned against us and threw us into poverty.");
      continue;
    }
    if(this.matches(input, "fate") || this.matches(input, "poverty")) {
      this.say("When Carlin tried to colonize the region now known as the ghostlands, my ancestors put their fortune in that project.");
      continue;
    }
    if(this.matches(input, "project") || this.matches(input, "ghostlands")) {
      this.say("Our family fortune was lost when the colonization of those cursed lands failed. Now nothing is left of our fame or our fortune. If I only had something as a reminder of those better times. <sigh>");
      continue;
    }
    if(this.matches(input, "trip")) {
      this.say("I have only sailed to the isle of the kings once or twice. I dare not anger the monks by bringing travellers there without their permission.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("To think my family used to belong to the local nobility! And now those arrogant women are in charge!");
      continue;
    }
    if(this.matches(input, "island")) {
      this.say("The only isle I visit regularly is the isle of the kings. I bring food and the occasional visitor to the monastery.");
      continue;
    }
    if(this.matches(input, "monastery")) {
      this.say("The monks are not exactly fond of visitors, so I rarely take somebody there without their permission.");
      continue;
    }
    if(this.matches(input, "white", "raven")) {
      this.say("I think that is the name both of the monastery and of the monks' order.");
      continue;
    }

  }

}

NPCScript.prototype.broochState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Then stop being a fool. I am poor and I have to work the whole day through!");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.hasItems(player, ITEM.FAMILY_BROOCH, 1)) {
    this.say("What are you talking about? I am too poor to be interested in jewelry.");
    return this.baseState;
  }

  this.say("Can it be? I recognize my family's arms! You have found a treasure indeed! I am poor and all I can offer you is my friendship, but ... please ... give that brooch to me?");

  return this.giveBroochState;

}

NPCScript.prototype.giveBroochState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("I should have known better then to ask for an act of kindness in this cruel, selfish, world!");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeItems(player, ITEM.FAMILY_BROOCH, 1)) {
    this.say("I should have known better then to ask for an act of kindness in this cruel, selfish, world!");
    return this.baseState;
  }

  ISLE_OF_KINGS.befriendDalbrect(player);
  this.say("Thank you! I shall consider you my friend from now on! Just let me know if you need something!");

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {

  if(ISLE_OF_KINGS.isIntruder(player)) {
    if(ISLE_OF_KINGS.isDalbrectFriend(player)) {
      this.say(`Sorry ${player.getName()}, the monks don't allow me to talk to you because of your intrusion in their chambers. Unless you plea to the abbot for absolution I can do nothing for you.`);
    } else {
      this.say(`Sorry ${player.getName()}, the monks forbid me to talk to you for you evil deeds.`);
    }

    return;
  }

  this.say("One moment please.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
