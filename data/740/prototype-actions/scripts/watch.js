import CONST from "#const/constants.json" with { "type": "json" };

export default function watch(player) {

  /*
   * watch
   * Reads the world clock aloud to the player as an HH:MM readout
   */

  player.sendServerMessage(`The time is ${gameServer.world.clock.getTimeString()}.`, CONST.COLOR.WHITE);

}
