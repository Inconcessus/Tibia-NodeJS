const ScreenElement = function(id) {

  /*
   * Class ScreenElement
   * Base class for DOM elements on the game screen
   */

  // Specific classes implement and create the element
  this.element = document.getElementById(id).content.firstElementChild.cloneNode(true);

  // Show the element when it is spawned
  this.show();

}

ScreenElement.prototype.remove = function() {

  /*
   * ScreenElement.remove
   * Removes the element from the DOM
   */

  this.element.remove();

}

ScreenElement.prototype.hide = function() {

  /*
   * ScreenElement.hide
   * Hides the element from the game screen
   */

  this.element.style.display = "none";

}

ScreenElement.prototype.show = function() {

  /*
   * ScreenElement.show
   * Shows the element on the game screen
   */

  this.element.style.display = "block";

}

ScreenElement.prototype.updateTextPosition = function(position) {

  /*
   * ScreenElement.updateTextPosition
   * Applies clamped screen-space transform to text element
   */

  // Get screen size
  let { width, height } = gameClient.renderer.screen.canvas.getBoundingClientRect();

  // Sprite scaling factor
  let scale = gameClient.interface.getSpriteScaling();

  // Convert world position to screen position and center the element
  let x = scale * position.x - (this.element.offsetWidth / 2) + 16;
  let y = scale * position.y - (this.element.offsetHeight / 2) + 8;

  // Clamp within screen bounds
  x = x.clamp(0, width - this.element.offsetWidth);
  y = y.clamp(0, height - this.element.offsetHeight);

  // Apply transform
  this.element.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;

}

export { ScreenElement };
