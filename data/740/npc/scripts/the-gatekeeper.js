import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { VOCATION } from "#player/vocation.js";
import { WAYPOINTS } from "#data/world/waypoints.js";

const MINIMUM_LEVEL = 8;

// The towns she sends people to, which are the ones the Oracle does not offer
const TOWNS = new Map([
  [ "ab'dendriel", WAYPOINTS.ABDENDRIEL ],
  [ "kazordoon", WAYPOINTS.KAZORDOON ],
  [ "darashia", WAYPOINTS.DARAMA ],
  [ "ankrahmun", WAYPOINTS.ANKRAHMUN ]
]);

const VOCATIONS = new Map([
  [ "knight", VOCATION.KNIGHT ],
  [ "paladin", VOCATION.PALADIN ],
  [ "sorcerer", VOCATION.SORCERER ],
  [ "druid", VOCATION.DRUID ]
]);

const TOWN_LIST = "AB'DENDRIEL, KAZORDOON, ANKRAHMUN OR DARASHIA";
const VOCATION_LIST = "KNIGHT, PALADIN, SORCERER, OR DRUID";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes The Gatekeeper, who settles premium characters in the towns beyond the three
   * the Oracle offers
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.say = function(message) {

  /*
   * NPCScript.say
   * Makes the Gatekeeper yell an uppercase response, as the Oracle does
   */

  return this.npc.yell(message.toUpperCase(), CONST.COLOR.LIGHTGREEN);

}

NPCScript.prototype.isEligible = function(player) {

  /*
   * NPCScript.isEligible
   * Returns true for a premium character old enough to choose a home of its own
   */

  return player.isPremium() && player.getLevel() >= MINIMUM_LEVEL;

}

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Turns away anyone she considers a child, which includes every free account
   */

  if(!this.isEligible(player)) {
    this.say("CHILD! COME BACK WHEN YOU HAVE GROWN UP!");
    return null;
  }

  this.say(`${player.getName()}, ARE YOU PREPARED TO FACE YOUR DESTINY?`);

}

NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Holds the queue, and turns away the ineligible even while busy
   */

  if(!this.isEligible(player)) {
    this.say("CHILD! COME BACK WHEN YOU HAVE GROWN UP!");
    return;
  }

  this.say("WAIT UNTIL IT IS YOUR TURN!");

}

NPCScript.prototype.onDefocus = function(player) {
  this.say("COME BACK WHEN YOU ARE PREPARED TO FACE YOUR DESTINY!");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * Waits for the answer that opens the choice of a new home
   */

  if((yield) !== "yes") {
    this.say("COME BACK WHEN YOU ARE PREPARED TO FACE YOUR DESTINY!");
    return null;
  }

  this.say(`IN WHICH TOWN DO YOU WANT TO LIVE: ${TOWN_LIST}?`);

  return this.townState;

}

NPCScript.prototype.townState = function*(context) {

  /*
   * NPCScript.townState
   * Collects a town she actually serves
   */

  let town = yield;

  while(!TOWNS.has(town)) {
    this.say(`${TOWN_LIST}?`);
    town = yield;
  }

  context.town = town;

  this.say(`IN ${town}! AND WHAT PROFESSION HAVE YOU CHOSEN: ${VOCATION_LIST}?`);

  return this.vocationState;

}

NPCScript.prototype.vocationState = function*(context) {

  /*
   * NPCScript.vocationState
   * Collects a profession and warns that the choice cannot be undone
   */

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

  /*
   * NPCScript.confirmState
   * Settles the character in its new home and sends it there
   */

  if((yield) !== "yes") {
    this.say("COME BACK WHEN YOU ARE PREPARED TO FACE YOUR DESTINY!");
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
