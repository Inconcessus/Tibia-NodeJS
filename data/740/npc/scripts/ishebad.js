import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Promotion } from "#npc/npc-trait-promotion.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Ishebad's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: vocation promotion
Object.assign(NPCScript.prototype, Promotion.prototype);
NPCScript.prototype.onFocus = function() {
  this.say("Be mourned, pilgrim in flesh.");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}!`);
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {
    let input = yield;

    if(this.matches(input, "promotion")) {
      return this.promotionState;
    }
    if(this.matches(input, "name")) {
      this.say("I am Ishebad the chosen.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time does not matter to the undead.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("The temple will take care of your spiritual matters.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("Our immortal ruler, may he be blessed, is the keeper of our enlightenment and our saviour.");
      continue;
    }
    if(this.matches(input, "ashmunrah")) {
      this.say("The fallen pharaoh did not see it was time to step back and let his son rule. So he met the fate that he deserved.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("The scarabs are keepers of secrets. Some secrets are not ment for your mortals. Ever keep that in mind.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("This world just awaits the wisdom of our pharaoh. It needs that wisdom and will soon learn to appreciate it.");
      continue;
    }
    if(this.matches(input, "carlin") || this.matches(input, "thais") || this.matches(input, "edron") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "ab", "dendriel")) {
      this.say("Other cities are of no importance. Ankrahmun will become the center of the known world anyways.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("The rule of our beloved pharaoh will soon spread this continent and one day the whole known world.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("This village is so insignificant that our wise pharaoh has choosen to ignore it.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Some lunatic who was driven mad by the heat of the desert and dehydration.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("Our city will become the capital of a worldwide empire.");
      continue;
    }
    if(this.matches(input, "job") || this.matches(input, "arkhothep")) {
      this.say("The pharaoh wants not to be disturbed. I am his grand vizier and responsible for the daily affairs of the city and promotions of heroes.");
      continue;
    }
    if(this.matches(input, "mortality")) {
      this.say("If you please our pharaoh, he will reward you and free you from your mortality.");
      continue;
    }
    if(this.matches(input, "ascension") || this.matches(input, "uthun") || this.matches(input, "akh", "rah", "uthun") || this.matches(input, "akh") || this.matches(input, "rah")) {
      this.say("Consult a priest to learn how you could achieve ascension.");
      continue;
    }
    if(this.matches(input, "undead") || this.matches(input, "undeath")) {
      this.say("Undeath is only for the choosen.");
      continue;
    }
    if(this.matches(input, "mourn")) {
      this.say("You mortals are all to be mourned for your miserable existance.");
      continue;
    }
    if(this.matches(input, "eremo")) {
      this.say("It is said that he lives on a small island near Edron. Maybe the people there know more about him.");
      continue;
    }

  }

}

NPCScript.prototype.onIdle = function(player) {
  this.say("This person will never achieve ascension that way!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("This person will never achieve ascension that way!");
}

export { NPCScript };
