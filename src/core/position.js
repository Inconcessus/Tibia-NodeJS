import CONST from "#const/constants.json" with { "type": "json" };
import { Geometry } from "./geometry.js";

const Position = function(x, y, z) {

  /*
   * Class Position
   * Container for a position (x, y, z) in Cartesian coordinates in the gameworld
   */

  // Save the three components
  this.x = x;
  this.y = y;
  this.z = z;

}

Position.prototype.isSameFloor = function(other) {

  /*
   * Position.isSameFloor
   * Returns true if the two positions are on the same floor with identical z-coordinates
   */

  return this.z === other.z;

}

Position.prototype.getPositionsAdjacentTo = function(position) {

  /*
   * Position.getPositionsAdjacentTo
   * Returns the two tiles that are adjacent to both positions
   */

  if(!this.besides(position)) {
    return null;
  }

  // Step outside
  if(this.equals(position)) {
    return this.getCardinals();
  }

  let dx = Math.abs(position.x - this.x);
  let dy = Math.abs(position.y - this.y);

  if(dx === 1 && dy === 1) {
    return new Array(
      new Position(this.x, position.y, this.z),
      new Position(position.x, this.y, this.z),
    );
  } else if(dx === 0 && dy === 1) {
    return new Array(
      new Position(this.x - 1, position.y, this.z),
      new Position(this.x + 1, position.y, this.z)
    );
  } else if(dy === 0 && dx === 1) {
    return new Array(
      new Position(position.x, this.y - 1, this.z),
      new Position(position.x, this.y + 1, this.z)
    )
  }

  return null;

}

Position.prototype.fromLiteral = function(position) {

  /*
   * Position.fromLiteral
   * Returns a new Position class from a literal position object {x, y, z}
   */

  return new Position(position.x, position.y, position.z);

}

Position.prototype.getSquare = function(size) {

  /*
   * Position.getSquare
   * Returns the relative positions in a square of size { s } around { 0, 0 }
   */

  return Geometry.getSquare(this, size);

}

Position.prototype.getRadius = function(radius) {

  /*
   * Position.getRadius
   * Returns the relative positions in a circle of size { r } around { 0, 0 }
   */

  return Geometry.getRadius(this, radius);

}

Position.prototype.toString = function() {

  /*
   * Position.toString
   * Returns the position representation to string
   */

  return `${this.x}, ${this.y}, ${this.z}`;

}

Position.prototype.copy = function() {

  /*
   * Position.copy
   * Memory copy of the position vector
   */

  return new Position(this.x, this.y, this.z);

}

Position.prototype.equals = function(position) {

  /*
   * Position.equals
   * Returns true if two positions are equal
   */

  return this.x === position.x && this.y === position.y && this.z === position.z;

}

Position.prototype.addVector = function(x, y, z) {

  /*
   * Position.addVector
   * Adds an x y z vector to the position
   */

  return new Position(this.x + x, this.y + y, this.z + z);

}

Position.prototype.add = function(position) {

  /*
   * Position.add
   * Adds two position vectors to one another
   */

  return this.addVector(position.x, position.y, position.z);

}

Position.prototype.getDiagonals = function() {

  /*
   * Position.getDiagonals
   * Returns the diagonals of the position
   */

  return new Array(this.northeast(), this.southeast(), this.southwest(), this.northwest());

}

Position.prototype.getCardinals = function() {

  /*
   * Position.getCardinals
   * Returns the north east south and west positions
   */

  return new Array(this.north(), this.east(), this.south(), this.west());

}

Position.prototype.getPositionFromDirection = function(direction) {

  /*
   * Position.getPositionFromDirection
   * Returns the position based on the passed direction
   */

  switch(direction) { 
    case CONST.DIRECTION.NORTH: return this.north();
    case CONST.DIRECTION.EAST: return this.east();
    case CONST.DIRECTION.SOUTH: return this.south();
    case CONST.DIRECTION.WEST: return this.west();
    case CONST.DIRECTION.NORTHWEST: return this.northwest();
    case CONST.DIRECTION.NORTHEAST: return this.northeast();
    case CONST.DIRECTION.SOUTHEAST: return this.southeast();
    case CONST.DIRECTION.SOUTHWEST: return this.southwest();
    default: return this;
  }

}

Position.prototype.getFacingDirection = function(position) {

  /*
   * Position.getFacingDirection
   * Returns the face direction to another position based on the angle
   */

  return Geometry.getAngleBetween(this, position);

}

Position.prototype.west = function() {

  /*
   * Position.west
   * Returns position west of this position
   */

  return new Position(this.x - 1, this.y, this.z);

}

Position.prototype.north = function() {

  /*
   * Position.north
   * Returns position north of this position
   */

  return new Position(this.x, this.y - 1, this.z);

}

Position.prototype.east = function() {

  /*
   * Position.east
   * Returns position east of this position
   */

  return new Position(this.x + 1, this.y, this.z);

}

Position.prototype.south = function() {

  /*
   * Position.south
   * Returns position south of this position
   */

  return new Position(this.x, this.y + 1, this.z);

}

Position.prototype.up = function() {

  /*
   * Position.up
   * Returns up position
   */

  return new Position(this.x, this.y, this.z + 1);

}

Position.prototype.down = function() {

  /*
   * Position.down
   * Returns the downward position
   */

  return new Position(this.x, this.y, this.z - 1);

}

Position.prototype.northwest = function() {

  /*
   * Position.northwest
   * Returns northwest position
   */

  return new Position(this.x - 1, this.y - 1, this.z);

}

Position.prototype.northeast = function() {

  /*
   * Position.northeast
   * Returns northeast position
   */

  return new Position(this.x + 1, this.y - 1, this.z);

}

Position.prototype.southeast = function() {

  /*
   * Position.southeast
   * Returns southeast position
   */

  return new Position(this.x + 1, this.y + 1, this.z);

}

Position.prototype.southwest = function() {

  /*
   * Position.southwest
   * Returns southwest position
   */

  return new Position(this.x - 1, this.y + 1, this.z);

}

Position.prototype.ladderNorth = function() {

  /*
   * Position.ladderNorth
   * Returns the position taking a ladder and north
   */

  return new Position(this.x, this.y - 1, this.z + 1);

}

Position.prototype.ladder = function() {

  /*
   * Position.ladder
   * Returns the position after clicking a ladder which is up and south
   */

  return new Position(this.x, this.y + 1, this.z + 1);

}

Position.prototype.random = function() {

  /*
   * Position.random
   * Returns a random cardinal position
   */

  return this.getCardinals().random();

}

Position.prototype.isWithinRangeOf = function(position, range) {

  /*
   * Position.isWithinRangeOf
   * Returns true if the other passed position is within a certain range
   */

  if(this.z !== position.z) {
    return false;
  }

  // Pythagorean distance
  return Geometry.hypot(this, position) < range;

}

Position.prototype.besides = function(position) {

  /*
   * Position.besides
   * Returns true if one position is besides another position
   */

  // Is possible if an item is destroyed
  if(position === null) {
    return false;
  }

  // Never besides
  if(this.z !== position.z) {
    return false;
  }

  // The same tile equals true
  if(this.equals(position)) {
    return true;
  }

  // Otherwise a difference of one means besides
  return Math.max(Math.abs(this.x - position.x), Math.abs(this.y - position.y)) === 1;

}

Position.prototype.toJSON = function() {

  /*
   * Position.toJSON
   * Serializes the position as a buffer and implements the JSON Stringify interface
   */

  return new Object({
    "x": this.x,
    "y": this.y,
    "z": this.z
  });

}

Position.fromJSON = function(data) {

  /*
   * Position.fromJSON
   * Creates a Position class from an object literal
   */

  return new Position(data.x, data.y, data.z);

}

export { Position };
