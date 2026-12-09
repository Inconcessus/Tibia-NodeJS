import { BinaryHeap } from "../core/binary-heap.js";
import { Geometry } from "../core/geometry.js";

const Pathfinder = function() {

  /*
   * Class Pathfinder
   * Container for client-side pathfinding
   */

  // Cache to keep the tiles to walk on
  this.pathfindCache = new Array();
  this.enabledTiles = new Array();
  this.pathfindResolver = null;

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

  // Calculate the heuristic (Manhattan distance) when enabling the tile
  tile.pathfinderNode.setHeuristic(AVERAGE_FRICTION * Geometry.manhattan(tile.getPosition(), destination.getPosition()));

}

Pathfinder.prototype.search = function(source, destination, distance = 0) {

  /*
   * Pathfinder.search
   * Does client side pathfinding
   */

  // Create a heap structure for efficient searching
  let openHeap = new BinaryHeap();
  let destinationPosition = destination.getPosition();

  // Reset
  this.enableTile(source, destination);

  // Add the opening tile
  openHeap.push(source);

  // While there are tiles in the heap
  while(openHeap.size() > 0) {

    // Get the top of the heap
    let currentTile = openHeap.pop();
    let currentNode = currentTile.pathfinderNode
    let currentPosition = currentTile.getPosition();

    // End case -- result has been found, return the traced path.
    if(currentPosition.z === destinationPosition.z && Geometry.chebyshev(currentPosition, destinationPosition) <= distance) {
      return this.resolvePath(currentTile);
    }

    // Been here checked that
    currentNode.setClosed();

    for(let neighbourTile of currentTile.getNeighbours()) {

      if(neighbourTile === currentTile) {
        continue;
      }

      // This tile has not been opened for pathfinding yet
      if(neighbourTile.pathfinderNode === undefined) {
        this.enableTile(neighbourTile, destination);
      }

      let neighbourNode = neighbourTile.pathfinderNode;

      // Closed or occuppied
      if(neighbourNode.isClosed()) {
        continue;
      }

      // Occupied by a creature or unwalkable object: never a valid step
      if(neighbourTile.isOccupied()) {
        neighbourNode.setClosed();
        continue;
      }

      // Excluded from pathfinding (BLOCK_PATHFIND): blocks routing through, but the clicked destination itself may be stepped onto
      if(!neighbourTile.isPathable() && !(distance === 0 && neighbourTile === destination)) {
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

  this.cleanup();

  // No path was found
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

Pathfinder.prototype.resolvePath = function(tile) {
      
  /*    
   * Pathfinder.resolvePath
   * Returns the path to a node following an A* path
   */
      
  let resolvedPath = new Array();

  // Go over the chain to reconstruct the path
  while(tile.pathfinderNode.getParent() !== null) {
    resolvedPath.push(tile.getPosition());
    tile = tile.pathfinderNode.getParent();
  }
  
  this.cleanup();
  
  return resolvedPath;

}

Pathfinder.prototype.findPath = function(source, destination, distance = 0) {

  /*
   * Pathfinder.findPath
   * Does client-side pathfinding over the tiles of the loaded gameworld
   */

  // A modal owns the screen: hand-walking is suspended, and a running chase is left untouched
  if(gameClient.interface.modalManager.isOpened()) {
    return Promise.resolve(false);
  }

  // Walking somewhere by hand takes over movement from a follow (and any chase driving it)
  gameClient.player.stopFollow();

  // Attempt to find a path fromTile start to end
  let start = gameClient.world.getTileFromWorldPosition(source);
  let end = gameClient.world.getTileFromWorldPosition(destination);

  // Pathfinding starts here
  return this.followPath(this.search(start, end, distance));

}

Pathfinder.prototype.followPath = function(path) {

  /*
   * Pathfinder.followPath
   * Gives up the path that is being walked and starts walking another one
   */

  this.setPathfindCache(null);

  // Impossible
  if(path.length === 0) {
    gameClient.interface.setCancelMessage("There is no way.");
    return Promise.resolve(false);
  }

  // Resolve once the complete path has been walked or cancelled
  return new Promise(resolve => this.setPathfindCache(path, resolve));

}

Pathfinder.prototype.setPathfindCache = function(path, resolve = null) {

  /*
   * Pathfinder.setPathfindCache
   * Updates the pathfinding cache with a new path or nothing
   */

  if(path === null) {

    this.pathfindCache = new Array();

    // Settle a pending path before clearing it
    if(this.pathfindResolver !== null) {
      let pathfindResolver = this.pathfindResolver;
      this.pathfindResolver = null;
      pathfindResolver(false);
    }

    return;

  }

  // Set the path to follow
  this.pathfindCache = path;

  // Keep the resolver until the path completes or is cancelled
  this.pathfindResolver = resolve;

  gameClient.player.movementSystem.continuePathfinding();

}

Pathfinder.prototype.complete = function() {

  /*
   * Pathfinder.complete
   * Resolves the promise waiting at the end of the current path
   */

  // No path is waiting to be resolved
  if(this.pathfindResolver === null) {
    return false;
  }

  let pathfindResolver = this.pathfindResolver;

  // Allow the server movement lock one more tick to be released
  gameClient.eventQueue.addEvent(1, function() {

    // The path was cancelled or replaced in the meantime
    if(this.pathfindResolver !== pathfindResolver) {
      return;
    }

    this.pathfindResolver = null;
    pathfindResolver(true);

  }.bind(this));

  return true;

}

Pathfinder.prototype.isExhausted = function() {

  /*  
   * Pathfinder.isExhausted
   * Returns true if the pathfinder is exhausted
   */

  return this.pathfindCache.length === 0;

}

Pathfinder.prototype.isFollowingPath = function() {

  /*
   * Pathfinder.isFollowingPath
   * Returns true while an auto-walk is in progress: a path is waiting to complete or be cancelled
   */

  return this.pathfindResolver !== null;

}

Pathfinder.prototype.getNextMove = function() {

  /*
   * Pathfinder.getNextMove
   * Returns the next pathfinding move
   */

  if(this.isExhausted()) {
    return null;
  }

  // Shift the next move
  let position = this.pathfindCache.pop();

  // The player left the path (e.g. a teleporter or a floor change on the way)
  if(!gameClient.player.getPosition().besides(position)) {
    return null;
  }

  // Return the next direction
  return gameClient.player.getPosition().getLookDirection(position);

}

Pathfinder.prototype.handleAutowalk = function() {

  /*
   * Pathfinder.handleAutowalk
   * Handles the next pathfinding action
   */

  let direction = this.getNextMove();

  // The path was interrupted or the step is blocked (e.g. by a creature that moved in): give it up
  if(direction === null || !gameClient.player.handleMoveDirection(direction)) {
    this.setPathfindCache(null);
  }

}

export { Pathfinder };
