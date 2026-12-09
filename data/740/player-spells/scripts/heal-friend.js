import { Player } from "#player/player.js";
import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: heals another player by name
   */

  // The spell requires a player parameter within quotes (e.g., exura sio "player")
  if(parameter === null || parameter.trim() === "") {
    return false;
  }

  // Get friend
  let friend = gameServer.world.playerHandler.getPlayerByName(parameter.trim());

  if(friend === null || !(friend instanceof Player)) {
    return false;
  }

  // Cannot see
  if(!gameServer.world.hasLineOfEffect(source, friend)) {
    return false;
  }

  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 1.6, 2.4 ]));

  return source.spellbook.castSpell(SPELL.HEALING, friend, properties);

}
