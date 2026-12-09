import { BinaryHeap } from "../core/binary-heap.js";
import { MinimapChunk } from "./minimap-chunk.js";
import { MinimapNode } from "./minimap-node.js";
import { Position } from "../core/position.js";

const MinimapPathfinder = function(chunks, z) {

  /*
   * Class MinimapPathfinder
   * Does a single A* search over the walking costs that were recorded while exploring one floor
   */

  this.chunks = chunks;
  this.z = z;

  this.nodes = new Map();
  this.destination = null;

}

// The cardinal neighbours are preferred over the diagonal ones
MinimapPathfinder.prototype.NEIGHBOURS = new Array(
  new Array(-1, 0), new Array(0, -1), new Array(1, 0), new Array(0, 1),
  new Array(-1, -1), new Array(1, -1), new Array(-1, 1), new Array(1, 1)
);

MinimapPathfinder.prototype.search = function(source, destination) {

  /*
   * MinimapPathfinder.search
   * Returns the path from the source to the destination over the explored minimap
   */

  const MAXIMUM_NODES = 1E6;

  this.destination = destination;

  // Nothing was ever explored here or it cannot be walked on
  if(this.getCost(destination.x, destination.y) === 0) {
    return new Array();
  }

  // Create a heap structure for efficient searching
  let openHeap = new BinaryHeap();

  // Add the opening node
  openHeap.push(this.getNode(source.x, source.y));

  // While there are nodes in the heap
  while(openHeap.size() > 0) {

    // Get the top of the heap
    let currentNode = openHeap.pop();

    // End case -- result has been found, return the traced path.
    if(currentNode.x === destination.x && currentNode.y === destination.y) {
      return this.resolvePath(currentNode);
    }

    // Been here checked that
    currentNode.setClosed();

    // Searching any further would take too long
    if(this.nodes.size > MAXIMUM_NODES) {
      return new Array();
    }

    for(let [ dx, dy ] of this.NEIGHBOURS) {

      let neighbourNode = this.getNode(currentNode.x + dx, currentNode.y + dy);

      // Been here checked that
      if(neighbourNode.isClosed()) {
        continue;
      }

      let cost = this.getCost(neighbourNode.x, neighbourNode.y);

      // Blocked or never explored: close it
      if(cost === 0) {
        neighbourNode.setClosed();
        continue;
      }

      // Add the cost of the current node
      let gScore = currentNode.getCost() + this.getWeight(cost, dx, dy);

      // Whether this node was already visited before
      let isVisited = neighbourNode.isVisited();

      // Visited and score not high enough: continue
      if(isVisited && gScore >= neighbourNode.getCost()) {
        continue;
      }

      // Update the node information
      neighbourNode.setVisited();
      neighbourNode.setParent(currentNode);
      neighbourNode.setCost(gScore);

      // This is the priority value in the binary heap
      neighbourNode.setScore(gScore + neighbourNode.getHeuristic());

      // If it does not exist in the heap
      if(!isVisited) {
        openHeap.push(neighbourNode);
        continue;
      }

      // Rescore the element
      openHeap.rescoreElement(neighbourNode);

    }

  }

  // No path was found
  return new Array();

}

MinimapPathfinder.prototype.getNearestWalkable = function(position) {

  /*
   * MinimapPathfinder.getNearestWalkable
   * Returns the walkable position closest to a click that missed the road by a pixel or two
   */

  const SNAP_RADIUS = 3;

  let nearest = null;
  let shortest = Infinity;

  for(let x = -SNAP_RADIUS; x <= SNAP_RADIUS; x++) {
    for(let y = -SNAP_RADIUS; y <= SNAP_RADIUS; y++) {

      // Blocked or never explored
      if(this.getCost(position.x + x, position.y + y) === 0) {
        continue;
      }

      let distance = (x * x) + (y * y);

      if(distance >= shortest) {
        continue;
      }

      shortest = distance;
      nearest = new Position(position.x + x, position.y + y, this.z);

    }
  }

  return nearest;

}

MinimapPathfinder.prototype.getWeight = function(cost, dx, dy) {

  /*
   * MinimapPathfinder.getWeight
   * Returns the A* cost of stepping over a pixel from one of its neighbours
   */

  // Moving diagonally is not preferred
  if(dx !== 0 && dy !== 0) {
    return 3 * cost;
  }

  return cost;

}

MinimapPathfinder.prototype.getNode = function(x, y) {

  /*
   * MinimapPathfinder.getNode
   * Returns the pathfinding node that belongs to a minimap pixel
   */

  const AVERAGE_FRICTION = 130;

  let key = (x * 65536) + y;

  if(this.nodes.has(key)) {
    return this.nodes.get(key);
  }

  let node = new MinimapNode(x, y);

  // Calculate the heuristic (Manhattan distance) when creating the node
  let manhattan = Math.abs(x - this.destination.x) + Math.abs(y - this.destination.y);
  node.setHeuristic(AVERAGE_FRICTION * manhattan);

  this.nodes.set(key, node);

  return node;

}

MinimapPathfinder.prototype.getCost = function(x, y) {

  /*
   * MinimapPathfinder.getCost
   * Returns the recorded cost of walking over a pixel: zero when it is blocked or unexplored
   */

  let chunk = this.chunks.get(MinimapChunk.getIdentifier(x, y, this.z));

  // Outside of the chunks that were loaded for this search
  if(chunk === undefined) {
    return 0;
  }

  return chunk.getCost(x, y);

}

MinimapPathfinder.prototype.resolvePath = function(node) {

  /*
   * MinimapPathfinder.resolvePath
   * Returns the path to a node following an A* path
   */

  let resolvedPath = new Array();

  // Go over the chain to reconstruct the path
  while(node.getParent() !== null) {
    resolvedPath.push(new Position(node.x, node.y, this.z));
    node = node.getParent();
  }

  return resolvedPath;

}

export { MinimapPathfinder };
