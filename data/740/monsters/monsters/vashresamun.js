import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";
import { MONSTER } from "#data/monsters/definitions.js";

export default {
  "name": "Vashresamun",
  "article": "a",
  "attack": 45,
  "fistFighting": 60,
  "defense": 75,
  "armor": 40,
  "health": 4000,
  "healthMax": 4000,
  "speed": 340,
  "outfit": {
    "id": LOOKTYPES.MONSTER.PHARAOH
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 2950,
  "corpse": 3016,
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
  "meleePoison": 65,
  "behaviour": {
    "type": BEHAVIOUR.HOSTILE,
    "targetStrategy": {
      "chance": 3,
      "probabilities": [80, 10, 10, 0]
    },
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Heheheheee!",
        "Come my maidens, we have visitors!",
        "Are you enjoying my music?",
        "Dance a dance of death for me!",
        "If music is the food of death, drop dead.",
        "Chakka Chakka!"
      ]
    },
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 350,
      "max": 400,
      "probability": 0.0667
    }, {
      "id": SPELL.BANSHEE_SING,
      "min": 150,
      "max": 400,
      "probability": 0.2,
      "targetSelf": true,
      "properties": { "size": 4 }
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.125,
      "properties": {
        "strength": 90,
        "duration": 50000
      }
    }, {
      "id": SPELL.HEALING,
      "min": 100,
      "max": 350,
      "probability": 0.2,
      "targetSelf": true
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.2,
      "properties": { "id": MONSTER.BANSHEE }
    }]
  },
  "loot": [
    {
      "id": 2139,
      "percentage": 0.1
    },
    {
      "id": 2349,
      "percentage": 100
    },
    {
      "id": 2656,
      "percentage": 1
    },
    {
      "id": 2445,
      "percentage": 0.1
    },
    {
      "id": 2124,
      "percentage": 1.5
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
      "id": 2072,
      "percentage": 10
    },
    {
      "id": 2074,
      "percentage": 0.2
    },
    {
      "id": 2143,
      "percentage": 10
    }
  ]
}
