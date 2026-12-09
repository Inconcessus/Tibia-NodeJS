// Swap
const lookup = new Map([
  [447, 446],
  [417, 416],
  [425, 426],
  [465, 464],
  [467, 466]
]);

export default function onExitTile(tile) {

  /*
   * onExitTile
   * Callback fired when tiles are exited
   */

  if(!lookup.has(tile.id)) {
    return true;
  }

  // Someone still there
  if(tile.getCreatures().size > 0) {
    return true;
  }

  tile.replace(lookup.get(tile.id));

  return true;

}
