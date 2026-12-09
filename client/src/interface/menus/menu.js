const Menu = function(id) {

  /*
   * Class Menu
   * Blueprint for an openeable menu
   */

  // Set the state and reference the element
  this.element = document.getElementById(id);

  // State to keep the down event
  this.downEvent = null;

  // Attach event listeners to the action buttons
  this.initEventListeners();

}

// Empty function callback
Menu.prototype.click = Function.prototype;

Menu.prototype.initEventListeners = function() {

  /*
   * Menu.initEventListeners
   * Attaches the click callback to every button in the menu
   */

  // Get all the buttons in the menu
  let buttons = Array.from(this.element.getElementsByTagName("button"));

  // Reference click event: the "click" function needs to be implemented in the inheriting class
  for(let button of buttons) {
    button.addEventListener("click", this.buttonClose.bind(this));
  }

}

Menu.prototype.open = function(event) {

  /*
   * Menu.open
   * Opens the context menu at the event position
   */

  // Show the element
  this.element.style.display = "block";

  // Update the position of the element based on the clicked position
  this.updateElementPosition(event);

  // Save the event
  this.downEvent = event;

  if(this.openCallback) {
    this.openCallback();
  }

}

Menu.prototype.updateElementPosition = function(event) {

  /*
   * Menu.updateElementPosition
   * Updates the CSS to place the element at the clicked position
   */

  let left = Math.min(document.body.offsetWidth - this.element.offsetWidth, Math.floor(event.pageX));
  let top = Math.min(document.body.offsetHeight - this.element.offsetHeight, Math.floor(event.pageY));

  // Display at the mouse position but limit to the document body
  this.element.style.left = `${left}px`;
  this.element.style.top = `${top}px`;

}

Menu.prototype.close = function() {

  /*
   * Menu.close
   * Closes the menu by hiding the element
   */

  // Set element to none
  this.element.style.display = "none";

}

Menu.prototype.buttonClose = function(event) {

  /*
   * Menu.buttonClose
   * Hides the context menu
   */

  // Delegate to any click handler
  this.click(event);
  this.close();

}

export { Menu };
