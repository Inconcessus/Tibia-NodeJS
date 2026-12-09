import CONST from "#const/constants.json" with { "type": "json" };

import { Damage, DAMAGE } from "#combat/damage.js";
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

// The pool flooded with poison when the trap springs (moveuse CreateOnMap 2121 -> poison field)
const FIELD_POSITIONS = [
  new Position(32497, 31889, 8),
  new Position(32499, 31890, 8),
  new Position(32497, 31890, 8),
  new Position(32498, 31890, 8),
  new Position(32496, 31890, 8),
  new Position(32494, 31888, 8),
  new Position(32502, 31890, 8)
];

export function enter(trigger, creature) {

  /*
   * enter
   * Springs the poison snare: wounds the walker and floods the pool beside the tree tile
   */

  // A decaying field, as the neighbouring skull altars use: a permanent one would never re-arm
  const POISON_FIELD = 1496;
  const POISON_DAMAGE = 200;

  // The trap holds shut while its own field lies on the pool and re-arms once it decays
  const GATE_POSITION = new Position(32502, 31890, 8);

  if(!(creature instanceof Player)) {
    return false;
  }

  if(gameServer.world.getTileFromWorldPosition(GATE_POSITION).hasItem(POISON_FIELD)) {
    return false;
  }

  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.GREEN_RINGS);
  gameServer.world.combatHandler.applyDamage(null, creature, new Damage(POISON_DAMAGE, DAMAGE.POISON));

  for(let position of FIELD_POSITIONS) {
    // Laid directly rather than through createField, which refuses a tile a creature stands on
    let tile = gameServer.world.getTileFromWorldPosition(position);
    tile.addMagicField(gameServer.database.createThing(POISON_FIELD));
  }

  return true;

}
