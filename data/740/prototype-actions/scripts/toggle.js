const lookup = new Map([

  // Torch
  [ 2050, 2051],
  [ 2051, 2050],
  [ 2052, 2053],
  [ 2053, 2052],
  [ 2054, 2055],
  [ 2055, 2054],

  // Wall lamps
  [ 2058, 2059],
  [ 2059, 2058],
  [ 2060, 2061],
  [ 2061, 2060],
  [ 2066, 2067],
  [ 2067, 2066],
  [ 2068, 2069],
  [ 2069, 2068],

  // Lanterns
  [ 1479, 1480],
  [ 1480, 1479],
  [ 2044, 2045],
  [ 2045, 2044],

  // Wall lamps
  [ 2037, 2038],
  [ 2038, 2037],
  [ 2039, 2040],
  [ 2040, 2039],

  // Candelabrum
  [ 2041, 2042],
  [ 2042, 2041],
  [ 2057, 2041],

  [ 2047, 2048],
  [ 2048, 2047],

  // Ovens
  [ 1786, 1787],
  [ 1787, 1786],
  [ 1788, 1789],
  [ 1789, 1788],
  [ 1790, 1791],
  [ 1791, 1790],
  [ 1792, 1793],
  [ 1793, 1792],

  // Magic light wand
  [ 2162, 2163],
  [ 2163, 2162]

]);

const onUse = function(player, item) {

  /*
   * onUse
   * Called when onUse is fired
   */

  // Does not exist in the table
  if(!lookup.has(item.getId())) {
    return false;
  }

  item.replace(gameServer.database.swapThing(item, lookup.get(item.getId())));

  return true;

}

export default onUse;
