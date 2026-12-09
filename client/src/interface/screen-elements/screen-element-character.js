import { ScreenElement } from "./screen-element.js";

const CharacterElement = function(creature) {

  /*
   * Class CharacterElement
   * Container for a character element that floats above creatures
   */
  
  // Inherit from screen element
  ScreenElement.call(this, "character-nameplate-template");

  this.creature = creature;

}

CharacterElement.prototype = Object.create(ScreenElement.prototype);
CharacterElement.prototype.constructor = CharacterElement;

CharacterElement.prototype.getColor = function(fraction) {

  /*
   * CharacterElement.getColor
   * Returns the color of the character nameplate
   */

  // Obscured: render as grey
  if(gameClient.player.getMaxVisibleFloor() > this.creature.getMaxVisibleFloor()) {
    return CONST.COLOR.LIGHTGREY;
  }

  // Otherwise based on health
  if(fraction < 0.10) {
    return CONST.COLOR.DARKRED;
  } else if(fraction < 0.25) {
    return CONST.COLOR.RED;
  } else if(fraction < 0.50) {
    return CONST.COLOR.ORANGE;
  } else {
    return CONST.COLOR.LIGHTGREEN;
  }

}

CharacterElement.prototype.update = function() {

  /*
   * CharacterElement.update
   * Updates the nameplate of a character element
   */

  // Fraction of the health bar
  let fraction = this.getCreature().getHealthFraction();

  // Set the color of the health bar too
  let color = gameClient.interface.webcolors.getColor(this.getColor(fraction));

  // The health class element
  let bar = this.element.querySelector(".character-nameplate-health");
  bar.style.backgroundColor = color;
  bar.style.transform = `scaleX(${fraction})`;
  
  // Also update the name element
  let span = this.element.querySelector("span");
  span.textContent = this.getCreature().getName();
  span.style.color = color;

  // Position on the screen
  this.setTextPosition();

}

CharacterElement.prototype.getCreature = function() {

  /*
   * CharacterElement.getCreature
   * Returns the referenced creature
   */

  return this.creature;

}

CharacterElement.prototype.setTextPosition = function() {

  /*
   * CharacterElement.setTextPosition
   * Sets the text position of the character element
   */

  // Get the offset for the character element
  let offset = gameClient.renderer.getCreatureScreenPosition(this.getCreature());

  // Above player
  offset.y -= 0.5

  // Delegate to the generic move function
  this.updateTextPosition(offset);

}

export { CharacterElement };
