const PathfinderNode = function() {

  /*
   * Class PathfinderNode
   * Wrapper for parameters used in A* pathfinding
   */

  // All parameters used for pathfinding
  this.parent = null;
  this.closed = false;
  this.visited = false;

  // Scores: f is the heap score, g is the total cost, and h is the heuristic score
  this.f = 0;
  this.g = 0;
  this.h = 0;

}

PathfinderNode.prototype.setParent = function(parent) {

  /*
   * PathfinderNode.setParent
   * Sets the parent of the pathfinder node
   */

  this.parent = parent;

}

PathfinderNode.prototype.getParent = function() {

  /*
   * PathfinderNode.getParent
   * Returns the parent of a pathfinder node
   */

  return this.parent;
  
}

PathfinderNode.prototype.setClosed = function() {

  /*
   * PathfinderNode.setClosed
   * Sets the node to closed for searching
   */

  this.closed = true;

}

PathfinderNode.prototype.isClosed = function() {

  /*
   * PathfinderNode.isClosed
   * Returns true if the pathfinding node is closed
   */

  return this.closed;

}

PathfinderNode.prototype.isVisited = function() {

  /*
   * PathfinderNode.isVisited
   * Returns true if the pathfinding node is visited
   */

  return this.visited;

}

PathfinderNode.prototype.setVisited = function() {

  /*
   * PathfinderNode.setVisited
   * Sets the pathfinding node to visited
   */

  this.visited = true;

}

PathfinderNode.prototype.getScore = function() {

  /*
   * PathfinderNode.getScore
   * Returns the heap score of the particular node
   */

  return this.f;

}

PathfinderNode.prototype.setScore = function(score) {

  /*
   * PathfinderNode.setScore
   * Sets the new heap score of a particular node
   */

  this.f = score;

}

PathfinderNode.prototype.setHeuristic = function(heuristic) {

  /*
   * PathfinderNode.setHeuristic
   * Sets the heuristic score of a particular node
   */

  this.h = heuristic;

}

PathfinderNode.prototype.getHeuristic = function() {

  /*
   * PathfinderNode.getHeuristic
   * Returns the heuristic value of the node
   */

  return this.h;

}

PathfinderNode.prototype.getCost = function() {

  /*
   * PathfinderNode.getCost
   * Returns the total code of the node
   */

  return this.g;

}

PathfinderNode.prototype.setCost = function(cost) {

  /*
   * PathfinderNode.setCost
   * Sets the total cost of the node
   */

  this.g = cost;

}

export { PathfinderNode };
