const Travel = function() {

  /*
   * Travel
   * Provides shared NPC travel behaviour
   */

}

Travel.prototype.travelOffer = function(player, travelOffer) {

  /*
   * Travel.travelOffer
   * Returns the question used to confirm travel
   */

  return `Do you seek a passage to ${travelOffer.port} for ${travelOffer.fare} gold?`;

}

Travel.prototype.travelDecline = function(player, travelOffer) {

  /*
   * Travel.travelDecline
   * Returns the response used when travel is declined
   */

  return "We would like to serve you some time.";

}

Travel.prototype.travelBlocked = function(player, travelOffer) {

  /*
   * Travel.travelBlocked
   * Returns the response used when combat blocks travel
   */

  return "First get rid of those blood stains! You are not going to ruin my vehicle!";

}

Travel.prototype.travelNoLevel = function(player, travelOffer) {

  /*
   * Travel.travelNoLevel
   * Returns the response used when the player's level is too low
   */

  return `You need to be at least level ${travelOffer.level}.`;

}

Travel.prototype.travelNoMoney = function(player, travelOffer) {

  /*
   * Travel.travelNoMoney
   * Returns the response used when the player cannot afford travel
   */

  return "You don't have enough money.";

}

Travel.prototype.travelNoPremium = function(player, travelOffer) {

  /*
   * Travel.travelNoPremium
   * Returns the response used when travel requires premium
   */

  return "I'm sorry, but you need a premium account in order to travel onboard our ships.";

}

Travel.prototype.travelSuccess = function(player, travelOffer) {

  /*
   * Travel.travelSuccess
   * Returns the response used when travel begins
   */

  return "Set the sails!";

}

Travel.prototype.travelState = function*({ player, travelOffer }) {

  /*
   * Travel.travelState
   * Applies a generic travel state for captains
   */

  this.say(this.travelOffer(player, travelOffer));

  // Confirm yes / no
  if(!this.isConfirmation(yield)) {
    this.say(this.travelDecline(player, travelOffer));
    return this.baseState;
  }

  // Confirm pz-lock
  if(travelOffer.blockedByCombat && player.isInCombat()) {
    this.say(this.travelBlocked(player, travelOffer));
    return this.baseState;
  }

  // Confirm level
  if(player.getLevel() < travelOffer.level) {
    this.say(this.travelNoLevel(player, travelOffer));
    return this.baseState;
  }

  // Confirm gold
  if(travelOffer.fare > 0 && !gameServer.world.exchangeSystem.hasGold(player, travelOffer.fare)) {
    this.say(this.travelNoMoney(player, travelOffer));
    return this.baseState;
  }

  // Confirm premium
  if(travelOffer.premium && !player.isPremium()) {
    this.say(this.travelNoPremium(player, travelOffer));
    return this.baseState;
  }

  // Charge fare
  if(travelOffer.fare > 0 && !gameServer.world.exchangeSystem.takeGold(player, travelOffer.fare)) {
    this.say(this.travelNoMoney(player, travelOffer));
    return this.baseState;
  }

  // Complete
  this.say(this.travelSuccess(player, travelOffer));
  gameServer.world.creatureHandler.teleportCreature(player, travelOffer.destination);

  return this.baseState;

}

export { Travel };
