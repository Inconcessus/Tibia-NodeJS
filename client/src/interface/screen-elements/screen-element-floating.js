import { ScreenElement } from "./screen-element.js";

const FloatingElement = function(message, position, color) {

  /*
   * Class FloatingElement
   * Container for text elements that float and disappear
   */

  // Inherits from ScreenElement
  ScreenElement.call(this, "floating-element-template");

  this.position = position.copy();
  this.color = color;
  this.message = message;
  this.start = performance.now();

  this.setColor(color);
  this.setMessage(message);

}

FloatingElement.prototype = Object.create(ScreenElement.prototype);
FloatingElement.prototype.constructor = FloatingElement

FloatingElement.prototype.isExpired = function() {

  /*
   * FloatingElement.isExpired
   * Returns the duration a floating text element should appear on the screen
   */

  return (performance.now() - this.start) > 500;

}

FloatingElement.prototype.getAge = function() {

  /*
   * FloatingElement.getAge
   * Returns the age of the floating text element
   */

  return performance.now() - this.start;

}

FloatingElement.prototype.setTextPosition = function() {

  /*
   * FloatingElement.setTextPosition
   * Updates the screen position of the floating text as it rises
   */

  let position = gameClient.renderer.getStaticScreenPosition(this.position);

  // Animated above player
  position.y -= this.getAge() * 0.001;

  this.updateTextPosition(position);

}

FloatingElement.prototype.setMessage = function(message) {

  /*
   * FloatingElement.setMessage
   * Sets the message of the screen text element
   */

  this.element.querySelector("span").textContent = message;

}

FloatingElement.prototype.setColor = function(color) {

  /*
   * FloatingElement.setColor
   * Sets the color of the screen text element
   */

  this.element.querySelector("span").style.color = gameClient.interface.webcolors.getColor(color);

}

export { FloatingElement };
