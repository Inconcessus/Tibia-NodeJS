import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";
import { MONSTER } from "#data/monsters/definitions.js";

export default {
  "name": "Ashmunrah",
  "article": "a",
  "attack": 74,
  "fistFighting": 150,
  "defense": 74,
  "armor": 74,
  "health": 5000,
  "healthMax": 5000,
  "speed": 320,
  "outfit": {
    "id": LOOKTYPES.MONSTER.PHARAOH_PELERYNA
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 3100,
  "corpse": 3034,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "immunities": [
    [ DAMAGE.LIFE_DRAIN, 0.0 ],
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.PARALYZED
  ],
  "meleePoison": 165,
  "maxSummons": 6,
  "behaviour": {
    "type": BEHAVIOUR.HOSTILE,
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 0, 30, 0]
    },
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "I might be trapped but not without power.",
        "Ahhhh all those long years.",
        "Ages come, ages go. Asmumrah remains.",
        "My traitorous son has sent thee.",
        "No mortal or undead will steal my secrets.",
        "You will be history soon.",
        "Come to me, my allys and underlings."
      ]
    },
    "spells": [{
      "id": SPELL.SUDDEN_DEATH,
      "range": 7,
      "min": 250,
      "max": 500,
      "probability": 0.1667,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.ENERGY }
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 150,
      "max": 550,
      "probability": 0.0667
    }, {
      "id": SPELL.LIFE_DRAIN_WAVE,
      "range": 8,
      "min": 200,
      "max": 350,
      "probability": 0.125,
      "properties": { "effect": CONST.EFFECT.MAGIC.YELLOW_RINGS }
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 100,
      "max": 400,
      "probability": 0.1111,
      "properties": { "damageType": DAMAGE.POISON, "projectile": CONST.EFFECT.PROJECTILE.POISON, "effect": CONST.EFFECT.MAGIC.POISONAREA }
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.25,
      "properties": {
        "strength": 100,
        "duration": 50000
      }
    }, {
      "id": SPELL.HEALING,
      "min": 100,
      "max": 300,
      "probability": 0.2,
      "targetSelf": true
    }, {
      "id": SPELL.INVISIBLE,
      "probability": 0.0667,
      "targetSelf": true,
      "properties": { "duration": 2000 }
    }, {
      "id": SPELL.CREATURE_ILLUSION,
      "probability": 0.0286,
      "targetSelf": true,
      "properties": { "id": LOOKTYPES.MONSTER.ANCIENT_SCARAB }
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1429,
      "properties": { "id": MONSTER.ANCIENT_SCARAB }
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1111,
      "properties": { "id": MONSTER.GREEN_DJINN }
    }]
  },
  "loot": [
    {
      "id": 2487,
      "percentage": 0.5
    },
    {
      "id": 2148,
      "percentage": 40,
      "min": 1,
      "max": 90
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 80
    },
    {
      "id": 2148,
      "percentage": 50,
      "min": 1,
      "max": 85
    },
    {
      "id": 2148,
      "percentage": 35,
      "min": 1,
      "max": 95
    },
    {
      "id": 2444,
      "percentage": 0.1
    },
    {
      "id": 2140,
      "percentage": 0.1
    },
    {
      "id": 2164,
      "percentage": 5
    },
    {
      "id": 2134,
      "percentage": 4
    }
  ]
}
