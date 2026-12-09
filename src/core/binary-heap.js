const BinaryHeap = function() {

  /*
   * Class BinaryHeap
   * Implementation of a simple binary heap used as a priority queue in e.g. the A* pathfinding algorithm and the event scheduler
   */

  // Save the content
  this.content = new Array();

}

BinaryHeap.prototype.hasExecutedUntil = function(score) {

  /*
   * BinaryHeap.hasExecutedUntil
   * Returns true if the binary heap has been executed until
   */

  if(this.isEmpty()) {
    return true;
  }

  return this.next().getScore() > score;

}

BinaryHeap.prototype.isEmpty = function() {

  /*
   * BinaryHeap.isEmpty
   * Returns true if the heap has no nodes left
   */

  return this.size() === 0;

}

BinaryHeap.prototype.remove = function(node) {

  /*
   * BinaryHeap.remove
   * Removes an item from the binary heap
   */

  // Go from back to front (likely we are removing an event far in the future; otherwise cancel)
  let index = this.content.lastIndexOf(node);

  if(index === -1) {
    return;
  }

  let end = this.content.pop();

  // Ending node was what we wanted to remove
  if(node === end) {
    return;
  }

  // Replace the node with the end
  this.content[index] = end;

  // Make sure the end bubbles up or sinks down
  if(end.getScore() < node.getScore()) {
    this.bubbleUp(index);
  } else {
    this.sinkDown(index);
  }

}

BinaryHeap.prototype.next = function() {

  /*
   * BinaryHeap.next
   * Returns a reference to next scheduled node in the heap
   */

  return this.content.head();

}

BinaryHeap.prototype.push = function(element) {

  /*
   * BinaryHeap.push
   * Adds an element to the binary heap
   */

  // Add the new element to the end of the array.
  this.content.push(element);

  // Allow it to bubble up.
  this.bubbleUp(this.content.length - 1);

}

BinaryHeap.prototype.pop = function() {

  /*
   * BinaryHeap.pop
   * Pops the top element of the binary heap
   */

  // Store the first element so we can return it later.
  let result = this.next();

  // Get the element at the end of the array.
  let end = this.content.pop();

  // If there are any elements left, put the end element at the
  // start, and let it sink down.
  if(this.content.length > 0) {
    this.content[0] = end;
    this.sinkDown(0);
  }

  return result;

}

BinaryHeap.prototype.size = function() {

  /*
   * BinaryHeap.size
   * Returns the size of the binary heap
   */

  return this.content.length;

}

BinaryHeap.prototype.rescoreElement = function(node) {

  /*
   * BinaryHeap.rescoreElement
   * Rescores an element within the binary heap
   */

  let index = this.content.indexOf(node);

  if(index === -1) {
    return console.error("Attempted to rescore a node that does not exist in the heap");
  }

  this.bubbleUp(index);

}

BinaryHeap.prototype.bubbleUp = function(n) {

  /*
   * BinaryHeap.bubbleUp
   * Bubbles an element up towards the root until the heap invariant holds
   */

  // Fetch the element that has to be moved.
  let element = this.content[n];
  let elemScore = element.getScore();

  // When at the root, an element can not bubble up any further.
  while(n > 0) {

    // Compute the parent element's index, and fetch it.
    let parentN = ((n + 1) >> 1) - 1;
    let parent = this.content[parentN];

    // Found a parent that is not greater, no need to bubble up any further.
    if(elemScore >= parent.getScore()) {
      break;
    }

    // Swap the elements if the parent is greater.
    this.content[parentN] = element;
    this.content[n] = parent;
    n = parentN;

  }

}

BinaryHeap.prototype.sinkDown = function(n) {

  /*
   * BinaryHeap.sinkDown
   * Sinks an element down towards the leaves until the heap invariant holds
   */

  // Look up the target element and its score.
  let length = this.content.length;
  let element = this.content[n];
  let elemScore = element.getScore();

  while(true) {

    // Compute the indices of the child elements.
    let child2N = (n + 1) << 1;
    let child1N = child2N - 1;

    // This is used to store the new position of the element, if any.
    let swap = null;
    let child1Score;

    // If the first child exists (is inside the array)...
    if(child1N < length) {

      // Look it up and compute its score.
      let child1 = this.content[child1N];
      child1Score = child1.getScore();

      // If the score is less than our element's, we need to swap.
      if(child1Score < elemScore) {
        swap = child1N;
      }

    }

    // Do the same checks for the other child.
    if(child2N < length) {

      let child2 = this.content[child2N];
      let child2Score = child2.getScore();

      if(child2Score < (swap === null ? elemScore : child1Score)) {
        swap = child2N;
      }

    }

    if(swap === null) {
      break;
    }

    // If the element needs to be moved, swap it, and continue.
    this.content[n] = this.content[swap];
    this.content[swap] = element;
    n = swap;

  }

}

export { BinaryHeap };
