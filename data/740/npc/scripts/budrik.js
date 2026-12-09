import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Budrik, the foreman of the Kazordoon mines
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
      this.say("I am the foreman of this mine.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Budrik Deepdigger, son of Earth, from the Molten Rock.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Precisely ${gameServer.world.clock.getTimeString()}, young one.`);
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I am a miner, ask someone else.");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("We understand the ways of the earth like nobody else does.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("In the deeper mines we discover some nasty beasts now and then.");
      continue;
    }
    if(this.matches(input, "dungeon") || this.matches(input, "mines")) {
      this.say("This is no funhouse. Leave the miners and their drilling-worms alone and get out! We have already enough trouble without you.");
      continue;
    }
  }

}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hiho, Hiho ${player.getName()}.`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Just a minute ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Bye, bye.");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;

NPCScript.prototype.onAbandon = function(player) {
  this.say("Bye, bye.");
}

export { NPCScript };
