import { Player } from "#player/player.js";
import { HouseTile } from "#systems/house-tile.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Expels a named player from the house the caster is standing in (alana sio "name")
   */

  let name = parameter;

  if(name === null || name.trim() === "") {
    source.sendCancelMessage("You must enter the name of the player you want to expel.");
    return false;
  }

  // The spell only works from within a house
  let tile = gameServer.world.getTileFromWorldPosition(source.getPosition());

  if(!(tile instanceof HouseTile) || tile.house === null) {
    source.sendCancelMessage("You are not inside a house.");
    return false;
  }

  let house = tile.house;

  let other = gameServer.world.playerHandler.getPlayerByName(name.trim());

  if(other === null || !(other instanceof Player)) {
    source.sendCancelMessage("A player with this name is not online.");
    return false;
  }

  if(!house.canExpel(source.getCharacterId(), other.getCharacterId())) {
    source.sendCancelMessage("You cannot expel this player.");
    return false;
  }

  // The target has to actually be standing in the same house to be sent to its entry
  if(!house.contains(other)) {
    source.sendCancelMessage("This player is not in your house.");
    return false;
  }

  house.expel(other);

  return true;

}
