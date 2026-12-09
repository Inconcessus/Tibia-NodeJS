import { InteractiveWindow } from "./window.js";

const SkillWindow = function(element) {

  /*
   * Class SkillWindow
   * Makes an element with the window class interactive
   */

  InteractiveWindow.call(this, element);

}

// Set the prototype and constructor
SkillWindow.prototype = Object.create(InteractiveWindow.prototype);
SkillWindow.prototype.constructor = SkillWindow;

SkillWindow.prototype.setSkillValue = function(which, value, percentage) {

  /*
   * SkillWindow.setSkillValue
   * Updates the skill value with a new provided value
   */

  // Select the appropriate skill wrapper element
  let selector = `div[skill="${which}"]`;
  let wrapper = this.element.querySelector(selector);
  let skill = wrapper.querySelector(".skill");

  if(skill !== null) {
    skill.textContent = value.formatNumber();
  }

  let progress = wrapper.querySelector(".skill-progress");

  if(progress !== null) {
    progress.style.transform = `scaleX(${percentage / 100})`;
    progress.title = `You need ${100 - percentage}% to advance to the next level.`;
  }

}

export { SkillWindow };
