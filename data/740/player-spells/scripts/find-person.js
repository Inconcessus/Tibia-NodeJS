import CONST from "#const/constants.json" with { "type": "json" };

// The eight compass directions in octant order starting from due east, going clockwise (y increases southward)
const DIRECTIONS = new Array(
  "east",
  "south-east",
  "south",
  "south-west",
  "west",
  "north-west",
  "north",
  "north-east"
);

const findPlayer = function(name) {

  /*
   * findPlayer
   * Returns the online player with the given name (case insensitive) or null
   */

  let target = gameServer.world.playerHandler.getPlayerByName(name);

  if(target !== null) {
    return target;
  }

  // Fall back to a case insensitive match so the caster does not have to match the exact casing
  let lowered = name.toLowerCase();

  for(let player of gameServer.world.playerHandler.getConnectedPlayers()) {
    if(player.getName().toLowerCase() === lowered) {
      return player;
    }
  }

  return null;

}

const describeLocation = function(source, target) {

  /*
   * describeLocation
   * Returns the sentence that describes where the target is relative to the source
   */

  // Chebyshev distance thresholds that separate the "far" and "very far" wording
  const CLOSE_RANGE = 50;
  const FAR_RANGE = 250;

  let from = source.getPosition();
  let to = target.getPosition();
  let name = target.getName();

  let dx = to.x - from.x;
  let dy = to.y - from.y;

  // Higher z is a higher level in this world (down() descends to a lower floor)
  let level = "";
  if(to.z > from.z) {
    level = " on a higher level";
  } else if(to.z < from.z) {
    level = " on a lower level";
  }

  // Directly above, below or on the same tile: there is no meaningful compass direction
  if(dx === 0 && dy === 0) {
    if(level === "") {
      return `${name} is standing right next to you.`;
    }
    return `${name} is${to.z > from.z ? " above" : " below"} you.`;
  }

  // Map the angle to one of the eight compass directions
  let octant = ((Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) % 8) + 8) % 8;
  let direction = DIRECTIONS[octant];

  // The wording gets vaguer the further away the target is (Chebyshev distance)
  let distance = Math.max(Math.abs(dx), Math.abs(dy));

  let proximity = "";
  if(distance > FAR_RANGE) {
    proximity = "very far ";
  } else if(distance > CLOSE_RANGE) {
    proximity = "far ";
  }

  return `${name} is ${proximity}to the ${direction}${level}.`;

}

export default function onCast(source, target, parameter) {

  let name = parameter;

  // The spell requires a player name within quotes (e.g., exiva "player")
  if(name === null || name.trim() === "") {
    return false;
  }

  if(source.getName().toLowerCase() === name.trim().toLowerCase()) {
    return false;
  }

  let other = findPlayer(name.trim());

  // Nobody with this name is online
  if(other === null) {
    source.sendCancelMessage("A player with this name is not online.");
    return false;
  }

  source.sendServerMessage(describeLocation(source, other), CONST.COLOR.WHITE);

  return true;

}
