const Draggable = function(handle, delegate) {

  /*
   * Class Draggable
   * Drags a handle element with pointers (mouse, pen, touch) through a delegate
   */

  this.handle = handle;
  this.delegate = delegate;

  this.pointerId = null;
  this.dragElement = null;
  this.startX = 0;
  this.startY = 0;

  // Attached to the document only while a press is held
  this.boundMove = this.handlePointerMove.bind(this);
  this.boundUp = this.handlePointerUp.bind(this);

  this.handle.addEventListener("pointerdown", this.handlePointerDown.bind(this));

}

Draggable.prototype.handlePointerDown = function(event) {

  /*
   * Draggable.handlePointerDown
   * Arms a potential drag from the primary button or a single touch
   */

  if(this.pointerId !== null || !event.isPrimary || event.button !== 0) {
    return;
  }

  if(!this.delegate.canDrag(event)) {
    return;
  }

  this.pointerId = event.pointerId;
  this.dragElement = null;
  this.startX = event.clientX;
  this.startY = event.clientY;

  document.addEventListener("pointermove", this.boundMove);
  document.addEventListener("pointerup", this.boundUp);
  document.addEventListener("pointercancel", this.boundUp);

}

Draggable.prototype.handlePointerMove = function(event) {

  /*
   * Draggable.handlePointerMove
   * Starts the drag past the threshold, then reports movement to the delegate
   */

  if(event.pointerId !== this.pointerId) {
    return;
  }

  // Not dragging yet: wait for the threshold, then ask the delegate to start
  if(this.dragElement === null) {

    let dx = event.clientX - this.startX;
    let dy = event.clientY - this.startY;

    if(Math.hypot(dx, dy) < gameClient.interface.settings.getDragThreshold()) {
      return;
    }

    this.dragElement = this.delegate.startDrag(this.handle);

    if(this.dragElement === null) {
      return this.reset();
    }

    // Capture keeps the gesture alive as the pointer crosses other elements
    this.dragElement.setPointerCapture(this.pointerId);

  }

  event.preventDefault();

  let below = document.elementFromPoint(event.clientX, event.clientY);
  this.delegate.moveDrag(this.dragElement, event, below);

}

Draggable.prototype.handlePointerUp = function(event) {

  /*
   * Draggable.handlePointerUp
   * Ends the drag, or lets a click through when the press never became one
   */

  if(event.pointerId !== this.pointerId) {
    return;
  }

  if(this.dragElement !== null) {

    event.preventDefault();

    if(this.dragElement.hasPointerCapture(event.pointerId)) {
      this.dragElement.releasePointerCapture(event.pointerId);
    }

    this.delegate.endDrag(this.dragElement);

  }

  this.reset();

}

Draggable.prototype.reset = function() {

  /*
   * Draggable.reset
   * Detaches the transient listeners and clears the gesture state
   */

  document.removeEventListener("pointermove", this.boundMove);
  document.removeEventListener("pointerup", this.boundUp);
  document.removeEventListener("pointercancel", this.boundUp);

  this.pointerId = null;
  this.dragElement = null;

}

export { Draggable };
