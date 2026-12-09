import CONST from "#const/constants.json" with { "type": "json" };

import { WAYPOINTS } from "#data/world/waypoints.js";
import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { VOCATION } from "#player/vocation.js";

const TOWNS = new Map([
  [ "carlin", WAYPOINTS.CARLIN ],
  [ "edron", WAYPOINTS.EDRON ],
  [ "thais", WAYPOINTS.THAIS ],
  [ "venore", WAYPOINTS.VENORE ]
]);

const VOCATIONS = new Map([
  [ "knight", VOCATION.KNIGHT ],
  [ "paladin", VOCATION.PALADIN ],
  [ "sorcerer", VOCATION.SORCERER ],
  [ "druid", VOCATION.DRUID ]
]);

const VOCATION_LIST = "KNIGHT, PALADIN, SORCERER, OR DRUID";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes the Oracle, who sends level-eight rookgaardians to their chosen mainland home.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.say = function(message) {
  return this.npc.yell(message.toUpperCase(), CONST.COLOR.LIGHTGREEN);
}

NPCScript.prototype.onFocus = function(player) {

  if(player.getLevel() < 8) {
    this.say("CHILD! COME BACK WHEN YOU HAVE GROWN UP!");
    return null;
  }

  this.say(`${player.getName()}, ARE YOU PREPARED TO FACE YOUR DESTINY?`);

}

NPCScript.prototype.onBusy = function(player) {

  if(player.getLevel() < 8) {
    this.say("CHILD! COME BACK WHEN YOU HAVE GROWN UP!");
    return;
  }

  this.say("WAIT UNTIL IT IS YOUR TURN!");

}

NPCScript.prototype.onDefocus = function() {
  this.say("COME BACK WHEN YOU ARE PREPARED TO FACE YOUR DESTINY!");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

NPCScript.prototype.baseState = function*() {

  if((yield) === "yes") {
    return this.townState;
  }

  this.say("COME BACK WHEN YOU ARE PREPARED TO FACE YOUR DESTINY!");

  return null;

}

NPCScript.prototype.townState = function*(context) {

  let townList = context.player.isPremium()
    ? "CARLIN, EDRON, THAIS, OR VENORE"
    : "CARLIN, THAIS, OR VENORE";

  this.say(`IN WHICH TOWN DO YOU WANT TO LIVE: ${townList}?`);

  let town = yield;

  while(!TOWNS.has(town) || (town === "edron" && !context.player.isPremium())) {
    if(town === "edron" && !context.player.isPremium()) {
      this.say("YOU NEED A PREMIUM ACCOUNT IN ORDER TO GO THERE!");
    } else {
      this.say(`${townList}?`);
    }
    town = yield;
  }

  context.town = town;
  this.say(`IN ${town}! AND WHAT PROFESSION HAVE YOU CHOSEN: ${VOCATION_LIST}?`);

  return this.vocationState;

}

NPCScript.prototype.vocationState = function*(context) {

  let vocation = yield;

  while(!VOCATIONS.has(vocation)) {
    this.say(`${VOCATION_LIST}?`);
    vocation = yield;
  }

  context.vocation = vocation;
  this.say(`A ${vocation}! ARE YOU SURE? THIS DECISION IS IRREVERSIBLE!`);

  return this.confirmState;

}

NPCScript.prototype.confirmState = function*(context) {

  if((yield) !== "yes") {
    return null;
  }

  let player = context.player;
  let destination = TOWNS.get(context.town);

  player.setTemplePosition(destination);
  player.setVocation(VOCATIONS.get(context.vocation));

  this.say("SO BE IT!");
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

  if(gameServer.world.creatureHandler.teleportCreature(player, destination.copy())) {
    gameServer.world.sendMagicEffect(destination, CONST.EFFECT.MAGIC.TELEPORT);
  }

  return null;

}

export { NPCScript };
