import { EventEmitter } from "../../core/event-emitter.js";

const InteractiveWindow = function(element) {

  /*
   * Class InteractiveWindow
   * Makes an element with the window class interactive
   */

  // Inherits from event emitters
  EventEmitter.call(this);

  this.element = element;
  this.body = this.element.querySelector(".body");
  this.header = this.element.querySelector(".header");

  // Attach events to the interactive window
  this.attachEvents();

}

// Set the prototype and constructor
InteractiveWindow.prototype = Object.create(EventEmitter.prototype);
InteractiveWindow.prototype.constructor = InteractiveWindow;

InteractiveWindow.prototype.attachEvents = function() {

  /*
   * InteractiveWindow.attachEvents
   * Attaches events to the window header buttons
   */

  // Each button will trigger a click
  for(let button of this.header.getElementsByTagName("button")) {
    button.addEventListener("click", this.handleButtonClick.bind(this));
  }

}

InteractiveWindow.prototype.setMaxHeight = function(pixels) {

  /*
   * InteractiveWindow.setMaxHeight
   * Sets the maximum height of the body
   */

  // A custom property, not an inline max-height, so the compact media query can
  // drop the cap (max-height: none) without fighting an inline style.
  this.body.style.setProperty("--container-max-height", `${pixels}px`);

}

InteractiveWindow.prototype.setMinHeight = function(pixels) {

  /*
   * InteractiveWindow.setMinHeight
   * Sets the minimum height of the body
   */

  this.body.style.minHeight = `${pixels}px`;

}

InteractiveWindow.prototype.setTitle = function(title) {

  /*
   * InteractiveWindow.setTitle
   * Sets the title of the window
   */

  this.header.querySelector(".title").textContent = title;

}

InteractiveWindow.prototype.isMinimized = function() {

  /*
   * InteractiveWindow.isMinimized
   * Returns true if the window is minimized
   */

  return this.body.classList.contains("hidden");

}

InteractiveWindow.prototype.handleButtonClick = function(event) {

  /*
   * InteractiveWindow.handleButtonClick
   * Delegates a click on a button in the header
   */

  let action = event.target.getAttribute("action");

  switch(action) {
    case "minimize": this.toggleVisibility(); break;
    case "close": this.remove(); break;
  }

  // Emit after the mutation so layout listeners (e.g., container close, window
  // manager save) observe the final DOM state
  this.emit(action);

}

InteractiveWindow.prototype.toggleVisibility = function() {

  /*
   * InteractiveWindow.toggleVisibility
   * Minimizes or restores the window. A restored window that overflows its
   * column just makes the sidebar scroll, so there is no space check
   */

  this.setMinimized(!this.isMinimized());

}

InteractiveWindow.prototype.setMinimized = function(minimized) {

  /*
   * InteractiveWindow.setMinimized
   * Sets the minimized state and swaps the header glyph to reflect it
   */

  this.body.classList.toggle("hidden", minimized);

  let button = this.header.querySelector('button[action="minimize"]');

  if(button === null) {
    return;
  }

  if(minimized) {
    button.textContent = "+";
  } else {
    button.textContent = "−";
  }

}

InteractiveWindow.prototype.open = function() {

  /*
   * InteractiveWindow.open
   * Opens the interactive window by setting the display
   */

  this.element.style.display = "flex";

}

InteractiveWindow.prototype.remove = function() {

  /*
   * InteractiveWindow.remove
   * Removes the DOM element of the interactive window
   */

  this.element.remove();

}

InteractiveWindow.prototype.setContent = function(content) {

  /*
   * InteractiveWindow.setContent
   * Sets the content of a window
   */

  // Replace the nodes
  this.body.replaceChildren(...content);

}

InteractiveWindow.prototype.getWindowElement = function() {

  /*
   * InteractiveWindow.getWindowElement
   * Returns the current element
   */

  return this.element;

}

InteractiveWindow.prototype.addTo = function(stackElement) {

  /*
   * InteractiveWindow.addTo
   * Adds the interactive window to one of the stacks
   */

  // Add the new container to the stack
  stackElement.appendChild(this.element);
  
}

export { InteractiveWindow };
