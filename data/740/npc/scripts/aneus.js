import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const CHAPTERS = new Map([
  [ 2, new Map([
    [ "ancestor", { "next": 2, "lines": [ "Please forgive me. I forgot his name. I'm not that young anymore." ] } ],
    [ "city", { "next": 3, "lines": [ "The works on this new city began and the king sent his best soldiers to protect the workers from orcs and to make them work harder." ] } ]
  ]) ],
  [ 3, new Map([
    [ "soldier", { "next": 3, "lines": [ "It was the elite of the whole army. They were called the Red Legion (also known as the Bloody Legion)." ] } ],
    [ "orc", { "next": 4, "lines": [ "The orcs attacked the workers from time to time and so they disturbed the works on the city." ] } ],
    [ "work harder", { "next": 4, "lines": [ "The soldiers treated them like slaves." ] } ]
  ]) ],
  [ 4, new Map([
    [ "slave", { "next": 3, "lines": [ "You dont know what a slave is? I really hope that you will never have to make this experience." ] } ],
    [ "works", { "next": 5, "lines": [
      "The development of the city was fine. Also a giant castle was build northeast of the city. ...",
      "But more and more workers started to rebel because of the bad conditions."
    ] } ]
  ]) ],
  [ 5, new Map([
    [ "rebel", { "next": 6, "lines": [
      "All rebels were brought to the giant castle. Guarded by the Red Legion, they had to work and live in even worse conditions. ...",
      "Also some friends of the king's sister were brought there."
    ] } ]
  ]) ],
  [ 6, new Map([
    [ "friends", { "next": 7, "lines": [
      "The king's sister was pretty upset about the situation there but her brother didn't want to do anything about this matter. ...",
      "So she made a plan to destroy the Red Legion for their cruelty forever."
    ] } ]
  ]) ],
  [ 7, new Map([
    [ "cruelty", { "next": 7, "lines": [ "The soldiers treated the workers like slaves." ] } ],
    [ "plan", { "next": 8, "lines": [ "She ordered her loyal druids and hunters to disguise themselves as orcs from the near island and to attack the Red Legion by night over and over again." ] } ]
  ]) ],
  [ 8, new Map([
    [ "island", { "next": 9, "lines": [ "The General of the Red Legion became very angry about these attacks and after some months he stroke back!" ] } ],
    [ "attack", { "next": 9, "lines": [ "The General of the Red Legion became very angry about these attacks and after some months he stroke back!" ] } ]
  ]) ],
  [ 9, new Map([
    [ "stroke", { "next": 10, "lines": [
      "Most of the Red Legion went to the island by night. The orcs were not prepared and the Red Legion killed hundreds of orcs with nearly no loss. ...",
      "After they were satisfied they walked back to the castle."
    ] } ]
  ]) ],
  [ 10, new Map([
    [ "back", { "next": 11, "lines": [
      "It is said that the orcish shamans cursed the Red Legion. ...",
      "Nobody knows. But one third of the soldiers died by a disease on the way back. ...",
      "And the orcs wanted to take revenge, and after some days they stroke back! ...",
      "The orcs and many allied cyclopses and minotaurs from all over Tibia came to avenge their friends, and they killed nearly all workers and soldiers in the castle. ...",
      "The help of the king's sister came too late."
    ] } ],
    [ "walk", { "next": 11, "lines": [
      "It is said that the orcish shamans cursed the Red Legion. ...",
      "Nobody knows. But one third of the soldiers died by a disease on the way back. ...",
      "And the orcs wanted to take revenge, and after some days they stroke back! ...",
      "The orcs and many allied cyclopses and minotaurs from all over Tibia came to avenge their friends, and they killed nearly all workers and soldiers in the castle. ...",
      "The help of the king's sister came too late."
    ] } ]
  ]) ],
  [ 11, new Map([
    [ "help", { "next": 12, "lines": [
      "She tried to rescue the workers but it was too late. The orcs started immediately to attack her troops, too. ...",
      "Her royal troops went back to the city. A trick saved the city from destruction."
    ] } ]
  ]) ],
  [ 12, new Map([
    [ "trick", { "next": null, "lines": [
      "They used the same trick as against the Red Legion and the orcs started to fight their non-orcish-allies. ...",
      "After a bloody long fight the orcs went back to their cities. The city of Carlin was rescued. ...",
      "Since then, a woman has always been ruling over Carlin and this statue was made to remind us of their great tactics against the orcs and the Red Legion. ...",
      "So that was the story of Carlin and these Fields of Glory. I hope you liked it. *smiles*"
    ] } ],
    [ "destruction", { "next": null, "lines": [
      "They used the same trick as against the Red Legion and the orcs started to fight their non-orcish-allies. ...",
      "After a bloody long fight the orcs went back to their cities. The city of Carlin was rescued. ...",
      "Since then, a woman has always been ruling over Carlin and this statue was made to remind us of their great tactics against the orcs and the Red Legion. ...",
      "So that was the story of Carlin and these Fields of Glory. I hope you liked it. *smiles*"
    ] } ]
  ]) ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Aneus, the storyteller of the Fields of Glory
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings adventurer ${player.getName()}. What leads you to me?`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye and take care of you!");
}

NPCScript.prototype.onAbandon = function(player) {
  this.say("Good bye and take care!");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onAbandon;

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * Waits for a listener to ask for the story of the Fields of Glory
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "storyteller")) {
      this.say("Well, if you wish I can tell you the story about this place here. The story about the Fields of Glory!");
      continue;
    }
    if(this.matches(input, "story") || this.matches(input, "fields", "of", "glory")) {
      this.say("Ok, sit down and listen. Back in the early days, one of the ancestors of our king Tibianus III wanted to build the best city in whole of Tibia.");
      context.chapter = 2;
      return this.storyState;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Aneus, the storyteller.");
      continue;
    }
    if(this.matches(input, "bruno")) {
      this.say("I don't know much about him. I only know that he is selling fish in the village.");
      continue;
    }
    if(this.matches(input, "marlene")) {
      this.say("A lovely woman. But I give you a hint: Better keep away from her. *grin*");
      continue;
    }
    if(this.matches(input, "graubart")) {
      this.say("I don't know much about him. But he sails much and has seen nearly the whole world.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm a storyteller.");
      continue;
    }

  }

}

NPCScript.prototype.storyState = function*(context) {

  /*
   * NPCScript.storyState
   * Tells the chapter belonging to whichever word the listener picks up
   */

  while(true) {

    let chapter = CHAPTERS.get(context.chapter).get(yield);

    if(chapter === undefined) {
      continue;
    }

    this.sayAll(chapter.lines);

    // The last chapter ends the tale and leaves the listener free to ask about anything else
    if(chapter.next === null) {
      return this.baseState;
    }

    context.chapter = chapter.next;

  }

}

export { NPCScript };
