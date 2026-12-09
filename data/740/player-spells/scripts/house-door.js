import { HouseTile } from "#systems/house-tile.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Toggles a named player on the access list of the house door the caster is facing (aleta grav "name")
   */

  let name = parameter;

  if(name === null || name.trim() === "") {
    source.sendCancelMessage("You must enter the name of a player.");
    return false;
  }

  // The door being edited is the one directly in front of the caster
  let facePosition = source.getPosition().getPositionFromDirection(source.getDirection());
  let faceTile = gameServer.world.getTileFromWorldPosition(facePosition);

  if(faceTile === null || !(faceTile instanceof HouseTile) || faceTile.house === null) {
    source.sendCancelMessage("You are not facing a door of a house.");
    return false;
  }

  // The access list lives on the tile, but there has to be a door here to grant access to
  if(faceTile.getDoorItem() === null) {
    source.sendCancelMessage("You are not facing a door of a house.");
    return false;
  }

  let house = faceTile.house;

  if(!house.canManage(source.getCharacterId())) {
    source.sendCancelMessage("You do not have the right to manage this house.");
    return false;
  }

  let id = gameServer.world.playerHandler.getPlayerIdByName(name.trim());

  if(id === null) {
    source.sendCancelMessage("A player with this name does not exist.");
    return false;
  }

  let playerName = gameServer.world.playerHandler.getPlayerNameById(id);

  if(faceTile.toggleDoorAccess(id)) {
    source.sendServerMessage(`${playerName} may now use this door.`);
  } else {
    source.sendServerMessage(`${playerName} may no longer use this door.`);
  }

  return true;

}
