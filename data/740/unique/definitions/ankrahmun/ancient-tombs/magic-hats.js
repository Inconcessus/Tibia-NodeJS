import CONST from "#const/constants.json" with { "type": "json" };

import { Damage, DAMAGE } from "#combat/damage.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../../identifiers.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  MAGICIAN_HAT: 2662,
  STUFFED_RABBIT: 2355,
  CARROT: 2684
});

/*
 * The three magician hats on the counters, each with its own switch one tile east. A pull turns the
 * hat over and a second pull puts it back, and whoever turns up the rabbit is remembered by the door
 */
const HATS = new Map([
  [ UNIQUE_ID.ANKRAHMUN_MAGIC_HAT_LEVER_NORTH, new Position(33117, 32761, 1) ],
  [ UNIQUE_ID.ANKRAHMUN_MAGIC_HAT_LEVER_MIDDLE, new Position(33117, 32762, 1) ],
  [ UNIQUE_ID.ANKRAHMUN_MAGIC_HAT_LEVER_SOUTH, new Position(33117, 32763, 1) ]
]);

const coverHat = function(tile, lever) {

  /*
   * coverHat
   * Puts the hat back over whatever the last pull turned up
   */

  let shown = tile.getItem(ITEM_ID.STUFFED_RABBIT);

  if(shown === null) {
    shown = tile.getItem(ITEM_ID.CARROT);
  }

  // Somebody carried off what was under the hat: the switch is left where it stands
  if(shown === null) {
    return false;
  }

  shown.transform(ITEM_ID.MAGICIAN_HAT);
  lever.transform(ITEM_ID.SWITCH_OFF);

  return true;

}

const revealHat = function(player, tile, lever) {

  /*
   * revealHat
   * Turns the hat over: the rabbit is rare and is the only thing the door cares about
   */

  // One pull in ten turns up the rabbit; the cursed carrot the rest of the time bites the puller
  const RABBIT_CHANCE = 0.1;
  const CARROT_DAMAGE = 200;

  let hat = tile.getItem(ITEM_ID.MAGICIAN_HAT);

  if(hat === null) {
    return false;
  }

  let showsRabbit = Math.roll(RABBIT_CHANCE);

  if(showsRabbit) {
    hat.transform(ITEM_ID.STUFFED_RABBIT);
  }

  if(!showsRabbit) {
    hat.transform(ITEM_ID.CARROT);
  }

  lever.transform(ITEM_ID.SWITCH_ON);
  gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);

  // Only the rabbit is worth remembering, and only for whoever pulled the switch themselves
  if(showsRabbit) {
    player.setStorage(PLAYER_STORAGE.ANKRAHMUN_MAGIC_HAT_BUNNY, 1);
  }

  // The carrot bites back: a trap answers to nobody and so carries no source
  if(!showsRabbit) {
    gameServer.world.combatHandler.applyDamage(null, player, new Damage(CARROT_DAMAGE, DAMAGE.LIFE_DRAIN));
  }

  return true;

}

export function use(player, item) {

  /*
   * use
   * One of the three switches beside the magician hats
   */

  let tile = gameServer.world.getTileFromWorldPosition(HATS.get(item.getUniqueId()));

  if(item.getId() === ITEM_ID.SWITCH_ON) {
    return coverHat(tile, item);
  }

  return revealHat(player, tile, item);

}
