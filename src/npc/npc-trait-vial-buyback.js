import CONST from "#const/constants.json" with { "type": "json" };

const VialBuyback = function() {

  /*
   * VialBuyback
   * Provides shared NPC empty-vial buyback behaviour
   */

}

VialBuyback.prototype.vialDepositRate = function(player) {

  /*
   * VialBuyback.vialDepositRate
   * Returns the amount of gold paid per vial
   */

  return 5;

}

VialBuyback.prototype.vialDepositNone = function(player) {

  /*
   * VialBuyback.vialDepositNone
   * Returns the response used when the player has no empty vials
   */

  return "You don't have any empty vials.";

}

VialBuyback.prototype.vialDepositDecline = function(player) {

  /*
   * VialBuyback.vialDepositDecline
   * Returns the response used when a vial buyback is declined
   */

  return "Hmm, but please keep Tibia litter free.";

}

VialBuyback.prototype.vialDepositPaid = function(player, price) {

  /*
   * VialBuyback.vialDepositPaid
   * Returns the response used after paying for empty vials
   */

  return `Here you are ... ${price} gold.`;

}

VialBuyback.prototype.vialDepositState = function*({ player }) {

  /*
   * VialBuyback.vialDepositState
   * Buys back every empty vial the visitor carries, confirming first and answering the outcome
   */

  const ITEM_ID_VIAL = 2006;

  // Declined
  if(!this.isConfirmation(yield)) {
    this.say(this.vialDepositDecline(player));
    return this.baseState;
  }

  let amount = gameServer.world.exchangeSystem.countFluidContainers(player, ITEM_ID_VIAL, CONST.FLUID.NONE);

  // Not possible: only empty vials are bought back
  if(amount < 1 || !gameServer.world.exchangeSystem.takeFluidContainers(player, ITEM_ID_VIAL, CONST.FLUID.NONE, amount)) {
    this.say(this.vialDepositNone(player));
    return this.baseState;
  }

  let price = amount * this.vialDepositRate(player);

  gameServer.world.exchangeSystem.giveGold(player, price);
  this.say(this.vialDepositPaid(player, price));

  // Return to base state
  return this.baseState;

}

export { VialBuyback };
