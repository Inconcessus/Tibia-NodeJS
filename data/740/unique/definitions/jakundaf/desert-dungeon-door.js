const CROWBAR = 2416;
const LOCKED_DOOR = 1209;
const UNLOCKED_DOOR = 1211;

export default function useWithCrowbar(player, door, source) {

  /*
   * useWithCrowbar
   * A crowbar pries the sealed desert dungeon door open for good; nothing else works on it
   */

  if(source.getId() !== CROWBAR) {
    return false;
  }

  if(door.getId() !== LOCKED_DOOR) {
    return false;
  }

  return door.transform(UNLOCKED_DOOR) !== null;

}
