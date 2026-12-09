import { Geometry } from "#core/geometry.js";

const Area = function() {

  /*
   * Class Area
   * Uniform spell-area shapes: every one takes (source, target, size) and returns the covered positions.
   * Size counts tiles rather than measuring a radius: a size of one covers a single tile for every
   * shape (bar the cross, whose smallest form is a plus), and each step up adds one ring (or one
   * tile of length to the shapes that run in a line)
   */

}

Area.getRadius = function(size) {

  /*
   * Area.getRadius
   * Returns the radius that reaches { size } tiles out from the center, counting the center itself
   */

  return Math.max(0, size - 1);

}

Area.circle = function(source, target, size) {

  /*
   * Area.circle
   * Returns a filled circle centered on the target
   */

  return Geometry.getCircle(target.getPosition(), Area.getRadius(size));

}

Area.square = function(source, target, size) {

  /*
   * Area.square
   * Returns a filled square centered on the target
   */

  return Geometry.getSquare(target.getPosition(), Area.getRadius(size));

}

Area.cross = function(source, target, size) {

  /*
   * Area.cross
   * Returns a filled circle with an arm along each axis, centered on the target.
   * A cross needs its arms, so the smallest one is a plus: a size of one floors to that
   * rather than collapsing to the single center tile the other shapes give
   */

  return Geometry.getCross(target.getPosition(), Math.max(1, Area.getRadius(size)));

}

Area.diamond = function(source, target, size) {

  /*
   * Area.diamond
   * Returns the tiles within a Manhattan distance of the target
   */

  return Geometry.getDiamond(target.getPosition(), Area.getRadius(size));

}

Area.wave = function(source, target, size) {

  /*
   * Area.wave
   * Returns a wave that widens over the tiles in front of the source, in its facing direction
   */

  return Geometry.getWave(source.getPosition(), source.getDirection(), size);

}

Area.line = function(source, target, size) {

  /*
   * Area.line
   * Returns a straight single-tile beam in front of the source, in its facing direction
   */

  return Geometry.getLine(source.getPosition(), source.getDirection(), size);

}

Area.wall = function(source, target, size) {

  /*
   * Area.wall
   * Returns a wall centered on the target, perpendicular to the direction of the cast
   */

  return Geometry.getWall(source.getPosition(), target.getPosition(), size);

}

export { Area };
