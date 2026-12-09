import CONST from "#const/constants.json" with { "type": "json" };

const VOCATION = {
  CITIZEN: 0,
  KNIGHT: 1,
  PALADIN: 2,
  SORCERER: 3,
  DRUID: 4,
  ELITE_KNIGHT: 5,
  ROYAL_PALADIN: 6,
  MASTER_SORCERER: 7,
  ELDER_DRUID: 8
};

const Vocation = function(vocation) {

  /*
   * Class Vocation
   * Wrapper for the players' vocation
   */

  this.vocation = vocation;

  // Transient when premium is expired
  this.demoted = false;

}

Vocation.prototype.getVocation = function() {

  /*
   * Vocation.getVocation
   * Returns the worn vocation: the base vocation while demoted, otherwise the real one
   */

  // When demoted return the base
  if(this.demoted) {
    return this.getBaseVocation();
  }

  return this.vocation;

}

Vocation.prototype.getBaseVocation = function() {

  /*
   * Vocation.getBaseVocation
   * Returns the base vocation: a promoted vocation maps to its unpromoted counterpart
   */

  switch(this.vocation) {
    case VOCATION.ELITE_KNIGHT: return VOCATION.KNIGHT;
    case VOCATION.ROYAL_PALADIN: return VOCATION.PALADIN;
    case VOCATION.MASTER_SORCERER: return VOCATION.SORCERER;
    case VOCATION.ELDER_DRUID: return VOCATION.DRUID;
    default: return this.vocation;
  }

}

Vocation.prototype.isBaseVocation = function(vocation) {

  /*
   * Vocation.isBaseVocation
   * Returns true when the base vocation matches, whether promoted or not
   */

  return this.getBaseVocation() === vocation;

}

Vocation.prototype.getPromotedVocation = function() {

  /*
   * Vocation.getPromotedVocation
   * Returns the promoted counterpart of the base vocation, or null for citizens
   */

  switch(this.vocation) {
    case VOCATION.KNIGHT: return VOCATION.ELITE_KNIGHT;
    case VOCATION.PALADIN: return VOCATION.ROYAL_PALADIN;
    case VOCATION.SORCERER: return VOCATION.MASTER_SORCERER;
    case VOCATION.DRUID: return VOCATION.ELDER_DRUID;
    default: return null;
  }

}

Vocation.prototype.isPromoted = function() {

  /*
   * Vocation.isPromoted
   * Returns whether this is one of the four promoted vocations
   */

  return this.vocation === VOCATION.ELITE_KNIGHT ||
         this.vocation === VOCATION.ROYAL_PALADIN ||
         this.vocation === VOCATION.MASTER_SORCERER ||
         this.vocation === VOCATION.ELDER_DRUID;

}

Vocation.prototype.demote = function() {

  /*
   * Vocation.demote
   * Temporarily wears the base vocation while premium is lost; the real vocation is kept
   */

  this.demoted = true;

}

Vocation.prototype.getName = function() {

  /*
   * Vocation.getName
   * Returns the name of the vocation of the player
   */
  
  switch(this.getVocation()) {
    case VOCATION.CITIZEN: return "citizen";
    case VOCATION.KNIGHT: return "knight";
    case VOCATION.PALADIN: return "paladin";
    case VOCATION.SORCERER: return "sorcerer";
    case VOCATION.DRUID: return "druid";
    case VOCATION.ELITE_KNIGHT: return "elite knight";
    case VOCATION.ROYAL_PALADIN: return "royal paladin";
    case VOCATION.MASTER_SORCERER: return "master sorcerer";
    case VOCATION.ELDER_DRUID: return "elder druid";
    default: "citizen";
  }
  
} 

Vocation.prototype.getVocationScaling = function(vocation) {

  /*
   * Vocation.getVocationScaling
   * Returns the health, mana, and capacity gain per level for the given vocation
   */

  switch(vocation) {
    case VOCATION.KNIGHT:
    case VOCATION.ELITE_KNIGHT:
      return { "health": 15, "mana": 5, "capacity": 2500 }
    case VOCATION.PALADIN:
    case VOCATION.ROYAL_PALADIN:
      return { "health": 10, "mana": 15, "capacity": 2000 }
    case VOCATION.SORCERER:
    case VOCATION.MASTER_SORCERER:
    case VOCATION.DRUID:
    case VOCATION.ELDER_DRUID:
      return { "health": 5, "mana": 30, "capacity": 1000 }
    case VOCATION.CITIZEN:
    default:
      return { "health": 5, "mana": 5, "capacity": 1000 }
  }

}

Vocation.prototype.getRegeneration = function() {

  /*
   * Vocation.getRegeneration
   * Returns the seconds it takes to regenerate a single point of health and of mana
   */

  switch(this.getVocation()) {
    case VOCATION.KNIGHT:
      return { "health": 6, "mana": 12 }
    case VOCATION.ELITE_KNIGHT:
      return { "health": 4, "mana": 12 }
    case VOCATION.PALADIN:
      return { "health": 8, "mana": 8 }
    case VOCATION.ROYAL_PALADIN:
      return { "health": 6, "mana": 6 }
    case VOCATION.SORCERER:
    case VOCATION.DRUID:
      return { "health": 12, "mana": 6 }
    case VOCATION.MASTER_SORCERER:
    case VOCATION.ELDER_DRUID:
      return { "health": 12, "mana": 4 }
    case VOCATION.CITIZEN:
    default:
      return { "health": 12, "mana": 12 }
  }

}

Vocation.prototype.getSoulfireDivisor = function() {

  /*
   * Vocation.getSoulfireDivisor
   * Returns the divisor of level plus magic level that gives the soulfire burn ticks
   */

  switch(this.getBaseVocation()) {
    case VOCATION.SORCERER: return 3;
    case VOCATION.DRUID: return 3;
    case VOCATION.PALADIN: return 15;
    case VOCATION.KNIGHT: return 20;
    case VOCATION.CITIZEN: return 20;
  }

}

Vocation.prototype.getSkillConstant = function(type) {

  /*
   * Vocation.getSkillConstant
   * Returns the vocation skill constant for each skill (https://tibia.fandom.com/wiki/Formulae#Skills)
   */

  let vocation = this.getVocation();

  if(vocation === VOCATION.CITIZEN) {
    switch(type) {
      case CONST.SKILLS.MAGIC:
        return 3.0;
      case CONST.SKILLS.CLUB:
      case CONST.SKILLS.SWORD:
      case CONST.SKILLS.AXE:
      case CONST.SKILLS.DISTANCE:
        return 2.0;
      case CONST.SKILLS.FIST:
      case CONST.SKILLS.SHIELDING:
        return 1.5;
      case CONST.SKILLS.FISHING:
        return 1.1;
    }
  } else if(vocation === VOCATION.KNIGHT || vocation === VOCATION.ELITE_KNIGHT) {
    switch(type) {
      case CONST.SKILLS.MAGIC:
        return 3.0;
      case CONST.SKILLS.CLUB:
      case CONST.SKILLS.SWORD:
      case CONST.SKILLS.AXE:
      case CONST.SKILLS.FIST:
      case CONST.SKILLS.SHIELDING:
      case CONST.SKILLS.FISHING:
        return 1.1;
      case CONST.SKILLS.DISTANCE:
        return 1.4;
    }
  } else if(vocation === VOCATION.PALADIN || vocation === VOCATION.ROYAL_PALADIN) {
    switch(type) {
      case CONST.SKILLS.MAGIC:
        return 1.4;
      case CONST.SKILLS.CLUB:
      case CONST.SKILLS.SWORD:
      case CONST.SKILLS.AXE:
      case CONST.SKILLS.FIST:
        return 1.2;
      case CONST.SKILLS.DISTANCE:
      case CONST.SKILLS.SHIELDING:
      case CONST.SKILLS.FISHING:
        return 1.1;
    }
  } else if(vocation === VOCATION.SORCERER || vocation === VOCATION.MASTER_SORCERER) {
    switch(type) {
      case CONST.SKILLS.MAGIC:
        return 1.1;
      case CONST.SKILLS.CLUB:
      case CONST.SKILLS.SWORD:
      case CONST.SKILLS.AXE:
      case CONST.SKILLS.DISTANCE:
        return 2.0;
      case CONST.SKILLS.FIST:
      case CONST.SKILLS.SHIELDING:
        return 1.5;
      case CONST.SKILLS.FISHING:
        return 1.1;
    }
  } else if(vocation === VOCATION.DRUID || vocation === VOCATION.ELDER_DRUID) {
    switch(type) {
      case CONST.SKILLS.MAGIC:
        return 1.1;
      case CONST.SKILLS.CLUB:
      case CONST.SKILLS.SWORD:
      case CONST.SKILLS.AXE:
      case CONST.SKILLS.DISTANCE:
        return 1.8;
      case CONST.SKILLS.FIST:
      case CONST.SKILLS.SHIELDING:
        return 1.5;
      case CONST.SKILLS.FISHING:
        return 1.1;
    }
  }

  return 1.0;

}


Vocation.prototype.getMaximumProperties = function(level) {

  /*
   * Vocation.getMaximumProperties
   * Returns the maximum speed, mana, health, and capacity based on level and vocation
   * The first eight levels always scale as a citizen; only levels beyond that use the vocation
   */

  // Defaults at level 1
  let healthBase = 150;
  let manaBase = 0;
  let capacityBase = 40000;
  let speedBase = 220;

  // The first eight levels grow as a citizen, the rest with the actual vocation
  let citizenLevels = Math.min(level, 8) - 1;
  let vocationLevels = Math.max(0, level - 8);

  let citizen = this.getVocationScaling(VOCATION.CITIZEN);
  let vocation = this.getVocationScaling(this.getVocation());

  // Calculate maximum properties
  let speed = speedBase + (2 * (level - 1));
  let healthMax = healthBase + (citizen.health * citizenLevels) + (vocation.health * vocationLevels);
  let manaMax = manaBase + (citizen.mana * citizenLevels) + (vocation.mana * vocationLevels);
  let capacityMax = capacityBase + (citizen.capacity * citizenLevels) + (vocation.capacity * vocationLevels);

  return { speed, healthMax, manaMax, capacityMax }

}

Vocation.prototype.toJSON = function() {

  /*
   * Vocation.toJSON
   * Serializes the real vocation, including an earned promotion
   */

  return this.vocation;

}

export { Vocation, VOCATION };
