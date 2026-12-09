import { PathfinderNode } from "./pathfinder-node.js";

const MinimapNode = function(x, y) {

  /*
   * Class MinimapNode
   * Pathfinding node for a minimap pixel that has no tile in the gameworld to attach itself to
   */

  PathfinderNode.call(this);

  this.x = x;
  this.y = y;

}

MinimapNode.prototype = Object.create(PathfinderNode.prototype);
MinimapNode.prototype.constructor = MinimapNode;

export { MinimapNode };
