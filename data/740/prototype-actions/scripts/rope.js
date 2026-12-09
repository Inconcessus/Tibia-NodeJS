import { Tile } from "#world/tile.js";

export default function useRope(player, item, toWhere, toIndex) {

  /*
   * Function useRope
   * Script called when a rope is used
   */

  if(!(toWhere instanceof Tile)) {
    return;
  }

  // Attempt to rope creatures & items
  if(toWhere.getFloorChange() === "down") {

    let downTile = gameServer.world.getTileFromWorldPosition(toWhere.getPosition().down());

    if(downTile === null) {
      return;
    }

    if(downTile.isBlockSolid()) {
      return;
    }

    let creature = downTile.getCreature();

    if(creature !== null) {
      return gameServer.world.creatureHandler.teleportCreature(creature, toWhere.getPosition().south());
    }

    let thing = downTile.peekIndex();

    if(thing === null) {
      return;
    }

    if(thing instanceof Tile) {
      return;
    }

    if(!thing.isMoveable()) {
      return;
    }

    let toTile = gameServer.world.getTileFromWorldPosition(toWhere.getPosition().south());

    if(toTile === null) {
      return;
    }
    
    if(toTile.isBlockSolid()) {
      return;
    }

    return toTile.addThing(downTile.removeThing(thing, thing.getCount()));

  }

  // If the tile being used has a rope hole: teleport the player up!
  if(toWhere.id === 384 || toWhere.id === 418) {
    gameServer.world.creatureHandler.teleportCreature(player, toWhere.getPosition().ladder());
  }

  return true;

}
