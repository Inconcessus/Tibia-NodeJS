import CONST from "#const/constants.json" with { "type": "json" };

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: summons the creature identifier
   * carried in the properties. Resolving a spoken name to an identifier is the caster's concern
   * (the player spell does it), so the effect itself only ever deals in identifiers
   */

  let id = properties.get("id");

  if(id === null) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  if(!gameServer.world.creatureHandler.summonCreature(source, id)) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  return true;

}
