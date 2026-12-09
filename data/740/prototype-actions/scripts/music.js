import CONST from "#const/constants.json" with { "type": "json" };

export default function playMusic(player, item, tile) {

  gameServer.world.sendMagicEffect(item.getParent().getPosition(), CONST.EFFECT.MAGIC.SOUND_GREEN);

}
