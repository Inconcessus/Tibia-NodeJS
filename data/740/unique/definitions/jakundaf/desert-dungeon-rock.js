import CONST from "#const/constants.json" with { "type": "json" };
import { Damage, DAMAGE } from "#combat/damage.js";

const PICKAXE_ID = 2553;
const BREAK_CHANCE = 0.2;
const RECOIL_DAMAGE = 40;

export default function useWithPickaxe(player, stone, source) {

  /*
   * useWithPickaxe
   * A pickaxe swung at the desert dungeon stone breaks through one time in five and clears it from
   * the map; a swing that fails recoils on the digger for physical damage
   */

  if(source.getId() !== PICKAXE_ID) {
    return false;
  }

  gameServer.world.sendMagicEffect(stone.getPosition(), CONST.EFFECT.MAGIC.POFF);

  if(!BREAK_CHANCE.roll()) {
    gameServer.world.combatHandler.applyDamage(null, player, new Damage(RECOIL_DAMAGE, DAMAGE.PHYSICAL));
    return false;
  }

  stone.remove();

  return true;

}
