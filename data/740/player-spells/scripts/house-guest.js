import { HouseTile } from "#systems/house-tile.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Toggles a named player on the guest list of the house the caster is standing in (aleta som "name")
   */

  let name = parameter;

  if(name === null || name.trim() === "") {
    source.sendCancelMessage("You must enter the name of a player.");
    return false;
  }

  let tile = gameServer.world.getTileFromWorldPosition(source.getPosition());

  if(!(tile instanceof HouseTile) || tile.house === null) {
    source.sendCancelMessage("You are not inside a house.");
    return false;
  }

  let house = tile.house;

  if(!house.canManage(source.getCharacterId())) {
    source.sendCancelMessage("You do not have the right to manage this house.");
    return false;
  }

  let id = gameServer.world.playerHandler.getPlayerIdByName(name.trim());

  if(id === null) {
    source.sendCancelMessage("A player with this name does not exist.");
    return false;
  }

  if(house.getOwner() === id) {
    source.sendCancelMessage("The owner is always allowed in.");
    return false;
  }

  let playerName = gameServer.world.playerHandler.getPlayerNameById(id);

  if(house.toggleGuest(id)) {
    source.sendServerMessage(`${playerName} may now enter your house.`);
  } else {
    source.sendServerMessage(`${playerName} may no longer enter your house.`);
  }

  return true;

}
