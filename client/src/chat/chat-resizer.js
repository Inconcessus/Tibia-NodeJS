const ChatResizer = function(element) {

  /*
   * Class ChatResizer
   * Wrapper for the handle that is dragged to set the height of the chatbox below the gamescreen
   */

  this.element = element;

  // The lower container that is resized: it carries the CSS variable read by the layout
  this.lower = element.parentElement;

  // The chatbox always opens at its default height
  this.height = this.MINIMUM_HEIGHT;

  // Bookkeeping of the drag that is in progress (null when idle)
  this.origin = null;

  this.element.addEventListener("pointerdown", this.handlePointerDown.bind(this));
  this.element.addEventListener("pointermove", this.handlePointerMove.bind(this));
  this.element.addEventListener("pointerup", this.handlePointerUp.bind(this));
  this.element.addEventListener("pointercancel", this.handlePointerUp.bind(this));

  this.render();

}

// The height of the lower container in pixels: including the drag handle itself
ChatResizer.prototype.MINIMUM_HEIGHT = 140;

ChatResizer.prototype.getHeight = function() {

  /*
   * ChatResizer.getHeight
   * Returns the height that the chatbox occupies below the gamescreen
   */

  return this.height;

}

ChatResizer.prototype.getMaximumHeight = function() {

  /*
   * ChatResizer.getMaximumHeight
   * Returns the maximum height of the chatbox: the gamescreen above it must keep the height it requires
   */

  let available = this.lower.parentElement.clientHeight - gameClient.interface.getRequiredScreenHeight();

  return Math.max(this.MINIMUM_HEIGHT, available);

}

ChatResizer.prototype.setHeight = function(height) {

  /*
   * ChatResizer.setHeight
   * Clamps the requested height to the available space and applies it to the layout
   */

  this.height = Math.min(Math.max(Math.round(height), this.MINIMUM_HEIGHT), this.getMaximumHeight());

  this.render();

}

ChatResizer.prototype.clamp = function() {

  /*
   * ChatResizer.clamp
   * Fits the chatbox back in the available space: called when the gamescreen is resized
   */

  // The layout has no size when the game interface is hidden: keep the configured height
  if(this.lower.parentElement.clientHeight === 0) {
    return;
  }

  this.setHeight(this.height);

}

ChatResizer.prototype.handlePointerDown = function(event) {

  /*
   * ChatResizer.handlePointerDown
   * Begins a drag from the current pointer position and height
   */

  // Only the primary button drags
  if(event.button !== 0) {
    return;
  }

  this.origin = { "y": event.clientY, "height": this.height };

  // Capture so that the drag continues when the pointer leaves the handle
  this.element.setPointerCapture(event.pointerId);

  event.preventDefault();

}

ChatResizer.prototype.handlePointerMove = function(event) {

  /*
   * ChatResizer.handlePointerMove
   * Resizes the chatbox and the gamescreen above it while the handle is being dragged
   */

  if(this.origin === null) {
    return;
  }

  // Dragging the handle up (a negative delta) makes the chatbox taller
  this.setHeight(this.origin.height + (this.origin.y - event.clientY));

  // The gamescreen has to be rescaled to the space that is left
  gameClient.interface.handleResize();

}

ChatResizer.prototype.handlePointerUp = function(event) {

  /*
   * ChatResizer.handlePointerUp
   * Completes the drag
   */

  if(this.origin === null) {
    return;
  }

  this.origin = null;
  this.element.releasePointerCapture(event.pointerId);

}

ChatResizer.prototype.render = function() {

  /*
   * ChatResizer.render
   * Writes the height to the CSS variable that sizes the lower container
   */

  this.lower.style.setProperty("--chat-height", `${this.height}px`);

}

export { ChatResizer };
