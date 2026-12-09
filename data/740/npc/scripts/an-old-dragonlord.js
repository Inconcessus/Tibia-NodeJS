import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({ WHITE_MUSHROOM: 2787, DRAGONFETISH: 2319 });

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes the old dragonlord, who has no conversation at all: everything he does he does the
   * moment he is greeted, and then he sends the visitor away again
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.payDragonfetish = function(player) {

  /*
   * NPCScript.payDragonfetish
   * Takes the one mushroom off the visitor and pays for it, which he does for each of them once
   */

  let fetish = gameServer.database.createThing(ITEM_ID.DRAGONFETISH);

  if(fetish === null) {
    return false;
  }

  // The mushroom is gone the moment he has it: only take it for a fetish he can hand back
  if(!player.equipment.hasSufficientInventorySpace([ fetish ])) {
    fetish.cleanup();
    return false;
  }

  if(!gameServer.world.exchangeSystem.takeCarriedItems(player, ITEM_ID.WHITE_MUSHROOM, 1)) {
    fetish.cleanup();
    return false;
  }

  if(!gameServer.world.questSystem.addQuestReward(player, fetish)) {
    fetish.cleanup();
    return false;
  }

  player.setStorage(PLAYER_STORAGE.DRAGONS_CEMETERY_DRAGONFETISH, 1);

  return true;

}

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * His three greetings, in the order the source tries them. Returning null ends the conversation
   * immediately, which is the Idle every one of his rules carries
   */

  let paid = player.storage.getStorage(PLAYER_STORAGE.DRAGONS_CEMETERY_DRAGONFETISH) !== null;

  if(!paid && player.equipment.carriesItem(ITEM_ID.WHITE_MUSHROOM) && this.payDragonfetish(player)) {
    this.say("AHHH MUSHRRROOOMSSS! NOW MY PAIN WILL BE EASSSED FOR A WHILE! TAKE THISS AND LEAVE THE DRAGONSSS' CEMETERY AT ONCE!");
    return null;
  }

  if(paid) {
    this.say("LEAVE THE DRAGONS' CEMETERY AT ONCE!");
    return null;
  }

  this.say("AHHHH THE PAIN OF AGESSS! I NEED MUSSSSHRROOOMSSS TO EASSSE MY PAIN! BRRRING ME MUSHRRROOOMSSS!");

  return null;

}

export { NPCScript };
