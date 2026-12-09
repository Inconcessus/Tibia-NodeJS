const ChaseToggle = function(element) {

  /*
   * Class ChaseToggle
   * Wrapper for the button that toggles chasing the creature the player is attacking.
   * Chasing is a client-only preference: while it is on, attacking a creature also follows it.
   */

  this.element = element;
  this.enabled = localStorage.getItem("chase") === "true";

  this.element.addEventListener("click", this.handleClick.bind(this));

  this.render();

}

ChaseToggle.prototype.isEnabled = function() {

  /*
   * ChaseToggle.isEnabled
   * Returns whether chasing is currently enabled
   */

  return this.enabled;

}

ChaseToggle.prototype.handleClick = function() {

  /*
   * ChaseToggle.handleClick
   * Flips the chase setting, persists it, and brings the chase in line with the current target
   */

  this.enabled = !this.enabled;
  localStorage.setItem("chase", this.enabled);
  this.render();

  gameClient.player.reconcileChase();

}

ChaseToggle.prototype.disable = function() {

  /*
   * ChaseToggle.disable
   * Turns chasing off when the player takes manual control of movement
   */

  if(!this.enabled) {
    return;
  }

  this.enabled = false;
  localStorage.setItem("chase", this.enabled);
  this.render();

}

ChaseToggle.prototype.render = function() {

  /*
   * ChaseToggle.render
   * Marks the button as active while chasing is enabled
   */

  this.element.classList.toggle("active", this.enabled);

}

export { ChaseToggle };
