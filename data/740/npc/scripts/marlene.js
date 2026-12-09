import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

// The answers she gives in more than one line, in the order the source speaks them
const SEQUENCES = new Map([
  [ "aneus", [
    "A very nice person. He has a great story to tell with big fights and much magic. Just ask him for his story. ...",
    "I heard that he came from far, far away. He must have seen soooo many countries, cities, different races. ...",
    "He must have collected so much wisdom. *sigh* I wish I could also travel around the world. ...",
    "I would try to visit as many cities and meet as many beings as possible. Who knows what strange races I will meet? ...",
    "Maybe I can also find a lovely new dress for me. I have been looking for one for months now but never found a good one. Maybe... *keeps on babbling*"
  ] ],
  [ "seamonster", [
    "Only some days ago I was at the docks late in the night and was looking for my husband's ship when suddenly a known noise appeared near the docks. ...",
    "I know this noise very well because it is the noise of a ship sailing very fast. I searched the horizon in hope to see my husbands ship. ...",
    "But instead of a ship I saw a huge shape far away. It was like a big snake swimming in the sea. ...",
    "I couldn't see it clearly because of the fog but I think I saw two lava-red eyes glowing in the nightly fog. ...",
    "I ran into the house and hoped that my husband would arrive safely from fishing. And after one hour he finally arrived. ...",
    "I told him about what I saw but he didn't believe me because he never saw anything like that in all the years before. But you believe me right? Go and convince yourself. ...",
    "Just go to the docks at exactly midnight and be very quiet. Look at the horizon and maybe you will hear and see it, too!"
  ] ],
  [ "rumour", [
    "Well, I heard about evil beings living in a dungeon below us. So once I tried to find them and went down the hole far to the southwest. ...",
    "I'm pretty curious, you know. *smiles* So I took the coat of invisibility from my husband and went down there. At first I only found some spiders, snakes, and wolves. ...",
    "But after some time I found a ladder to a deeper level of the dungeon but I didn't dare to go down there because I heard many voices. ...",
    "The voices were very strange and I ran back to my house because they were very loud and very angry. I hope they will never get the idea to attack the surface beings. ...",
    "I heard they are allmighty and have incredible powers! I already packed our stuff for an emergency escape. You never know. Maybe they plan to conquer the whole world. ...",
    "I bet that they look very ugly. Most mighty monsters look very ugly. Hmm, you seem to be .very strong. Maybe you can go deeper and explore the area. But be careful, please. ...",
    "I heard that they can kill humans with only one hit! And that they have magic abilities twenty times stronger than the mightiest sorcerer in our world."
  ] ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Marlene's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ahhh, welcome ${player.getName()}! Say, have you already heard the latest news about the seamonster, Aneus, or the rumours in this area?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye and come again for another small talk! *waves with her hand at you*");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    let sequence = this.findSequence(input, SEQUENCES);

    if(sequence !== null) {
      this.sayAll(sequence);
      continue;
    }

    if(this.matches(input, "name")) {
      this.say("My name is Marlene.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm Bruno's wife. Besides: Have you already heard the latest news about the seamonster, Aneus, or the rumours in this area?");
      continue;
    }
    if(this.matches(input, "bruno")) {
      this.say("Bruno is a wonderful husband. But he is seldom at home. *looks a little bit sad*");
      continue;
    }
    if(this.matches(input, "graubart")) {
      this.say("Ah, old Graubart. A very nice person. But he is strange. He always is busy when I want to talk to him. *lost in thoughts*");
      continue;
    }
    if(this.matches(input, "yes", "maybe")) {
      this.say("Yes, maybe one day. *sigh*");
      continue;
    }
    if(this.matches(input, "thank", "you")) {
      this.say("My pleasure, I always enjoy sharing interesting stories.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Good bye and come again for some other rumours! *waves with her hand at you*");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Good bye and come again for some other rumours! *waves with her hand at you*");
}

export { NPCScript };
