import CONST from "#const/constants.json" with { "type": "json" };
import { Tile } from "#world/tile.js";
import { MONSTER } from "#data/monsters/definitions.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the animate dead rune is used on a target: raises a skeleton from a corpse
   * lying on the tile, consuming the corpse and everything left inside it
   */

  // A corpse to raise only lies on a tile in the game world
  if(!(target instanceof Tile)) {
    return false;
  }

  let corpse = target.getCorpse();

  // Nothing on the tile that the dead can be raised from
  if(corpse === null) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  // The skeleton rises where the corpse lies and fights for whoever raised it
  if(!gameServer.world.creatureHandler.summonCreature(source, MONSTER.SKELETON, target.getPosition())) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  corpse.remove();

  return true;

}
