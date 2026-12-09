import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

// The answers she gives in more than one line, in the order the source speaks them
const SEQUENCES = new Map([
  [ "beasts", [
    "These green, orcish raiders come in masses. Hundreds of them. They are worse than those goblins I have to deal with from time to time. ...",
    "Some of them come on beastly warwolves, others shoot fireballs at you and some are just plain ugly. ...",
    "They have never succeeded though in capturing this tower. So far I have always been able to put them to flight."
  ] ],
  [ "orcs", [
    "These green, orcish raiders come in masses. Hundreds of them. They are worse than those goblins I have to deal with from time to time. ...",
    "Some of them come on beastly warwolves, others shoot fireballs at you and some are just plain ugly. ...",
    "They have never succeeded though in capturing this tower. So far I have always been able to put them to flight."
  ] ],
  [ "them", [
    "These green, orcish raiders come in masses. Hundreds of them. They are worse than those goblins I have to deal with from time to time. ...",
    "Some of them come on beastly warwolves, others shoot fireballs at you and some are just plain ugly. ...",
    "They have never succeeded though in capturing this tower. So far I have always been able to put them to flight."
  ] ],
  [ "raid", [
    "These green, orcish raiders come in masses. Hundreds of them. They are worse than those goblins I have to deal with from time to time. ...",
    "Some of them come on beastly warwolves, others shoot fireballs at you and some are just plain ugly. ...",
    "They have never succeeded though in capturing this tower. So far I have always been able to put them to flight."
  ] ],
  [ "mission", [
    "Well, I cannot provide you with a mission, I have a mission to fulfill myself. ...",
    "However, when the orcs attack, you are more than welcome to help me to defeat them. ...",
    "I'll even let you have all the stuff they carry with them. Even if they looted it from the tower here."
  ] ],
  [ "quest", [
    "Well, I cannot provide you with a mission, I have a mission to fulfill myself. ...",
    "However, when the orcs attack, you are more than welcome to help me to defeat them. ...",
    "I'll even let you have all the stuff they carry with them. Even if they looted it from the tower here."
  ] ],
  [ "amazon", [
    "I see you have heard of amazons before. Well let me tell you, probably everything you heard is true. We are much stronger and tougher than people think. Also, we know how to fight and could teach many men how to handle a weapon. ...",
    "Not that we would do such a foolish thing."
  ] ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Thanita, the amazon guard watching the Femor Hills
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say("How could you sneak up on me like this? I thought you were one of THEM! Well, since you are not, what brings you to this wilderness?");
}

NPCScript.prototype.onBusy = function(player) {
  this.say("Please wait.");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Take good care of yourself traveler. Would be a shame to lose such a courageous wanderer to those green monsters.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {

    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I'm an amazon guard. It's my job to keep my eyes open and to keep enemies from passing by. My job here truely is one of the toughest. All because of these nerve-racking beasts.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Thanita. Nice to meet you.");
      continue;
    }
    if(this.matches(input, "fight") || this.matches(input, "defeat")) {
      this.say("To get rid of them, you need to be quite good in different martial arts.");
      continue;
    }
    if(this.matches(input, "femor", "hills")) {
      this.say("Are you kidding me? This is femor hills. Probably one of the roughest areas in Tibia. There is nobody else could do my job.");
      continue;
    }
    if(this.matches(input, "tower")) {
      this.say("This is a watchtower of the city of carlin. From here I can see pretty much all of the surrounding lands. Hardly anybody can startle me up here. I see all enemies long before they can see me.");
      continue;
    }
    if(this.matches(input, "enemies")) {
      this.say("The enemies I fear most here are these nasty orcs.");
      continue;
    }

    let sequence = this.findSequence(input, SEQUENCES);

    if(sequence !== null) {
      this.sayAll(sequence);
    }

  }

}

NPCScript.prototype.onAbandon = function(player) {
  this.say("Take good care of yourself traveler!");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onAbandon;

export { NPCScript };
