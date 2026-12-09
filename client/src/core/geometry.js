const Geometry = function() {

  /*
   * Class Geometry
   * Wrapper for some geometical functions
   */

}

Geometry.isVisible = function(one, two, x, y) {

  /*
   * Geometry.isVisible
   * Returns true whether the position can be seen within the range
   */

  return (Math.abs(one.x - two.x) < x) && (Math.abs(one.y - two.y) < y);

}

Geometry.isDiagonal = function(one, two) {

  /*
   * Geometry.isDiagonal
   * Returns whether two positions are diagonal
   */

  return (Math.abs(one.x - two.x) & Math.abs(one.y - two.y)) === 1;

}

Geometry.stepAwayFrom = function(one, two) {

  /*
   * Geometry.stepAwayFrom
   * Moves away from one position to another
   */

   // Determine the primary axis to move along
   let dx = one.x - two.x;
   let dy = one.y - two.y;

   if(Math.abs(dx) > Math.abs(dy)) {
     return (dx > 0) ? one.east() : one.west();
   } else if(Math.abs(dy) > 0) {
     return (dy > 0) ? one.north() : one.south();
   }
     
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

Geometry.getWave = function(position, direction, length) {

  /*
   * Geometry.getWave
   * Returns the geometry of an expanding wave
   */

  let positions = new Array();

  for (let x = 1; x <= length; x++) {

    let width;

    if(x < 3) {
      width = 0;
    } else if (x < 6) {
      width = 1;
    } else {
      width = 2;
    }

    for(let y = -width; y <= width; y++) {
      positions.push(this.rotate2D(position, direction, x, y));
    }

  }

  return positions;

}

Geometry.getLine = function(position, direction, length, width) {

  /*
   * Geometry.getLine
   * Returns a line around position, with direction and length, width
   */

  let positions = new Array();

  for(let x = 1; x <= length; x++) {
    for(let y = -(width - 1); y <= (width - 1); y++) {
      positions.push(this.rotate2D(position, direction, x, y));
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
