export default function moveCandelabrum(item) {

  /*
   * moveCandelabrum
   * Moving a permanent lit candelabrum turns it into a regular lit candelabrum
   */

  if(item.getId() === 2057) {
    item.replace(gameServer.database.createThing(2042));
  }

}
