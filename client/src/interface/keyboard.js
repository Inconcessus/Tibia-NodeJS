
const Keyboard = function() {

  /*
   * Class Keyboard
   * Container for keyboard interaction with the game and interface
   */

  // Add two listeners to up & down: the state is saved and checked every frame
  document.addEventListener("keydown", this.handleKeyDown.bind(this));
  document.addEventListener("keyup", this.handleKeyUp.bind(this));

  // An object that contains the actively pressed keys
  this.activeKeys = new Set();

}

// Configured keys with actions
Keyboard.prototype.KEYS = new Object({
  "TAB": 9,
  "ENTER_KEY": 13,
  "SHIFT_KEY": 16,
  "CONTROL_KEY": 17,
  "ESCAPE": 27,
  "SPACE_BAR": 32,
  "KEYPAD_9": 33,
  "KEYPAD_3": 34,
  "KEYPAD_1": 35,
  "KEYPAD_7": 36,
  "LEFT_ARROW": 37,
  "UP_ARROW": 38,
  "RIGHT_ARROW": 39,
  "DOWN_ARROW": 40,
  "KEY_A": 65,
  "KEY_D": 68,
  "KEY_K": 75,
  "KEY_L": 76,
  "KEY_M": 77,
  "KEY_O": 79,
  "KEY_S": 83,
  "KEY_W": 87,
  "KEY_Q": 81,
  "KEY_E": 69,
  "KEY_Z": 90,
  "KEY_C": 67,
  "F1": 112,
  "F2": 113,
  "F3": 114,
  "F4": 115,
  "F5": 116,
  "F6": 117,
  "F7": 118,
  "F8": 119,
  "F9": 120,
  "F10": 121,
  "F11": 122,
  "F12": 123
});

Keyboard.prototype.setInactive = function() {

  /*
   * Keyboard.setInactive
   * Sets the keyboard to inactive by clearing all the active keys: e.g., when tabbing out holding down a movement key
   */

  return this.activeKeys.clear();

}

Keyboard.prototype.isShiftDown = function() {

  /*
   * Keyboard.isShiftDown
   * Returns true when shift is pressed
   */

  return this.activeKeys.has(this.KEYS.SHIFT_KEY);

}

Keyboard.prototype.isControlDown = function() {

  /*
   * Keyboard.isControlDown
   * Returns true when control is pressed
   */

  return this.activeKeys.has(this.KEYS.CONTROL_KEY);

}

Keyboard.prototype.isTextInputActive = function() {

  /*
   * Keyboard.isTextInputActive
   * True when the DOM owns the keyboard: a text field is focused or chat text is selected to be copied
   */

  // Typing into the chat input or another field
  if(document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") {
    return true;
  }

  // Text dragged over the chat messages: let the browser copy it instead of walking the character
  let selection = window.getSelection();

  if(selection === null) {
    return false;
  }

  return !selection.isCollapsed;

}

Keyboard.prototype.handleInput = function() {

  /*
   * Keyboard.handleInput
   * Handles keyboard input on a given frame
   */

  for(let key of this.activeKeys) {

    // Not a movement key: do not handle
    if(this.getMovementDirectionFromKey(key) === null) {
      continue;
    }

    // A modal owns the keyboard: world-movement keys are ignored and a running chase keeps going
    if(gameClient.interface.modalManager.isOpened()) {
      return;
    }

    // Taking a step by hand means the player takes over movement: cancel any autowalk and follow
    gameClient.player.stopFollow();

    // Must have confirmation from the server before moving to the next action
    if(!gameClient.player.movementSystem.isServerConfirmed()) {
      return;
    }

    // Block keyboard input when the character is moving or when the server has not confirmed movement
    if(gameClient.player.movementSystem.isMoving()) {
      return gameClient.player.movementSystem.extendMovementBuffer(this.getMovementDirectionFromKey(key));
    }

    // Shift is being held down: rotate
    if(this.isShiftDown()) {
      return this.handleCharacterTurn(key);
    } else {
      return this.handleCharacterMove(key);
    }

  }

}

Keyboard.prototype.getMovementDirectionFromKey = function(key) {

  /*
   * Keyboard.getMovementDirectionFromKey
   * Handles keyboard input to move the character 
   */

  // Write the correct identifier to the server and make the player pre-walk on the client side
  switch(key) {
    case this.KEYS.KEYPAD_7:
      return CONST.DIRECTION.NORTHWEST;
    case this.KEYS.KEYPAD_9:
      return CONST.DIRECTION.NORTHEAST;
    case this.KEYS.KEYPAD_1:
      return CONST.DIRECTION.SOUTHWEST;
    case this.KEYS.KEYPAD_3:
      return CONST.DIRECTION.SOUTHEAST;
    case this.KEYS.LEFT_ARROW:
    case this.KEYS.KEY_A:
      return CONST.DIRECTION.WEST;
    case this.KEYS.UP_ARROW:
    case this.KEYS.KEY_W:
      return CONST.DIRECTION.NORTH;
    case this.KEYS.RIGHT_ARROW:
    case this.KEYS.KEY_D:
      return CONST.DIRECTION.EAST;
    case this.KEYS.DOWN_ARROW:
    case this.KEYS.KEY_S:
      return CONST.DIRECTION.SOUTH;
    case this.KEYS.KEY_Q:
      return CONST.DIRECTION.NORTHWEST;
    case this.KEYS.KEY_E:
      return CONST.DIRECTION.NORTHEAST;
    case this.KEYS.KEY_Z:
      return CONST.DIRECTION.SOUTHWEST;
    case this.KEYS.KEY_C:
      return CONST.DIRECTION.SOUTHEAST;
    default: return null;
  }

}

Keyboard.prototype.getDirectionKey = function(key) {

  /*
   * Keyboard.getDirectionKey
   * Handles keyboard input to rotate the character 
   */

  switch(key) {
    case this.KEYS.LEFT_ARROW:
    case this.KEYS.KEY_A:
      return CONST.DIRECTION.WEST;
    case this.KEYS.UP_ARROW:
    case this.KEYS.KEY_W:
      return CONST.DIRECTION.NORTH;
    case this.KEYS.RIGHT_ARROW:
    case this.KEYS.KEY_D:
      return CONST.DIRECTION.EAST;
    case this.KEYS.DOWN_ARROW:
    case this.KEYS.KEY_S:
      return CONST.DIRECTION.SOUTH;
    default:
      return null;
  }

}

Keyboard.prototype.handleCharacterMove = function(key) {

  /*
   * Keyboard.handleCharacterMove
   * Wrapper for movement event to delegate
   */
 
  gameClient.player.handleMoveDirection(this.getMovementDirectionFromKey(key));

}

Keyboard.prototype.handleReturnKey = function(event) {

  /*
   * Keyboard.handleReturnKey
   * Callback event fired when the return key is pressed
   */
 
  // Make sure enter works in textareas
  if(document.activeElement.tagName === "TEXTAREA") {
    return;
  }

  // Delegate to the channel
  gameClient.interface.channelManager.handleReturn();

}

Keyboard.prototype.handleEscapeKey = function() {

  /*
   * Keyboard.handleEscapeKey
   * Callback event fired when the escape key is pressed
   */

  // Drop multi use
  gameClient.interaction.setMultiUseItem(null);

  // Modal windows are closed by canceling
  if(gameClient.interface.modalManager.isOpened()) {
    return gameClient.interface.modalManager.closeCurrentModal();
  }

  // Close opened menu windows
  if(gameClient.interface.menuManager.isOpened()) {
    return gameClient.interface.menuManager.close();
  }

  // If targeting a creature: cancel this too
  if(gameClient.player && gameClient.player.hasTarget()) {
    gameClient.player.cancelTarget();
    return;
  }

  // If following a creature: cancel the follow
  if(gameClient.player && gameClient.player.getFollowTarget() !== null) {
    gameClient.player.setFollowTarget(null);
    return;
  }

  // Delete the local pathfinding cache
  gameClient.player.movementSystem.pathfinder.setPathfindCache(null);

}

Keyboard.prototype.handleCharacterTurn = function(key) {

  /*
   * Keyboard.handleCharacterTurn
   * Turns the player and informs the server too
   */

  gameClient.interaction.turn(this.getDirectionKey(key));

}

Keyboard.prototype.handleKeyDown = function(event) {

  /*
   * Keyboard.handleKeyDown
   * Callback event fired when key is pressed
   */

  // Client is not connected: disable
  if(!gameClient.networkManager.isConnected()) {
    return;
  }

  // The key is not configured with an action: block the action
  if(!this.isConfigured(event.keyCode)) {
    return;
  }

  // Leave the event to the DOM when it owns the keyboard (typing or selecting text to copy)
  if(!this.isTextInputActive()) {
    event.preventDefault();
  }

  // Escape: resolve immediately
  if(event.keyCode === this.KEYS.ESCAPE) {
    return this.handleEscapeKey();
  }

  // Enter: resolve immediately
  if(event.keyCode === this.KEYS.ENTER_KEY) {
    return this.handleReturnKey(event);
  }

  // Tab key for switching channels
  if(event.keyCode === this.KEYS.TAB) {
    event.preventDefault(); 
    return gameClient.interface.channelManager.handleChannelIncrement(1);
  }

  // Ctrl + L (logout): resolve immediately
  if(event.keyCode === this.KEYS.KEY_L) {
    if(this.isControlDown()) {
      return gameClient.interface.sendLogout();
    }
  }

  // Ctrl + E (close channel): resolve immediately
  if(event.keyCode === this.KEYS.KEY_E) {
    if(this.isControlDown()) {
      return gameClient.interface.channelManager.closeCurrentChannel();
    }
  }

  // Ctrl + K (hotkeys): resolve immediately
  if(event.keyCode === this.KEYS.KEY_K) {
    if(this.isControlDown()) {
      // Keep the browser from hijacking the shortcut (e.g., address bar search)
      event.preventDefault();
      return gameClient.interface.modalManager.open("hotkey-modal");
    }
  }

  // Ctrl + O (open channel): resolve immediately
  if(event.keyCode === this.KEYS.KEY_O) {
    if(this.isControlDown()) {
      // Keep the browser from hijacking the shortcut (open file)
      event.preventDefault();
      return gameClient.interface.modalManager.open("chat-modal");
    }
  }

  // Shift
  if(event.keyCode === this.KEYS.SHIFT_KEY) {
    gameClient.interaction.setCursor("zoom-in");
  }

  // Ctrl
  if(event.keyCode === this.KEYS.CONTROL_KEY) {
    gameClient.interaction.setCursor("pointer");
  }

  // F-keys: resolve immediately
  if(event.keyCode >= this.KEYS.F1 && event.keyCode <= this.KEYS.F12) {

    let index = event.keyCode - this.KEYS.F1 + 1;

    // Shift and control select the second and third hotkey set, no modifier the first
    let set = this.isShiftDown() ? 1 : (this.isControlDown() ? 2 : 0);

    // Assigned hotkeys take precedence over the default function key actions
    if(gameClient.interface.hotkeys.handleKey(set, index)) {
      return;
    }

    // A plain, unassigned F12 still captures the screen
    if(set === 0 && event.keyCode === this.KEYS.F12) {
      return gameClient.renderer.takeScreenshot(event);
    }

  }

  // The DOM owns the keyboard: never register these keys for character movement
  if(this.isTextInputActive()) {
    return;
  }

  this.activeKeys.add(event.keyCode);

}

Keyboard.prototype.isConfigured = function(key) {

  /*
   * Keyboard.isConfigured
   * Returns whether a key is supported by the client
   */

  // Check the object
  return Object.values(this.KEYS).includes(key);

}

Keyboard.prototype.handleKeyUp = function(event) {

  /*
   * Keyboard.handleKeyUp
   * Callback event fired when key is released
   */

  // Not configured: return
  if(!this.isConfigured(event.keyCode)) {
    return;
  }

  this.activeKeys.delete(event.keyCode);

}

export { Keyboard };
