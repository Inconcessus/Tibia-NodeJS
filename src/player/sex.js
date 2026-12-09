import { CORPSE } from "#data/items/identifiers.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";

const SEX = {
  MALE: 0,
  FEMALE: 1
}

const Sex = function(sex) {

  /*
   * Class Sex
   * Wrapper for the player sex
   */

  this.sex = sex;

}

Sex.prototype.getSex = function() {

  /*
   * Sex.getSex
   * Returns the value of the sex
   */

  return this.sex;

}

Sex.prototype.isFemale = function() {

  /*
   * Sex.isFemale
   * Returns true when the sex is female
   */

  return this.sex === SEX.FEMALE;

}

Sex.prototype.isMale = function() {

  /*
   * Sex.isMale
   * Returns true when the sex is male
   */

  return this.sex === SEX.MALE;

}

Sex.prototype.toJSON = function() {

  /*
   * Sex.toJSON
   * Serializes the sex class
   */

  return this.sex;

}

Sex.prototype.getOutfitSexes = function() {

  /*
   * Sex.getOutfitSexes
   * Returns the outfit sexes that are granted to a player of this sex
   */

  // A player is granted only the outfits of their own sex
  if(this.getSex() === SEX.FEMALE) {
    return [ SEX.FEMALE ];
  }

  return [ SEX.MALE ];

}

Sex.prototype.getPronoun = function() {

  /*
   * Sex.getPronoun
   * Returns the pronoun of the player
   */
  
  if(this.getSex() === SEX.FEMALE) {
    return "She";
  }

  return "He";
  
} 

Sex.prototype.getCitizenLooktype = function() {

  /*
   * Sex.getCitizenLooktype
   * Returns the citizen looktype worn by free accounts of the sex
   */

  if(this.getSex() === SEX.FEMALE) {
    return LOOKTYPES.FEMALE.CITIZEN;
  }

  return LOOKTYPES.MALE.CITIZEN;

}

Sex.prototype.getCorpseId = function() {

  /*
   * Sex.getCorpseId
   * Returns the identifier of the corpse left behind by a player of this sex
   */

  if(this.getSex() === SEX.FEMALE) {
    return CORPSE.FEMALE;
  }

  return CORPSE.MALE;

}

Sex.prototype.getName = function() {

  /*
   * Sex.fromName
   * The written name of a sex enum
   */

  if(this.getSex() === SEX.FEMALE) {
    return "female";
  }

  return "male";

}

Sex.fromName = function(name) {

  /*
   * Sex.fromName
   * The sex a definition declared by name for reverse mapping
   */

  if(name === "female") {
    return new Sex(SEX.FEMALE);
  }

  return new Sex(SEX.MALE);

}

export { Sex, SEX };
