import CONST from "#const/constants.json" with { "type": "json" };

import { Skills } from "../player/skills.js";
import { Vocation } from "../player/vocation.js";
import { Sex } from "../player/sex.js";

const HighscoreView = function(data) {

  /*
   * Class HighscoreView
   * The view of one character while a board is ranked
   */

  // The stored document holds everything the character is; a board reads only a curated few fields
  this.data = data;
  this.vocation = new Vocation(this.data.vocation);
  this.skills = new Skills(this, this.data.skills);
  this.sex = new Sex(data.sex);

}

HighscoreView.prototype.getVocation = function() {

  /*
   * HighscoreView.getVocation
   * Returns the vocation the skill levels are computed against
   */

  return this.vocation;

}

HighscoreView.prototype.getLevel = function() {

  /*
   * HighscoreView.getLevel
   * Returns the experience level the skill levels are computed against
   */

  return this.data.level;

}

HighscoreView.prototype.getName = function() {

  /*
   * HighscoreView.getName
   * Returns the character name a board row leads to
   */

  return this.data.name;

}

HighscoreView.prototype.getRankValue = function(skill) {

  /*
   * HighscoreView.getRankValue
   * Returns the value a category ranks this character by: its experience, or a computed skill level
   */

  if(skill === CONST.SKILLS.EXPERIENCE) {
    return this.data.skills.experience;
  }

  return this.skills.getSkillLevel(skill);

}

HighscoreView.prototype.toBoardRow = function(category) {

  /*
   * HighscoreView.toBoardRow
   * Returns the compact row a board shows: the character, its vocation and level, and the ranked value
   */

  return new Object({
    "name": this.data.name,
    "sex": this.sex.getName(),
    "vocation": this.vocation.getName(),
    "level": this.data.level,
    "value": this.getRankValue(category)
  });

}

export { HighscoreView };
