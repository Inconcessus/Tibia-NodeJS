const Promotion = function() {

  /*
   * Promotion
   * Provides shared NPC vocation promotion behaviour
   */

}

Promotion.prototype.promotionCost = function(player) {

  /*
   * Promotion.promotionCost
   * Returns the cost of a vocation promotion
   */

  return 20000;

}

Promotion.prototype.promotionOffer = function(player, cost) {

  /*
   * Promotion.promotionOffer
   * Returns the vocation promotion question
   */

  return `Do you want to be promoted in your vocation for ${cost} gold?`;

}

Promotion.prototype.promotionDecline = function(player) {

  /*
   * Promotion.promotionDecline
   * Returns the response used when a promotion is declined
   */

  return "Ok, then not.";

}

Promotion.prototype.promotionAlreadyPromoted = function(player) {

  /*
   * Promotion.promotionAlreadyPromoted
   * Returns the response used when the player is already promoted
   */

  return "You are already promoted.";

}

Promotion.prototype.promotionNoLevel = function(player, level) {

  /*
   * Promotion.promotionNoLevel
   * Returns the response used when the player's level is too low
   */

  return `You need to be at least level ${level} in order to be promoted.`;

}

Promotion.prototype.promotionNoMoney = function(player, cost) {

  /*
   * Promotion.promotionNoMoney
   * Returns the response used when the player cannot afford promotion
   */

  return "You do not have enough money.";

}

Promotion.prototype.promotionNoPremium = function(player) {

  /*
   * Promotion.promotionNoPremium
   * Returns the response used when the player is not premium
   */

  return "You need a premium account in order to promote.";

}

Promotion.prototype.promotionSuccess = function(player) {

  /*
   * Promotion.promotionSuccess
   * Returns the response used after a successful promotion
   */

  return "Congratulations! You are now promoted. Visit the sage Eremo for new spells.";

}

Promotion.prototype.promotionState = function*({ player }) {

  /*
   * Promotion.promotionState
   * Confirms the promotion and grants it
   */

  let level = 20;
  let cost = this.promotionCost(player);

  this.say(this.promotionOffer(player, cost));

  if(!this.isConfirmation(yield)) {
    this.say(this.promotionDecline(player));
    return this.baseState;
  }

  if(player.hasPromotion() || player.getVocation().getPromotedVocation() === null) {
    this.say(this.promotionAlreadyPromoted(player));
    return this.baseState;
  }

  if(player.getLevel() < level) {
    this.say(this.promotionNoLevel(player, level));
    return this.baseState;
  }

  let exchangeSystem = gameServer.world.exchangeSystem;

  if(!exchangeSystem.hasGold(player, cost)) {
    this.say(this.promotionNoMoney(player, cost));
    return this.baseState;
  }

  if(!player.isPremium()) {
    this.say(this.promotionNoPremium(player));
    return this.baseState;
  }

  if(!exchangeSystem.takeGold(player, cost)) {
    this.say(this.promotionNoMoney(player, cost));
    return this.baseState;
  }

  if(!player.setPromotion()) {
    exchangeSystem.giveGold(player, cost);
    return this.baseState;
  }

  this.say(this.promotionSuccess(player));

  return this.baseState;

}

export { Promotion };
