import CONST from "#const/constants.json" with { "type": "json" };

const Healer = function() {

  /*
   * Healer
   * Provides shared NPC healing behaviour
   */

}

Healer.prototype.healHealth = function(player) {

  /*
   * Healer.healHealth
   * Returns the minimum health restored by the healer
   */

  return 40;

}

Healer.prototype.healBurn = function(player) {

  /*
   * Healer.healBurn
   * Returns the response used when curing burning
   */

  return "You are burning. I will help you.";

}

Healer.prototype.healPoison = function(player) {

  /*
   * Healer.healPoison
   * Returns the response used when curing poison
   */

  return "You are poisoned. I will help you.";

}

Healer.prototype.healWounds = function(player) {

  /*
   * Healer.healWounds
   * Returns the response used when restoring health
   */

  return "You are looking really bad. Let me heal your wounds.";

}

Healer.prototype.healHealthy = function(player) {

  /*
   * Healer.healHealthy
   * Returns the response used when no remedy is needed
   */

  return "You aren't looking that bad. Sorry, I can't help you. But if you are looking for additional protection you should go on the pilgrimage of ashes.";

}

Healer.prototype.cureCondition = function(player, condition) {

  /*
   * Healer.cureCondition
   * Removes a condition, or false when the player is free of it
   */

  if(!player.hasCondition(condition)) {
    return false;
  }

  player.removeCondition(condition);

  return true;

}

Healer.prototype.restoreHealth = function(player) {

  /*
   * Healer.restoreHealth
   * Restores the player's health, or false when they are not hurt enough to need it
   */

  let health = this.healHealth(player);

  if(player.getHealth() >= health) {
    return false;
  }

  gameServer.world.combatHandler.applyHealing(this.npc, player, health - player.getHealth());

  return true;

}

Healer.prototype.healPlayer = function(player) {

  /*
   * Healer.healPlayer
   * Cures every condition and restores health, announcing the most pressing remedy or the healthy reply
   */

  let curedBurn = this.cureCondition(player, CONST.CONDITION.BURN);
  let curedPoison = this.cureCondition(player, CONST.CONDITION.POISON);
  let restoredHealth = this.restoreHealth(player);

  if(curedBurn) {
    gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);
    this.say(this.healBurn(player));
    return;
  }

  if(curedPoison) {
    gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);
    this.say(this.healPoison(player));
    return;
  }

  if(restoredHealth) {
    gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
    this.say(this.healWounds(player));
    return;
  }

  let response = this.healHealthy(player);

  // A healer may stay silent for a visitor who needs nothing
  if(response === null) {
    return;
  }

  this.say(response);

}

export { Healer };
