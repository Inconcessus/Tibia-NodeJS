import CONST from "#const/constants.json" with { "type": "json" };

// Swap
const lookup = new Map([
  [468, 469],
  [481, 482],
  [483, 484]
]);

export default function useShovel(player, item, toWhere, toIndex) {

  /*
   * Function useShovel
   * Script called when a shovel is used on a stone pile
   */

  // Digging in sand only stirs it up
  if(toWhere.id === 231) {

    // Sand with its own unique action (e.g., a tomb entrance) digs for itself
    if(toWhere.hasUniqueAction("useWith")) {
      return false;
    }

    gameServer.world.sendMagicEffect(toWhere.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return true;
  }

  if(!lookup.has(toWhere.id)) {
    return true;
  }

  toWhere.replace(lookup.get(toWhere.id));

  return true;

}
