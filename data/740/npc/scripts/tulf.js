import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Tulf, captain of the emperor's bodyguards
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * Everything he answers, and nothing else
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "job") || this.matches(input, "shop")) {
      this.say("I am the captain of the emperor's personal bodyguards.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Tulf Beardweaver, son of Earth, from the Dragoneaters.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Sorry, I am on duty!");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("If you go to a dwarfs' city, do as the dwarfs do.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("I doubt anyone can make it through our lines of defense.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("I despise the habit to challenge the prisoners of Dwarcatra or provoke the boys in the mines.");
      continue;
    }
    if(this.matches(input, "mines")) {
      this.say("The mines aren't meant for foreigners. The miners there have enough troubles.");
      continue;
    }
    if(this.matches(input, "bodyguard")) {
      this.say("We keep up law and order here, though the boys would rather need some practice like taking care for the trouble in the mines.");
      continue;
    }
  }

}

NPCScript.prototype.onFocus = function(player) {
  this.say("Hiho! <mumbles>");
}

NPCScript.prototype.onBusy = function(player) {
  this.say("Silence youngster!");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Yeah, bye.");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;

NPCScript.prototype.onAbandon = function(player) {
  this.say("Yeah, bye.");
}

export { NPCScript };
