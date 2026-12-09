const Skills = function() {

  /*
   * Class Skills
   * Wrapper for the skills of the player that are written to the DOM
   */

}

Skills.prototype.setSkills = function(skills) {

  /*
   * Skills.setSkills
   * Writes the skills to the DOM
   */

  let skillWindow = gameClient.interface.windowManager.getWindow("skill-window");

  for(let [ key, { value, percentage } ] of Object.entries(skills)) {
    skillWindow.setSkillValue(key, value, percentage);
  }

}

Skills.prototype.setSkill = function(type, value, percentage) {

  /*
   * Skills.setSkill
   * Updates a single skill row in the skill window by its skill type, ignoring unknown types
   */

  let skillWindow = gameClient.interface.windowManager.getWindow("skill-window");

  // Experience drives the level row; the running total is written separately by setExperience
  switch(type) {
    case CONST.SKILLS.MAGIC: return skillWindow.setSkillValue("magic", value, percentage);
    case CONST.SKILLS.FIST: return skillWindow.setSkillValue("fist", value, percentage);
    case CONST.SKILLS.CLUB: return skillWindow.setSkillValue("club", value, percentage);
    case CONST.SKILLS.SWORD: return skillWindow.setSkillValue("sword", value, percentage);
    case CONST.SKILLS.AXE: return skillWindow.setSkillValue("axe", value, percentage);
    case CONST.SKILLS.DISTANCE: return skillWindow.setSkillValue("distance", value, percentage);
    case CONST.SKILLS.SHIELDING: return skillWindow.setSkillValue("shielding", value, percentage);
    case CONST.SKILLS.FISHING: return skillWindow.setSkillValue("fishing", value, percentage);
    case CONST.SKILLS.EXPERIENCE: return skillWindow.setSkillValue("level", value, percentage);
  }

}

Skills.prototype.setExperience = function(total) {

  /*
   * Skills.setExperience
   * Updates the experience total row in the skill window
   */

  let skillWindow = gameClient.interface.windowManager.getWindow("skill-window");
  skillWindow.setSkillValue("experience", total);

}

export { Skills };
