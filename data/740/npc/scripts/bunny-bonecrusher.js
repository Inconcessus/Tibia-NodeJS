import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";
import { SEX } from "#player/sex.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Bunny Bonecrusher's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: insult handling
Object.assign(NPCScript.prototype, InsultHandler.prototype);

NPCScript.prototype.insultBurnOptions = function(player) {
  return {
    "playerEffect": CONST.EFFECT.MAGIC.MAGIC_GREEN,
    "npcEffect": CONST.EFFECT.MAGIC.EXPLOSIONAREA
  };
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Salutations, commoner ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("LONG LIVE THE QUEEN!");
}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * Every answer of his is a plain keyword: what is left for the script is his temper
   */

  while(true) {

    let input = yield;

    if(this.isInsult(input)) {
      this.punishInsult(player);
      continue;
    }

    if(this.matches(input, "job")) {
      if(player.getSex().getSex() === SEX.FEMALE) {
        this.say("I am the general of the queen's army! You really should consider to join, sister.");
      } else {
        this.say("I am the general of the queen's army and have not the time to explain this concept to you.");
      }
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "mission")) {
      if(player.getSex().getSex() === SEX.FEMALE) {
        this.say("Sometimes the queen calls for heroines. Keep eyes and ears open!");
      } else {
        this.say("Yeah. Entrusting a male with an important quest. Get serious!");
      }
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("Are you suggesting I am corruptible?");
      return this.sellState;
    }
    if(this.matches(input, "news") || this.matches(input, "report")) {
      this.say("Our reports are only for internal use.");
      continue;
    }
    if(this.matches(input, "queen")) {
      this.say("HAIL TO QUEEN ELOISE, OUR NOBLE LEADER!");
      continue;
    }
    if(this.matches(input, "leader")) {
      this.say("Queen Eloise is a fine leader for our fair town, indeed!");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("We are in constant training and in perfect health.");
      continue;
    }
    if(this.matches(input, "join", "army")) {
      this.say("Sorry, we dont recruit foreigners. Perhaps you can join by doing a quest for the queen.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "guard")) {
      this.say("The army protects the defenceless males of our city. Our elite forces are the Green Ferrets.");
      continue;
    }
    if(this.matches(input, "green", "ferrets")) {
      this.say("Our elite forces are trained by rangers and druids. In the woods they are only second to some elves.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The castle is not meant for defence but as a residence for the royal family.");
      continue;
    }
    if(this.matches(input, "subject")) {
      this.say("Our citizens have the luck to live under the wise rule of our beloved queen!");
      continue;
    }
    if(this.matches(input, "dogs", "of", "war")) {
      this.say("They are a men's club, mainly concerned about bragging and drinking alcohol.");
      continue;
    }
    if(this.matches(input, "knights", "of", "noodles")) {
      this.say("They are rumoured to be skilled fighters. Then again, in the land of the blind...");
      continue;
    }
    if(this.matches(input, "druid")) {
      this.say("They are our main magic support and play a major role in our battletactics.");
      continue;
    }
    if(this.matches(input, "battletactics") || this.matches(input, "tactics")) {
      this.say("Our tactic is to kiss.");
      continue;
    }
    if(this.matches(input, "kiss")) {
      this.say("K.I.S.S.! Keep It Simple, Stupid! Complicated tactics are to easy to be crushed by a twist of fate.");
      continue;
    }
    if(this.matches(input, "bloodblade")) {
      this.say("Old man. I can't tell what's worse for the shape of Thais' army.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("It's just a rotten hideout for drunks and men too lazy to do some serious work.");
      continue;
    }
    if(this.matches(input, "city")) {
      this.say("Our city blends in with the nature surrounding it. Our druids take care of that.");
      continue;
    }
    if(this.matches(input, "bonecrusher") || this.matches(input, "sister")) {
      this.say("Our family serves in the Carlin army since uncounted generations!");
      continue;
    }
    if(this.matches(input, "bambi") || this.matches(input, "blossom") || this.matches(input, "busty") || this.matches(input, "family")) {
      this.say("She is one of my beloved sisters and serves Carlin as a town guard.");
      continue;
    }
    if(this.matches(input, "fenbala") || this.matches(input, "barbara")) {
      this.say("She is one of our Green Ferrets and one of the queen's bodyguards.");
      continue;
    }
    if(this.matches(input, "cornelia") || this.matches(input, "armor")) {
      this.say("Cornelia forges the armor necessary for our troops.");
      continue;
    }
    if(this.matches(input, "rowenna") || this.matches(input, "weapon")) {
      this.say("Rowenna is responsible for our troops' supply with weapons.");
      continue;
    }
    if(this.matches(input, "legola")) {
      this.say("She is a distant cousin of mine and my sisters.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Believe it or not. I killed him two times with my own bow, but some unholy forces rise him again and again.");
      continue;
    }
    if(this.matches(input, "join")) {
      this.say("Join what?");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I whorship Banor, the first warrior!");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("He is the idol for all fighting women and a reminder of what a man could become, if he could jump over his own shadow!");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("Don't mention the dark one in the city of life!");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("We cleared the woods around Carlin from most of them. But lately more and more showed up again.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I am sure only a woman could muster the courage and strength to wield this weapon of myth.");
      continue;
    }
    if(this.matches(input, "graveyard") || this.matches(input, "cemetary") || this.matches(input, "crypt")) {
      this.say("Bah! Just men's tales! Who believes in such bullshit? Perhaps we should put some men there over night and see what happens. Hehehe!");
      continue;
    }

  }

}

NPCScript.prototype.sellState = function*({ player }) {

  if(this.isConfirmation(yield)) {
    this.punishInsult(player);
  } else {
    this.say("You should be careful with your words!");
  }

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("SILENCE! I am busy!");
}

export { NPCScript };
