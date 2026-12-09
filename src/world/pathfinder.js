import { BinaryHeap } from "../core/binary-heap.js";
import { Geometry } from "../core/geometry.js";

const Pathfinder = function() {

  /*
   * Class Pathfinder
   * A* algorithm using a binary heap to find monster pathing
   */

  this.enabledTiles = new Array();

  // Data statistics
  this.iterations = 0;
  this.requests = 0;

}

Pathfinder.prototype.enableTile = function(tile, destination) {

  /*
   * Pathfinder.enableTile
   * Enables a tile for pathfinding during search
   */

  // Used in the heuristic function: every unvisited tile counts for approx. 130 points
  const AVERAGE_FRICTION = 130;

  // Keep track of it for cleanup
  this.enabledTiles.push(tile);

  // Enable the pathfinding and add the heuristic
  tile.enablePathfinding();

  // The heuristic has to measure what the search stops on
  tile.pathfinderNode.setHeuristic(AVERAGE_FRICTION * Geometry.chebyshev(tile.getPosition(), destination.getPosition()));

}

Pathfinder.prototype.search = function(creature, source, destination, distance = 0) {

  /*
   * Pathfinder.search
   * Searches a connection from one tile to another using a specific distance (https://en.wikipedia.org/wiki/A*_search_algorithm)
   */

  this.requests++;

  // Create a new binary heap to help with pathfinding priority queue
  let openHeap = new BinaryHeap();

  this.enableTile(source, destination);

  // Add the first tile to the heap
  openHeap.push(source);

  // Find path in the open heap
  while(!openHeap.isEmpty()) {

    this.iterations++;

    // Get the current node with the current lowest f-score
    let currentTile = openHeap.pop();
    let currentNode = currentTile.pathfinderNode;

    // Check distance
    if(Geometry.chebyshev(destination.getPosition(), currentTile.getPosition()) <= distance) {
      return this.resolvePath(currentTile);
    }

    // Set the current node to closed: no need to revisit it
    currentNode.setClosed();

    for(let neighbourTile of currentTile.getNeighbours()) {

      if(neighbourTile === currentTile) {
        continue;
      }

      // This tile has not been opened for pathfinding yet
      if(!neighbourTile.pathfinderNode) {
        this.enableTile(neighbourTile, destination);
      }

      let neighbourNode = neighbourTile.pathfinderNode;

      // Already closed for searching
      if(neighbourNode.isClosed()) {
        continue;
      }

      // Only search in the viewport
      if(!Geometry.isVisible(neighbourTile.getPosition(), source.getPosition(), 11, 8)) {
        neighbourNode.setClosed();
        continue;
      }

      if(!Geometry.isVisible(neighbourTile.getPosition(), destination.getPosition(), 11, 8)) {
        neighbourNode.setClosed();
        continue;
      }

      // Occupied so close it for searching
      if(creature.isTileOccupied(neighbourTile)) {
        neighbourNode.setClosed();
        continue;
      }

      // Add the cost of the current node
      let gScore = currentNode.getCost() + neighbourTile.getWeight(currentTile);

      // Whether this node was already visited before
      let isVisited = neighbourNode.isVisited();

      // Visited and score not high enough: continue
      if(isVisited && gScore >= neighbourNode.getCost()) {
        continue;
      }

      // Update the node information
      neighbourNode.setVisited();
      neighbourNode.setParent(currentTile);
      neighbourNode.setCost(gScore);

      // This is the priority value in the binary heap
      neighbourNode.setScore(gScore + neighbourNode.getHeuristic());

      // If it does not exist in the heap
      if(!isVisited) {
        openHeap.push(neighbourTile);
        continue;
      }

      // Rescore the element
      openHeap.rescoreElement(neighbourTile);

    }

  }

  // Clean up after searching
  this.cleanup();

  // No path found
  return new Array();

}

Pathfinder.prototype.cleanup = function() {

  /*
   * Pathfinder.cleanup
   * Disables all tiles used for pathfinding
   */

  // We kept track of all tiles that were enabled
  this.enabledTiles.forEach(tile => tile.disablePathfinding());
  this.enabledTiles = new Array();

}

Pathfinder.prototype.getDataDetails = function() {

  /*
   * Pathfinder.getDataDetails
   * Gets and resets the usage statistics for the pathfinder
   */

  let totalIterations = this.iterations;
  let totalRequests = this.requests;

  this.iterations = 0;
  this.requests = 0;

  return new Object({
    "iterations": totalIterations,
    "requests": totalRequests
  });

}

Pathfinder.prototype.resolvePath = function(tile) {

  /*
   * Pathfinder.resolvePath
   * Returns the path to a node following an A* path
   */

  let resolvedPath = new Array();

  // Go over the chain to reconstruct the path
  while(tile.pathfinderNode.getParent() !== null) {
    resolvedPath.push(tile);
    tile = tile.pathfinderNode.getParent();
  }

  this.cleanup();

  return resolvedPath;

}

export { Pathfinder };
