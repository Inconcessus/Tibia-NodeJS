const PointerRouter = function(interaction) {

  /*
   * Class PointerRouter
   * Recognizes taps, long presses, and drags and maps them to Interaction intents
   */

  // Reference the interaction class
  this.interaction = interaction;

  // State for the pointer
  this.pointerId = null;
  this.downObject = null;
  this.downPoint = null;
  this.longPressTimer = null;
  this.actionFired = false;

  // Set while the active gesture feeds a held control button instead of a tap or drag
  this.controlGesture = false;

  // All the pointer listeners
  this.initEventListeners();

}

PointerRouter.prototype.initEventListeners = function() {

  /*
   * PointerRouter.initEventListeners
   * Attaches the only game-input listeners in the client
   */

  document.body.addEventListener("pointerdown", this.handlePointerDown.bind(this));
  document.body.addEventListener("pointermove", this.handlePointerMove.bind(this));
  document.body.addEventListener("pointerup", this.handlePointerUp.bind(this));
  document.body.addEventListener("pointercancel", this.handlePointerCancel.bind(this));
  document.body.addEventListener("contextmenu", this.handleContextMenu.bind(this));

}

PointerRouter.prototype.isClassicControlsEnabled = function(event) {

  /*
   * PointerRouter.isClassicControlsEnabled
   * Returns true if the player has classic controls enabled
   */

  return document.getElementById("enable-classic-controls").checked;

}

PointerRouter.prototype.handleContextMenu = function(event) {

  /*
   * PointerRouter.handleContextMenu
   * A secondary click opens the menu
   */

  event.preventDefault();

  // MacOSX treats click + control as a secondary click, so it arrives here
  if(event.ctrlKey) {
    return this.handleControlClick(event);
  }

  // Open the context menu
  gameClient.interface.menuManager.openForEvent(event);

}

PointerRouter.prototype.handleControlClick = function(event) {

  /*
   * PointerRouter.handleControlClick
   * Routes a macOS ctrl-click into the gesture its pointerdown missed, resolved on release
   */

  // A press the pointerdown already claimed is resolved by its own release
  if(this.downPoint !== null) {
    return;
  }

  // Open an uncaptured gesture for a ctrl-click the pointerdown missed (a Mac trackpad can skip it)
  let object = this.interaction.getSelectedObject(event);

  if(object !== null) {
    this.beginGesture(object, event, null);
  }

}

PointerRouter.prototype.handlePointerDown = function(event) {

  /*
   * PointerRouter.handlePointerDown
   * Begins a gesture and decides whether this router claims the pointer
   */

  // Ignore extra pointers while a gesture is already tracked, so a second finger (say one
  // holding a control button while the other points) does not start a rival gesture
  if(this.downPoint !== null) {
    return;
  }

  // Any press outside an open context menu dismisses it
  if(gameClient.interface.menuManager.isOpened() && event.target.closest(".contextmenu") === null) {
    gameClient.interface.menuManager.close();
  }

  // Only the primary button drives a tap or drag; secondary clicks (Mac two
  // fingers, Windows right button) are handled by the contextmenu event.
  if(event.button !== 0) {
    return;
  }

  if(!gameClient.networkManager.isConnected()) {
    return;
  }

  let object = this.interaction.getSelectedObject(event);

  // A press off any game object can still long-press into a UI context menu
  // (chat, friends, battle list) that a desktop right click opens directly
  if(object === null) {
    this.scheduleMenuHold(event);
    return;
  }

  event.preventDefault();

  // A held control button turns this pointing finger into a walk or turn direction,
  // not a tap or drag: no long-press menu, no drop preview
  if(gameClient.gameControls.isActive() && object.source === CONST.SPACE.TILE) {
    this.controlGesture = true;
    this.beginGesture(object, event, event.pointerId);
    this.downPoint.target.setPointerCapture(event.pointerId);
    gameClient.gameControls.point(event);
    return;
  }

  if(event.pointerType === "mouse" && !event.ctrlKey && !event.shiftKey) {
    this.interaction.setCursor("grabbing");
  }

  this.beginGesture(object, event, event.pointerId);

  // Capture keeps the gesture alive as a drag crosses DOM elements
  this.downPoint.target.setPointerCapture(event.pointerId);

  // Touch must arm the longer press
  if(event.pointerType !== "mouse") {
    this.scheduleHold();
  }

}

PointerRouter.prototype.beginGesture = function(object, event, pointerId) {

  /*
   * PointerRouter.beginGesture
   * Seeds the single active gesture from a press; pointerId is null when it is uncaptured
   */

  this.pointerId = pointerId;
  this.downObject = object;

  this.downPoint = new Object({
    "target": event.target,
    "clientX": event.clientX,
    "clientY": event.clientY,
    "pageX": event.pageX,
    "pageY": event.pageY
  });

  this.actionFired = false;

}

PointerRouter.prototype.scheduleMenuHold = function(event) {

  /*
   * PointerRouter.scheduleMenuHold
   * Arms a long-press context menu over a UI element without claiming the pointer,
   * so a touch reaches the menus a desktop right click opens through the contextmenu event
   */

  // A mouse already reaches these menus through its own contextmenu event
  if(event.pointerType === "mouse") {
    return;
  }

  // Nothing under this press opens a context menu
  if(gameClient.interface.menuManager.getMenuIdForTarget(event.target) === null) {
    return;
  }

  // Track the press so a move or lift cancels the hold, but leave the pointer
  // uncaptured and undefaulted so scrolling and typing keep working
  this.beginGesture(null, event, event.pointerId);
  this.scheduleHold();

}

PointerRouter.prototype.scheduleHold = function() {

  /*
   * PointerRouter.scheduleHold
   * Schedules the context menu for a stationary touch or pen hold
   */

  // Count for seconds before firing
  this.longPressTimer = setTimeout(function() {

    this.clearHold();

    // Open the event menu
    this.actionFired = gameClient.interface.menuManager.openForEvent(this.downPoint);

    if(this.actionFired) {
      this.interaction.setCursor("auto");
    }

  }.bind(this), gameClient.interface.settings.getLongPressDelay());

}

PointerRouter.prototype.clearHold = function() {

  /*
   * PointerRouter.clearHold
   * Cancels a pending long-press context menu
   */

  // Already null
  if(this.longPressTimer === null) {
    return;
  }

  // Clear dangling timers
  clearTimeout(this.longPressTimer);
  this.longPressTimer = null;

}

PointerRouter.prototype.handlePointerMove = function(event) {

  /*
   * PointerRouter.handlePointerMove
   * Tracks the drag destination, or updates hover feedback while idle
   */

  // Idle: mouse hover feedback runs when no gesture is active
  if(this.downPoint === null) {

    if(event.pointerType === "mouse") {
      this.interaction.hover(event);
    }

    return;

  }

  if(!this.isSamePointer(event.pointerId)) {
    return;
  }

  // Suppress scrolling only while actually dragging an object
  if(this.downObject !== null) {
    event.preventDefault();
  }

  // Check movement distance from current event to mouse down
  let dx = event.clientX - this.downPoint.clientX;
  let dy = event.clientY - this.downPoint.clientY;

  // Moved away: not a hold so disable it
  if(Math.hypot(dx, dy) >= gameClient.interface.settings.getDragThreshold()) {
    this.clearHold();
  }

  // Track the object under the pointer so the renderer can preview the drop
  let element = document.elementFromPoint(event.clientX, event.clientY);

  if(element === null) {
    return this.interaction.currentHoverObject = null;
  }

  this.interaction.currentHoverObject = this.interaction.getSelectedObject(event, element);

  // A control gesture re-points the held button at where the finger now is
  if(this.controlGesture) {
    gameClient.gameControls.point(event);
  }

}

PointerRouter.prototype.handlePointerUp = function(event) {

  /*
   * PointerRouter.handlePointerUp
   * Ends the gesture and dispatches it to the matching intent
   */

  // Resolve the active gesture; a captured one ignores unrelated pointers
  if(this.downPoint === null) {
    return;
  }

  // Different pointer
  if(!this.isSamePointer(event.pointerId)) {
    return;
  }

  // Always clear when moving up
  this.clearHold();

  // Resolve the released object before releasePointer clears the gesture state
  let toObject = null;

  let element = document.elementFromPoint(event.clientX, event.clientY);

  if(element !== null) {
    toObject = this.interaction.getSelectedObject(event, element);
  }

  // A long press already opened the context menu, and a control gesture only pointed a
  // direction; otherwise map the completed gesture to a tap or drag
  if(!this.actionFired && !this.controlGesture) {
    this.dispatchRelease(event, this.downObject, toObject);
  }

  this.releasePointer(event);
  this.resetCursor(event);

}

PointerRouter.prototype.dispatchRelease = function(event, fromObject, toObject) {

  /*
   * PointerRouter.dispatchRelease
   * Binds a completed gesture to an intent: drag moves (or assigns to a hotkey), ctrl tap uses, shift tap looks, tap walks
   */

  // Finish an active use-with by applying it to the released object
  if(this.interaction.multiUseObject !== null) {

    if(toObject !== null) {
      this.interaction.useWith(this.interaction.multiUseObject, this.interaction.getUseObject(toObject));
    }

    return;

  }

  // A press off any object was only a menu candidate, or a cancelled gesture
  if(fromObject === null) {
    return;
  }

  // Released over a function key of the hotkey bar assigns the dragged item to it
  let hotkeyIndex = gameClient.interface.hotkeyBar.getDropIndex(event);

  if(toObject === null && hotkeyIndex !== null) {
    return gameClient.interface.hotkeyBar.assignItem(hotkeyIndex, fromObject.which.peekIndex(fromObject.index));
  }

  // Released off any slot but over a container window still moves the item into it
  if(toObject === null) {
    toObject = this.interaction.getContainerDropObject(event);
  }

  if(toObject === null) {
    return;
  }

  // Not the same object: request a move (when touching always assume move-with-control)
  if(!this.isSameObject(fromObject, toObject)) {
    return this.interaction.move(fromObject, toObject, event.shiftKey, event.ctrlKey || event.pointerType === "touch");
  }

  // Otherwise it is a tap on the object: use, look, or the default walk
  if(event.ctrlKey) {
    return this.interaction.use(this.interaction.getUseObject(fromObject));
  }

  if(event.shiftKey) {
    return this.interaction.look(fromObject);
  }

  // Fire the primary action
  return this.interaction.primary(fromObject);

}

PointerRouter.prototype.isSameObject = function(one, two) {

  /*
   * PointerRouter.isSameObject
   * Returns whether two objects are the exact same tile or slot (a click, not a drag)
   */

  if(one === null || two === null) {
    return false;
  }

  // The index and which must match
  return (one.which === two.which) && (one.index === two.index);

}

PointerRouter.prototype.resetCursor = function(event) {

  /*
   * PointerRouter.resetCursor
   * Restores the idle cursor from the held modifier and use-with state
   */

  // Always crosshair when multi-use
  if(this.interaction.multiUseObject !== null) {
    return this.interaction.setCursor("crosshair");
  }

  // Click
  if(event.ctrlKey) {
    return this.interaction.setCursor("pointer");
  }

  // View
  if(event.shiftKey) {
    return this.interaction.setCursor("zoom-in");
  }

  // Default
  this.interaction.setCursor("auto");

}

PointerRouter.prototype.releasePointer = function(event) {

  /*
   * PointerRouter.releasePointer
   * Releases pointer capture and clears the active gesture bookkeeping
   */

  this.clearHold();

  // A control gesture stops naming a direction the moment its finger lifts
  if(this.controlGesture) {
    gameClient.gameControls.clearPoint();
  }

  if(this.downPoint !== null && this.downPoint.target.hasPointerCapture(event.pointerId)) {
    this.downPoint.target.releasePointerCapture(event.pointerId);
  }

  this.pointerId = null;
  this.downObject = null;
  this.downPoint = null;
  this.actionFired = false;
  this.controlGesture = false;

}

PointerRouter.prototype.isSamePointer = function(pointerId) {

  /*
   * PointerRouter.isSamePointer
   * Returns true if the pointer is the same as passed
   */


  if(this.pointerId === null) {
    return true;
  }

  return pointerId === this.pointerId;

}

PointerRouter.prototype.handlePointerCancel = function(event) {

  /*
   * PointerRouter.handlePointerCancel
   * Abandons a gesture interrupted by the browser or operating system
   */

  // Abandon the active gesture, captured or not
  if(this.downPoint === null) {
    return;
  }

  if(!this.isSamePointer(event.pointerId)) {
    return;
  }

  // Release and reset
  this.releasePointer(event);
  this.resetCursor(event);

}

export { PointerRouter };
