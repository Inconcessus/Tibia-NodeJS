import { Tile } from "#world/tile.js";

export default function usePick(player, item, tile) {

  /*
   * usePick
   * Script called when a pick is used
   */

  // Only allowed when not moving
  if(player.isMoving()) {
    return;
  }

  // Only ground can be dug: never a container or equipment slot
  if(!(tile instanceof Tile)) {
    return;
  }

  // Must be mud
  if(tile.getId() < 351 || tile.getId() > 355) {
    return;
  }

  // Mud tiles with action ID 100 are pick holes
  if(tile.getActionId() === 100) {
    tile.replace(392);
  }

  return true;

}
