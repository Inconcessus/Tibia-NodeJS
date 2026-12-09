import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Elf Guard's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ashari ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Asha Thrazi.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is unimportant, only my duty does matter.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a guardian of this town. I have no time to chat!");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "tha", "shi", "ab", "dendriel")) {
      this.say("In the crude human language you would translate it with 'My life for Ab'Dendriel' or even 'I am one with Ab'Dendriel'.");
      continue;
    }
    if(this.matches(input, "town") || this.matches(input, "city") || this.matches(input, "ab", "dendriel")) {
      this.say("This is the elven town of Ab'Dendriel.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("The city of the humans lies somewhere far to the south beyond the mountains of the dwarfs.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("This city of humankind is located to the west of our area.");
      continue;
    }
    if(this.matches(input, "kazordoon")) {
      this.say("The dwarfish settlement is hidden somewhere in the mountains in the south.");
      continue;
    }
    if(this.matches(input, "elf") || this.matches(input, "elves")) {
      this.say("The elves of this city are the casts of the Cenath, the Kuridai, and the Deraisim.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("The Cenath are magic users. Look for them on the upper levels of the town.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("The Kuridai are the smiths and craftsmen. Look for them in the underground parts of the city.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("The Deraisim are scouts and hunters. You may find them on the groundlevel of the city.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("The Abdaisim are wanderers. Since they live as nomads and travel the world you won't find them here.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("There are no Teshial.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He is not allowed to enter this city.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Such a thing is a human concept. We have no need for that, though some Kuridai might think otherwise.");
      continue;
    }
    if(this.matches(input, "spell") || this.matches(input, "magic")) {
      this.say("Ask around in Ab'Dendriel. Many elves can teach you something about magic. The Cenath love magic most of all.");
      continue;
    }
    if(this.matches(input, "armor") || this.matches(input, "weapon")) {
      this.say("If you are looking for that kind of equipment you should ask a Kuridai.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Ask some Deraisim where you can get food.");
      continue;
    }
    if(this.matches(input, "bahaha", "aka")) {
      this.say("This means 'Take your punishment, defiler'.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
