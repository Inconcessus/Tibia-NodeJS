import CONST from "#const/constants.json" with { "type": "json" };

export default function timetile(time) {

  /*
   * Function statue
   * Example callback implement when time changes
   */

  let effects = new Array(
    CONST.EFFECT.MAGIC.SOUND_GREEN,
    CONST.EFFECT.MAGIC.SOUND_RED,
    CONST.EFFECT.MAGIC.SOUND_YELLOW,
    CONST.EFFECT.MAGIC.SOUND_PURPLE,
    CONST.EFFECT.MAGIC.SOUND_BLUE,
    CONST.EFFECT.MAGIC.SOUND_WHITE
  );

  // All players
  for(let player of gameServer.world.playerHandler.getConnectedPlayers()) {
    gameServer.world.sendMagicEffect(player.getPosition(), effects.random());
  }

}
