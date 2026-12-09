import CONFIG from "#config" with { "type": "json" };
import CONST from "#const/constants.json" with { "type": "json" };

const Geometry = function() {

  /*
   * Class Geometry
   * Wrapper for some geometrical class functions
   */

}

Geometry.isVisible = function(one, two, x, y) {

  /*
   * Geometry.isVisible
   * Returns true whether the position can be seen within the range
   */

  // A viewport is a window onto a single floor: nothing above or below is in it
  if(one.z !== two.z) {
    return false;
  }

  return (Math.abs(one.x - two.x) < x) && (Math.abs(one.y - two.y) < y);

}

Geometry.isVisibleProjected = function(one, two, x, y) {

  /*
   * Geometry.isVisibleProjected
   * Like isVisible but across floors: the client draws higher floors shifted up-left by their depth,
   * so the range is measured on that flat projection instead of the raw tiles
   */

  let depth = CONFIG.WORLD.CHUNK.DEPTH;

  // Only floors of the same sector are drawn together: nothing across the boundary is on screen
  if(Math.floor(one.z / depth) !== Math.floor(two.z / depth)) {
    return false;
  }

  let dx = (one.x - one.z % depth) - (two.x - two.z % depth);
  let dy = (one.y - one.z % depth) - (two.y - two.z % depth);

  return (Math.abs(dx) < x) && (Math.abs(dy) < y);

}

Geometry.isDiagonal = function(one, two) {

  /*
   * Geometry.isDiagonal
   * Returns whether two positions are diagonal
   */

  return (Math.abs(one.x - two.x) & Math.abs(one.y - two.y)) === 1;

}

Geometry.manhattan = function(one, two) {

  /*
   * Geometry.manhattan
   * Returns the Manhattan distance between two positions
   */

  return Math.abs(one.x - two.x) + Math.abs(one.y - two.y);

}

Geometry.hypot = function(one, two) {

  /*
   * Geometry.hypot
   * Returns the 2D Pythagorean distance between two positions (ceiled)
   */

  return Math.sqrt(Math.pow((one.x - two.x), 2) + Math.pow((one.y - two.y), 2));

}

Geometry.chebyshev = function(one, two) {

  /*
   * Geometry.chebyshev
   * Returns whether the chebyshev distance from one position to another is within N (https://en.wikipedia.org/wiki/Chebyshev_distance)
   */

  return Math.max(Math.abs(one.x - two.x), Math.abs(one.y - two.y));

}

Geometry.getSquare = function(position, size) {

  /*
   * Geometry.getSquare
   * Returns an array of positions with size R around a given position
   */

  let positions = new Array();

  for(let x = -size; x <= size; x++) {
    for(let y = -size; y <= size; y++) {
      positions.push(position.addVector(x, y, 0));
    }
  }

  return positions;

}

Geometry.getCircle = function(position, radius) {

  /*
   * Geometry.getCircle
   * Returns the positions of a filled circle with radius R around a position (AREA_CIRCLE2X2, AREA_CIRCLE3X3)
   */

  let positions = new Array();

  // Reaches past the exact circle so that its outermost ring keeps a full width
  let reach = radius * radius + radius;

  for(let x = -radius; x <= radius; x++) {
    for(let y = -radius; y <= radius; y++) {

      if((x * x + y * y) > reach) {
        continue;
      }

      positions.push(position.addVector(x, y, 0));

    }
  }

  return positions;

}

Geometry.getDiamond = function(position, radius) {

  /*
   * Geometry.getDiamond
   * Returns the positions within a Manhattan distance R of a position (AREA_CROSS6X6)
   */

  let positions = new Array();

  for(let x = -radius; x <= radius; x++) {

    // Every step away from the center takes one tile off the height of the row
    let height = radius - Math.abs(x);

    for(let y = -height; y <= height; y++) {
      positions.push(position.addVector(x, y, 0));
    }

  }

  return positions;

}

Geometry.getCross = function(position, radius) {

  /*
   * Geometry.getCross
   * Returns a filled circle with an arm sticking out along each axis
   */

  // A cross that reaches nowhere is the center tile alone: the four arms would all land on it
  if(radius <= 0) {
    return new Array(position);
  }

  // The circle covers each axis up to one tile short of the radius: the arms are the four tiles beyond it
  let positions = Geometry.getCircle(position, radius - 1);

  positions.push(position.addVector(radius, 0, 0));
  positions.push(position.addVector(-radius, 0, 0));
  positions.push(position.addVector(0, radius, 0));
  positions.push(position.addVector(0, -radius, 0));

  return positions;

}

Geometry.getWave = function(position, direction, rows) {

  /*
   * Geometry.getWave
   * Returns a wave in front of a position. `rows` gives, for each half-width in turn (0, 1, 2, ...),
   * how many consecutive rows take that half-width: e.g. [2, 3, 3] is two single-tile rows, then
   * three 3-wide rows, then three 5-wide rows, a widening cone
   */

  let positions = new Array();
  let distance = 0;

  for(let [ width, count ] of rows.entries()) {

    // Every row of this width sits one tile further away from the position than the last
    for(let row = 0; row < count; row++) {

      distance++;

      for(let y = -width; y <= width; y++) {
        positions.push(Geometry.rotate2D(position, direction, distance, y));
      }

    }

  }

  return positions;

}

Geometry.getLine = function(position, direction, length) {

  /*
   * Geometry.getLine
   * Returns a straight single-tile-wide beam of `length` rows in front of a position. A beam is a wave
   * that never widens, so it is a wave whose only row-width run is [ length ]
   */

  return Geometry.getWave(position, direction, [ length ]);

}

Geometry.getWall = function(from, to, length = 5) {

  /*
   * Geometry.getWall
   * Returns the positions of a wall centered on the target position, perpendicular to the direction of the cast
   */

  let positions = new Array();
  let half = Math.floor(length / 2);

  let dx = to.x - from.x;
  let dy = to.y - from.y;

  for(let i = -half; i <= half; i++) {

    // Cast mostly along the x-axis: the wall extends along the y-axis (and vice versa)
    if(Math.abs(dx) >= Math.abs(dy)) {
      positions.push(to.addVector(0, i, 0));
    } else {
      positions.push(to.addVector(i, 0, 0));
    }

  }

  return positions;

}

Geometry.getRadius = function(position, radius) {

  /*
   * Geometry.getRadius
   * Returns an array of positions with radius R around a given position
   */

  let positions = new Array();

  for(let x = -radius; x <= radius; x++) {
    for(let y = -radius; y <= radius; y++) {

      // Only include what is inside the circle
      if((x * x + y * y) > (radius * radius)) {
        continue;
      }

      positions.push(position.addVector(x, y, 0));

    }
  }
 
  return positions;

}

Geometry.getAngleBetween = function(one, two) {

  /*
   * Geometry.getAngleBetween
   * Returns the facing direction between two positions
   */

  // Calculate the angle between the positions
  let angle = Math.atan2(one.y - two.y, one.x - two.x) / Math.PI;

  // Determine the quadrant and thus the look direction
  if(angle >= -0.75 && angle < -0.25) {
    return CONST.DIRECTION.SOUTH;
  } else if(angle >= -0.25 && angle < 0.25) {
    return CONST.DIRECTION.WEST;
  } else if(angle >= 0.25 && angle < 0.75) {
    return CONST.DIRECTION.NORTH;
  } else {
    return CONST.DIRECTION.EAST;
  }

}

Geometry.rotate2D = function(position, direction, x, y) {

  /*
   * Geometry.rotate2D
   * Rotates a vector in 2-dimensions (90 deg. increments)
   */

  // 2D rotation around 90 degrees
  switch(direction) {
    case CONST.DIRECTION.NORTH: return position.addVector(y, -x, 0);
    case CONST.DIRECTION.EAST: return position.addVector(x, y, 0);
    case CONST.DIRECTION.SOUTH: return position.addVector(y, x, 0);
    case CONST.DIRECTION.WEST: return position.addVector(-x, y, 0);
  }

  return position;

}

Geometry.bresenham = function(source, target) {

  /*
   * Geometry.bresenham
   * Interpolates all tiles between the source and target using Bresenham's line algorithm (https://en.wikipedia.org/wiki/Bresenham%27s_line_algorithm)
   */

  let x0 = source.x;
  let y0 = source.y;
  let x1 = target.x;
  let y1 = target.y;

  let positions = new Array();

  let dx = Math.abs(x1 - x0);
  let dy = Math.abs(y1 - y0);
  let sx = Math.sign(x1 - x0);
  let sy = Math.sign(y1 - y0);

  let err = dx - dy;

  let x = x0;
  let y = y0;

  while(true) {

    let e2 = 2 * err;

    if(e2 > -dy) {
      err = err - dy;
      x = x + sx;
    }

    if(e2 < dx) {
      err = err + dx;
      y = y + sy;
    }

    // Stop when target is reached
    if(x === x1 && y === y1) {
      break;
    }

    // Exclude start and end
    if(!(x === x0 && y === y0) && !(x === x1 && y === y1)) {
      positions.push(source.addVector(x - x0, y - y0, 0));
    }

  }

  return positions;

}

export { Geometry };
