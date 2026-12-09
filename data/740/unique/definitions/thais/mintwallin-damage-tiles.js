import { Damage, DAMAGE } from "#combat/damage.js";
import { Player } from "#player/player.js";

export default function onEnter(tile, creature) {

  /*
   * onEnter
   * The four switch tiles in the corridor to King Markwin's laboratory wound every player who steps on one
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  gameServer.world.combatHandler.applyDamage(null, creature, new Damage(45, DAMAGE.PHYSICAL));

  return true;

}
