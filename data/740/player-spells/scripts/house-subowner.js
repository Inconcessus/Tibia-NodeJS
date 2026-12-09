import { HouseTile } from "#systems/house-tile.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Toggles a named player on the sub-owner list of the caster's house (aleta sio "name"), owner only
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

  // A sub-owner may manage guests and doors but only the lease holder appoints sub-owners
  if(house.getOwner() !== source.getCharacterId()) {
    source.sendCancelMessage("Only the owner may appoint sub-owners.");
    return false;
  }

  let id = gameServer.world.playerHandler.getPlayerIdByName(name.trim());

  if(id === null) {
    source.sendCancelMessage("A player with this name does not exist.");
    return false;
  }

  if(house.getOwner() === id) {
    source.sendCancelMessage("You are already the owner of this house.");
    return false;
  }

  let playerName = gameServer.world.playerHandler.getPlayerNameById(id);

  if(house.toggleSubowner(id)) {
    source.sendServerMessage(`${playerName} is now a sub-owner of your house.`);
  } else {
    source.sendServerMessage(`${playerName} is no longer a sub-owner of your house.`);
  }

  return true;

}
