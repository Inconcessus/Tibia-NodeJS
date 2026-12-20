import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { PlayerSkillPacket } from "../network/protocol.js";

const Skills = function(player, skills) {

  /*
   * Class Skills
   * Wrapper for the player skills
   */

  this.player = player;

  // Add all these skills as player properties
  this.skills = new Map();
  this.skills.set(CONST.SKILLS.MAGIC, skills.magic);
  this.skills.set(CONST.SKILLS.FIST, skills.fist);
  this.skills.set(CONST.SKILLS.CLUB, skills.club);
  this.skills.set(CONST.SKILLS.SWORD, skills.sword);
  this.skills.set(CONST.SKILLS.AXE, skills.axe);
  this.skills.set(CONST.SKILLS.DISTANCE, skills.distance);
  this.skills.set(CONST.SKILLS.SHIELDING, skills.shielding);
  this.skills.set(CONST.SKILLS.FISHING, skills.fishing);
  this.skills.set(CONST.SKILLS.EXPERIENCE, skills.experience);

  // Combat tries still credited toward skill advance since the last blood hit
  this.credit = 0;

}

Skills.prototype.getSkillValue = function(type) {

  /*
   * Skills.getSkillValue
   * Returns the value of a particular skill
   */

  if(!this.skills.has(type)) {
    return null;
  }

  return this.skills.get(type);

}

Skills.prototype.setSkillValue = function(type, value) {

  /*
   * Skills.setSkillValue
   * Sets the raw value of a skill
   */

  if(!this.skills.has(type)) {
    return null;
  }

  this.skills.set(type, value);

  return value;

}

Skills.prototype.getSkillConstant = function(type) {

  /*
   * Skills.getSkillConstant
   * Returns the constant for each skill
   */

  switch(type) {
    case CONST.SKILLS.MAGIC:
      return 1600;
    case CONST.SKILLS.FIST:
    case CONST.SKILLS.CLUB:
    case CONST.SKILLS.SWORD:
    case CONST.SKILLS.AXE:
      return 50;
    case CONST.SKILLS.DISTANCE:
      return 25;
    case CONST.SKILLS.SHIELDING:
      return 100;
    case CONST.SKILLS.FISHING:
      return 20;
  }

  return null;

}

Skills.prototype.set = function(type, value) {

  /*
   * Skills.set
   * Sets the current skill to the current value
   */

  this.skills.set(type, value);

  // Push the change to the client as a single-skill update
  this.player.write(new PlayerSkillPacket(this, type));

}

Skills.prototype.add = function(type, value) {

  /*
   * Skills.add
   * Adds an amount to a skill of type
   */

  // Does not exist
  if(!this.skills.has(type)) {
    return null;
  }

  // Get the current level and value
  let currentValue = this.getSkillValue(type);
  let currentSkillLevel = this.getSkillLevel(type);

  // Update with the new value
  this.skills.set(type, currentValue + value);

  let newSkillLevel = this.getSkillLevel(type);

  if(newSkillLevel > currentSkillLevel) {

    let text = this.getSkillName(type);

    if(text !== null) {
      this.player.sendServerMessage(`You advanced to ${text} level ${newSkillLevel}.`, CONST.COLOR.WHITE);
    }

  }

  // Push the change to the client as a single-skill update
  this.player.write(new PlayerSkillPacket(this, type));

  // Return new value for convenience
  return currentValue + value;

}

Skills.prototype.registerBloodHit = function() {

  /*
   * Skills.registerBloodHit
   * Opens the skill-advance window after the owner draws blood so the next combat tries advance skills
   */

  // A blood hit opens a window of this many combat tries during which swings, shots and blocks still
  const MAX_SKILL_CREDIT = 30;

  this.credit = MAX_SKILL_CREDIT;

}

Skills.prototype.spendCombatTry = function() {

  /*
   * Skills.spendCombatTry
   * Spends one combat try and returns whether it fell inside the blood-hit window and so advances a skill
   */

  if(this.credit === 0) {
    return false;
  }

  this.credit--;

  return true;

}

Skills.prototype.getSkillName = function(type) {

  /*
   * Skills.getSkillName
   * Returns the skill name for a skill
   */

  switch(type) {
    case CONST.SKILLS.MAGIC: return "magic";
    case CONST.SKILLS.FIST: return "fist fighting";
    case CONST.SKILLS.CLUB: return "club fighting";
    case CONST.SKILLS.SWORD: return "sword fighting";
    case CONST.SKILLS.AXE: return "axe fighting";
    case CONST.SKILLS.DISTANCE: return "distance fighting";
    case CONST.SKILLS.SHIELDING: return "shielding";
    case CONST.SKILLS.FISHING: return "fishing";
    default: return null;
  }

}

Skills.prototype.toJSON = function() {

  /*
   * Skills.toJSON
   * Serialization of the skills for the players
   */

  // Recover the values from the properties
  return new Object({
    "magic": this.getSkillValue(CONST.SKILLS.MAGIC),
    "fist": this.getSkillValue(CONST.SKILLS.FIST),
    "club": this.getSkillValue(CONST.SKILLS.CLUB),
    "sword": this.getSkillValue(CONST.SKILLS.SWORD),
    "axe": this.getSkillValue(CONST.SKILLS.AXE),
    "distance": this.getSkillValue(CONST.SKILLS.DISTANCE),
    "shielding": this.getSkillValue(CONST.SKILLS.SHIELDING),
    "fishing": this.getSkillValue(CONST.SKILLS.FISHING),
    "experience": this.getSkillValue(CONST.SKILLS.EXPERIENCE)
  });

}

Skills.prototype.getExperience = function(level) {

  /*
   * Skills.getExperience
   * Returns the required experience for a particular level
   */

  return Math.round((50 / 3) * (Math.pow(level, 3) - 6 * Math.pow(level, 2) + 17 * level - 12));

}

Skills.prototype.getSkillValueForLevel = function(type, level) {

  /*
   * Skills.getSkillValueForLevel
   * Returns the value required for a particular skill level
   */

  if(type === CONST.SKILLS.EXPERIENCE) {
    return this.getExperience(level);
  }

  let { skillOffset, A, B } = this.getSkillConstants(type);

  return A * ((Math.pow(B, level - skillOffset) - 1) / (B - 1));

}

Skills.prototype.getSkillPercentage = function(type) {

  /*
   * Skills.getSkillPercentage
   * Returns progress through the current skill level as a percentage
   */

  if(!this.skills.has(type)) {
    return null;
  }

  let level = this.getSkillLevel(type);
  let currentValue = this.getSkillValueForLevel(type, level);
  let nextValue = this.getSkillValueForLevel(type, level + 1);
  let progress = 100 * (this.getSkillValue(type) - currentValue) / (nextValue - currentValue);

  return Math.floor(progress).clamp(0, 100);

}

Skills.prototype.getSkillConstants = function(type) {

  /*
   * Skills.getSkillConstants
   * Returns the skill constants
   */

  // The offset (magic starts at level 0; other skills begin at 10)
  let skillOffset = (type === CONST.SKILLS.MAGIC) ? 0 : 10;

  // Constants
  let A = this.getSkillConstant(type);
  let B = this.player.getVocation().getSkillConstant(type);

  return { skillOffset, A, B }

}

Skills.prototype.getSkillLevel = function(type) {

  /*
   * Skills.getSkillLevel
   * Returns the skill based on the current number of skill skills for a given vocation
   */

  if(!this.skills.has(type)) {
    return null;
  }

  // For experience it is easy: return the level
  if(type === CONST.SKILLS.EXPERIENCE) {
    return this.player.getLevel();
  }

  let value = this.getSkillValue(type);

  let { skillOffset, A, B } = this.getSkillConstants(type);

  // Calculate the level based on the number of skills
  return Math.floor(skillOffset + (Math.log(value * ((B - 1) / A) + 1) / Math.log(B)));

}

export { Skills };
