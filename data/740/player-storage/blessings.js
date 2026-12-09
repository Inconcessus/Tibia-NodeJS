import CONST from "#const/constants.json" with { "type": "json" };
import { PLAYER_STORAGE } from "./identifiers.js";

const Blessings = function() {

  /*
   * Class Blessings
   * The five blessings of the pilgrimage of ashes, kept one to a quest value by the priests
   */

}

Blessings.prototype.getValue = function(player, blessing) {

  /*
   * Blessings.getValue
   * What the priest wrote down for this blessing, which is zero before anybody blessed the player
   */

  let value = player.storage.getStorage(blessing);

  if(value === null) {
    return 0;
  }

  return value;

}

Blessings.prototype.has = function(player, blessing) {

  /*
   * Blessings.has
   * Returns true once the player received the blessing
   */

  return this.getValue(player, blessing) > 0;

}

Blessings.prototype.hasSparkOfThePhoenix = function(player) {
  return this.has(player, PLAYER_STORAGE.BLESSING_SPARK_OF_THE_PHOENIX);
}

Blessings.prototype.hasSparkEarthPart = function(player) {
  return this.has(player, PLAYER_STORAGE.BLESSING_SPARK_EARTH_PART);
}

Blessings.prototype.grantSparkEarthPart = function(player) {
  player.setStorage(PLAYER_STORAGE.BLESSING_SPARK_EARTH_PART, 1);
}

Blessings.prototype.completeSparkOfThePhoenix = function(player) {
  player.setStorage(PLAYER_STORAGE.BLESSING_SPARK_OF_THE_PHOENIX, 1);
  player.setStorage(PLAYER_STORAGE.BLESSING_SPARK_EARTH_PART, 0);
}

Blessings.prototype.isFavouredByPhoenix = function(player) {
  return player.storage.getStorage(PLAYER_STORAGE.PHOENIX_EGG_FAVOUR) === 1;
}

Blessings.prototype.grant = function(script, player, offer) {

  /*
   * Blessings.grant
   * Takes the donation and blesses the player. The priest supplies its own lines, and hears back
   * whether the blessing was given so it can go on with its own part of the rite
   */

  let { blessing, value = 1, cost = 0, success, already = "You already possess this blessing.", poor = "You do not have enough gold." } = offer;

  if(this.has(player, blessing)) {
    script.say(already);
    return false;
  }

  if(cost > 0 && !gameServer.world.exchangeSystem.takeGold(player, cost)) {
    script.say(poor);
    return false;
  }

  player.setStorage(blessing, value);
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
  script.say(success);

  return true;

}

const BLESSINGS = new Blessings();

export { BLESSINGS };
