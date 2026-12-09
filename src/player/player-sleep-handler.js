const SleepHandler = function(player) {

  /*
   * Class SleepHandler
   * Wrapper for the sleep handler for players
   */

  this.player = player;
  this.sleep = null;

}

SleepHandler.prototype.setSleeping = function(idOne, positionOne, idTwo, positionTwo) {

  /*
   * SleepHandler.setSleeping
   * Sets the player to sleeping
   */

  this.sleep = new Object({
    "time": Date.now(),
    "sections": [{
      "id": idOne,
      "position": positionOne,
    }, {
      "id": idTwo,
      "position": positionTwo
    }]
  });

}

SleepHandler.prototype.toJSON = function() {

  /*
   * SleepHandler.toJSON
   * Serializes the class to JSON
   */

  return this.sleep;

}

export { SleepHandler }
