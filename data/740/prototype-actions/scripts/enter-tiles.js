const lookup = new Map([
  [446, 447],
  [416, 417],
  [426, 425],
  [464, 465],
  [466, 467]
]);

export default function onEnterTile(tile) {

  if(!lookup.has(tile.id)) {
    return true;
  }

  // Replace
  tile.replace(lookup.get(tile.id));

  return true;

}
