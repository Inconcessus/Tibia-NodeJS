import CONST from "#const/constants.json" with { "type": "json" };
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Damage, DAMAGE } from "#combat/damage.js";

const NAGINATA_ID = 2426;

export function naginataQuest(player, item) {

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_NAGINATA_REWARD, { id: NAGINATA_ID });

}

export function naginataRock(player, stone, source) {

  /*
   * naginataRock
   * A pickaxe swung at the stone barring the way to the naginata breaks through one time in five and
   * clears it from the map; a swing that fails recoils on the digger for physical damage
   */

  const PICKAXE_ID = 2553;
  const BREAK_CHANCE = 0.2;
  const RECOIL_DAMAGE = 50;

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
