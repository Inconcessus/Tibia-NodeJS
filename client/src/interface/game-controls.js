const GameControls = function() {

  /*
   * Class GameControls
   * On-screen touch controls: one hand holds a MOVE or TURN button while the other
   * points on the game screen. MOVE walks toward the point for as long as it is held;
   * TURN faces it. Neither exists on a keyboard, which keeps its own bindings.
   */

  // The held button, or null when neither is pressed
  this.mode = null;

  // The cardinal the pointing finger names, or null when it points at nothing
  this.direction = null;

  this.bindButton(document.getElementById("control-move"), this.MODE_MOVE);
  this.bindButton(document.getElementById("control-turn"), this.MODE_TURN);

}

GameControls.prototype.MODE_MOVE = "move";
GameControls.prototype.MODE_TURN = "turn";

GameControls.prototype.bindButton = function(element, mode) {

  /*
   * GameControls.bindButton
   * A press holds the mode until the finger lifts, wherever on screen it lifts
   */

  element.addEventListener("pointerdown", function(event) {
    event.preventDefault();
    element.setPointerCapture(event.pointerId);
    element.classList.add("active");
    this.mode = mode;
  }.bind(this));

  element.addEventListener("pointerup", function() {
    element.classList.remove("active");
    this.lift();
  }.bind(this));

  element.addEventListener("pointercancel", function() {
    element.classList.remove("active");
    this.lift();
  }.bind(this));

}

GameControls.prototype.isActive = function() {

  /*
   * GameControls.isActive
   * Returns whether a control button is currently held
   */

  return this.mode !== null;

}

GameControls.prototype.lift = function() {

  /*
   * GameControls.lift
   * Releasing the button drops the mode and stops any pointing
   */

  this.mode = null;
  this.direction = null;

}

GameControls.prototype.point = function(event) {

  /*
   * GameControls.point
   * The pointing finger names a direction: store it and, when turning, face it at once
   */

  this.direction = this.getDirection(event);

  if(this.mode === this.MODE_TURN && this.direction !== null) {
    gameClient.interaction.turn(this.direction);
  }

}

GameControls.prototype.clearPoint = function() {

  /*
   * GameControls.clearPoint
   * The pointing finger lifted, so it names no direction
   */

  this.direction = null;

}

GameControls.prototype.getDirection = function(event) {

  /*
   * GameControls.getDirection
   * The cardinal of the larger offset from the player (screen centre) to the finger,
   * measured in tiles, or null when the finger rests on the player's own tile
   */

  let canvas = gameClient.renderer.screen.getCanvas();
  let rect = canvas.getBoundingClientRect();

  // The player always renders at the centre of the screen; the finger's offset from
  // there, in tiles, is the walk vector, and its larger component wins the direction
  let columns = canvas.width / SPRITE_SIZE;
  let rows = canvas.height / SPRITE_SIZE;

  let tilesX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / columns);
  let tilesY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / rows);

  // Resting on the player's own tile: no direction
  if(Math.abs(tilesX) < 0.5 && Math.abs(tilesY) < 0.5) {
    return null;
  }

  if(Math.abs(tilesX) >= Math.abs(tilesY)) {
    if(tilesX > 0) {
      return CONST.DIRECTION.EAST;
    }
    return CONST.DIRECTION.WEST;
  }

  if(tilesY > 0) {
    return CONST.DIRECTION.SOUTH;
  }

  return CONST.DIRECTION.NORTH;

}

GameControls.prototype.handleInput = function() {

  /*
   * GameControls.handleInput
   * Steps the player each frame while MOVE is held and a direction is pointed, on the keyboard's cadence
   */

  if(this.mode !== this.MODE_MOVE || this.direction === null) {
    return;
  }

  // A modal owns the screen: the MOVE control is suspended and a running chase keeps going
  if(gameClient.interface.modalManager.isOpened()) {
    return;
  }

  let movement = gameClient.player.movementSystem;

  // Manual stepping cancels any autowalk and follow, as the keyboard does
  gameClient.player.stopFollow();

  if(!movement.isServerConfirmed()) {
    return;
  }

  // Mid-step: queue the next direction so the walk stays seamless
  if(movement.isMoving()) {
    return movement.extendMovementBuffer(this.direction);
  }

  gameClient.player.handleMoveDirection(this.direction);

}

export { GameControls };
