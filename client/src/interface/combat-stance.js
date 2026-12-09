import { CombatStancePacket } from "../network/protocol.js";

const CombatStance = function(element) {

  /*
   * Class CombatStance
   * Wrapper for the radio toggle that selects the offensive, balanced or defensive combat stance
   */

  this.element = element;
  this.stance = null;

  // A single delegated listener handles all three buttons
  this.element.addEventListener("click", this.handleClick.bind(this));

}

CombatStance.prototype.getStance = function() {

  /*
   * CombatStance.getStance
   * Returns the currently selected combat stance
   */

  return this.stance;

}

CombatStance.prototype.setStance = function(stance) {

  /*
   * CombatStance.setStance
   * Applies a stance restored from the server without echoing it back
   */

  this.stance = stance;
  this.render();

}

CombatStance.prototype.handleClick = function(event) {

  /*
   * CombatStance.handleClick
   * Selects the stance of the clicked button
   */

  let button = event.target.closest("button[data-stance]");

  // Clicked outside of a stance button
  if(button === null || !this.element.contains(button)) {
    return;
  }

  this.select(Number(button.getAttribute("data-stance")));

}

CombatStance.prototype.select = function(stance) {

  /*
   * CombatStance.select
   * Selects a stance, updates the buttons and informs the server unless it is unchanged
   */

  if(stance === this.stance) {
    return;
  }

  this.stance = stance;
  this.render();

  gameClient.send(new CombatStancePacket(this.stance));

}

CombatStance.prototype.render = function() {

  /*
   * CombatStance.render
   * Marks the button that matches the current stance as the active one
   */

  for(let button of this.element.querySelectorAll("button[data-stance]")) {

    let active = Number(button.getAttribute("data-stance")) === this.stance;

    button.classList.toggle("active", active);

  }

}

export { CombatStance };
