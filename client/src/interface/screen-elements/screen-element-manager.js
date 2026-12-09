import { MessageElement } from "./screen-element-message.js";
import { FloatingElement } from "./screen-element-floating.js";

const ScreenElementManager = function() {

  /*
   * Class ScreenElementManager
   * Wrapper that contains all text on the screen. Texts are rendered in the DOM and not on the canvas
   */

  // Collection of active texts on the screen
  this.activeTextElements = new Set();
  this.creatureTextElements = new Map();

  // Where all the text elements live
  this.screenWrapper = document.getElementById("text-wrapper");

}

ScreenElementManager.prototype.clear = function() {

  /*
   * ScreenElementManager.clear
   * Removes all character and text elements from the DOM
   */

  // Remove all character elements from the DOM
  for(let creature of gameClient.world.getActiveCreatures().values()) {
    creature.characterElement.remove();
  }

  // All active elements
  for(let activeElement of this.activeTextElements) {
    activeElement.remove();
  }

  this.activeTextElements = new Set();
  this.creatureTextElements = new Map();

}

ScreenElementManager.prototype.render = function() {

  /*
   * ScreenElementManager.render
   * Renders the active text to the DOM by moving the active text elements
   */

  // Render the character elements
  this.renderCharacterElements();

  for(let screenElement of Array.from(this.activeTextElements)) {

    screenElement.setTextPosition();

    // Do not render after expired
    if(screenElement.isExpired()) {
      this.deleteTextElement(screenElement);
    }

  }

}

ScreenElementManager.prototype.renderCharacterElements = function() {

  /*
   * ScreenElementManager.renderCharacterElements
   * Renders the floating name elements above the active creatures
   */

  // Go over all the creatures that are active
  for(let creature of gameClient.world.getActiveCreatures().values()) {

    // Creatures without a nameplate have no element in the DOM
    if(!creature.showName) {
      continue;
    }

    // Do not show the name element when on another floor
    if(gameClient.player.getPosition().z !== creature.getPosition().z) {
      creature.characterElement.hide();
      continue;
    }

    // Do not waste time rendering creatures that are not visible
    if(gameClient.world.lattice.isOutsideViewport(creature.getPosition(), 8, 6)) {
      creature.characterElement.hide();
      continue;
    }

    // Show before update: a hidden element measures zero, which misplaces the clamped transform
    creature.characterElement.show();
    creature.characterElement.update();

  }

}

ScreenElementManager.prototype.createFloatingTextElement = function(message, position, color) {

  /*
   * ScreenElementManager.createFloatingTextElement
   * Creates a floating text element at a position unless the document is hidden or off-screen
   */

  if(document.hidden) {
    return null;
  }

  // An emote for a creature that is loaded but off-screen is not drawn, like the character elements
  if(gameClient.world.lattice.isOutsideViewport(position, 8, 6)) {
    return null;
  }

  return this.addTextElement(new FloatingElement(message, position, color));

}

ScreenElementManager.prototype.addTextElement = function(messageElement) {

  /*
   * ScreenElementManager.addTextElement
   * Adds a text element to the screen wrapper and tracks it as active
   */

  // Keep a reference to all active elements
  this.activeTextElements.add(messageElement);

  // Add the element to the screen wrapper
  this.screenWrapper.appendChild(messageElement.element);

  messageElement.setTextPosition()

  return messageElement;

}

ScreenElementManager.prototype.createTextElement = function(entity, message, color) {

  /*
   * ScreenElementManager.createTextElement
   * Creates a text element and puts it on the screen
   */

  return this.createTextElementAt(
    entity.getId(),
    entity.getMessageSpeakerName(),
    entity.getPosition(),
    message,
    color
  );

}

ScreenElementManager.prototype.createTextElementAt = function(creatureId, name, position, message, color) {

  /*
   * ScreenElementManager.createTextElementAt
   * Creates speech text from explicit render data when no client entity is available
   */

  // Do not add the element when the document is hidden from view
  if(document.hidden) {
    return null;
  }

  let textElement = new MessageElement(creatureId, name, position, message, color);
  let previous = this.creatureTextElements.get(textElement.creatureId);

  if(previous !== undefined) {
    this.deleteTextElement(previous);
  }

  this.creatureTextElements.set(textElement.creatureId, textElement);

  this.addTextElement(textElement);

  // Wrapped text only has a measurable width once the element is in the DOM
  textElement.fitWidth();

  return textElement;

}

ScreenElementManager.prototype.deleteTextElement = function(textElement) {

  /*
   * ScreenElementManager.deleteTextElement
   * Deletes the text element from the DOM
   */

  // Remove the element and reference
  textElement.remove();

  // Delete reference
  this.activeTextElements.delete(textElement);

  if(this.creatureTextElements.get(textElement.creatureId) === textElement) {
    this.creatureTextElements.delete(textElement.creatureId);
  }

}

ScreenElementManager.prototype.add = function(element) {

  /*
   * ScreenElementManager.add
   */

  this.screenWrapper.appendChild(element);

}

export { ScreenElementManager };
