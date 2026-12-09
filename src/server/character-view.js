import CONST from "#const/constants.json" with { "type": "json" };

import { TOWNS } from "#data/world/waypoints.js";

import { Skills } from "../player/skills.js";
import { Vocation } from "../player/vocation.js";
import { Sex, SEX } from "../player/sex.js";

// Proper display names for the residence towns; the shared TOWNS keys are uppercase
// waypoint identifiers that do not render (e.g. ABDENDRIEL is written Ab'Dendriel)
const RESIDENCE_NAMES = new Map([
  [ "ROOKGAARD", "Rookgaard" ],
  [ "THAIS", "Thais" ],
  [ "CARLIN", "Carlin" ],
  [ "KAZORDOON", "Kazordoon" ],
  [ "ABDENDRIEL", "Ab'Dendriel" ],
  [ "VENORE", "Venore" ],
  [ "EDRON", "Edron" ],
  [ "ANKRAHMUN", "Ankrahmun" ],
  [ "DARASHIA", "Darashia" ],
  [ "SENJA", "Senja" ],
  [ "FIBULA", "Fibula" ],
  [ "NORTHPORT", "Northport" ],
  [ "GREENSHORE", "Greenshore" ],
  [ "CORMAYA", "Cormaya" ],
  [ "STONEHOME", "Stonehome" ]
]);

const CharacterView = function(row, associations = new Object()) {

  /*
   * Class CharacterView
   * The public view of one stored character: the fields a character page may show
   */

  this.id = row.id;
  this.createdAt = row.createdAt;

  // The house, guild, and recent deaths are resolved from their own tables and handed in by the server
  this.house = associations.house;
  this.guild = associations.guild;
  this.deaths = associations.deaths;

  // The stored document holds everything the character is; only a curated subset leaves the API
  this.data = JSON.parse(row.data);

  this.vocation = new Vocation(this.data.vocation);
  this.sex = new Sex(this.data.sex);

  // The stored skill values are raw counters: the level and its progress are read through the
  // authoritative skill logic, which asks this view for the vocation and level it needs
  this.skills = new Skills(this, this.data.skills);

}

CharacterView.prototype.getVocation = function() {

  /*
   * CharacterView.getVocation
   * Returns the vocation the skills are computed against
   */

  return this.vocation;

}

CharacterView.prototype.getLevel = function() {

  /*
   * CharacterView.getLevel
   * Returns the experience level the skills are computed against
   */

  return this.data.level;

}

CharacterView.prototype.getSexName = function() {

  /*
   * CharacterView.getSexName
   * Returns the readable name of the character sex
   */

  if(this.sex.getSex() === SEX.FEMALE) {
    return "female";
  }

  return "male";

}

CharacterView.prototype.getSkill = function(type) {

  /*
   * CharacterView.getSkill
   * Returns the level and the progress through it for a single skill
   */

  return new Object({
    "level": this.skills.getSkillLevel(type),
    "percent": this.skills.getSkillPercentage(type)
  });

}

CharacterView.prototype.getSkills = function() {

  /*
   * CharacterView.getSkills
   * Returns the level and progress of every trained skill
   */

  return new Object({
    "magic": this.getSkill(CONST.SKILLS.MAGIC),
    "fist": this.getSkill(CONST.SKILLS.FIST),
    "club": this.getSkill(CONST.SKILLS.CLUB),
    "sword": this.getSkill(CONST.SKILLS.SWORD),
    "axe": this.getSkill(CONST.SKILLS.AXE),
    "distance": this.getSkill(CONST.SKILLS.DISTANCE),
    "shielding": this.getSkill(CONST.SKILLS.SHIELDING),
    "fishing": this.getSkill(CONST.SKILLS.FISHING)
  });

}

CharacterView.prototype.getVocationDetails = function() {

  /*
   * CharacterView.getVocationDetails
   * Returns the vocation as its identifier and readable name
   */

  return new Object({
    "id": this.vocation.getVocation(),
    "name": this.vocation.getName()
  });

}

CharacterView.prototype.getResidence = function() {

  /*
   * CharacterView.getResidence
   * Resolves the temple position to its town name, or the raw coordinates when no town matches
   */

  let temple = this.data.templePosition;

  if(temple === null || temple === undefined) {
    return "Unknown";
  }

  for(let [ town, position ] of TOWNS) {
    if(position.x === temple.x && position.y === temple.y && position.z === temple.z) {
      return RESIDENCE_NAMES.get(town);
    }
  }

  return `${temple.x}, ${temple.y}, ${temple.z}`;

}

CharacterView.prototype.toJSON = function() {

  /*
   * CharacterView.toJSON
   * Returns the full public view a character page shows for one character
   */

  // The maxima are derived from vocation and level, matching the live server, rather than read from storage
  let { healthMax, manaMax, capacityMax } = this.vocation.getMaximumProperties(this.getLevel());

  return new Object({
    "id": this.id,
    "name": this.data.name,
    "sex": this.getSexName(),
    "level": this.data.level,
    "experience": this.data.skills.experience,
    "experiencePercent": this.skills.getSkillPercentage(CONST.SKILLS.EXPERIENCE),
    "vocation": this.getVocationDetails(),
    "outfit": this.data.outfit,
    "availableOutfits": this.data.availableOutfits,
    "skills": this.getSkills(),
    "health": Math.min(this.data.health, healthMax),
    "healthMax": healthMax,
    "mana": Math.min(this.data.mana, manaMax),
    "manaMax": manaMax,
    "capacityMax": capacityMax,
    "premium": this.data.premium,
    "house": this.house,
    "guild": this.guild,
    "deaths": this.deaths,
    "residence": this.getResidence(),
    "lastVisit": this.data.lastVisit,
    "createdAt": this.createdAt
  });

}

export { CharacterView };
