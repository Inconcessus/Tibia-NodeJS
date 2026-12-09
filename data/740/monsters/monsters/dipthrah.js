import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";
import { MONSTER } from "#data/monsters/definitions.js";

export default {
  "name": "Dipthrah",
  "article": "a",
  "attack": 65,
  "fistFighting": 70,
  "defense": 75,
  "armor": 65,
  "health": 4200,
  "healthMax": 4200,
  "speed": 320,
  "outfit": {
    "id": LOOKTYPES.MONSTER.PHARAOH_PELERYNA
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 2900,
  "corpse": 3034,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "immunities": [
    [ DAMAGE.PHYSICAL, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ],
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.PARALYZED
  ],
  "meleePoison": 65,
  "maxSummons": 4,
  "behaviour": {
    "type": BEHAVIOUR.HOSTILE,
    "targetStrategy": {
      "chance": 7,
      "probabilities": [70, 10, 20, 0]
    },
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Come closer to learn the final lesson.",
        "I sense the weakness of your akh.",
        "Mortality and fear are your fate and your doom.",
        "Undeath will shatter my shackles.",
        "You can't escape death forever.",
        "You don't need this magic anymore.",
        "Feel the powers of my mind."
      ]
    },
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 200,
      "max": 600,
      "probability": 0.2
    }, {
      "id": SPELL.MANA_DRAIN,
      "range": 7,
      "min": 150,
      "max": 350,
      "probability": 0.1429,
      "properties": { "effect": CONST.EFFECT.MAGIC.MAGIC_RED }
    }, {
      "id": SPELL.DRUNK_CLOUD,
      "probability": 0.1111,
      "targetSelf": true,
      "properties": { "size": 3, "effect": CONST.EFFECT.MAGIC.LOSEENERGY, "duration": 60000 }
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.1429,
      "properties": {
        "strength": 90,
        "duration": 50000
      }
    }, {
      "id": SPELL.HEALING,
      "min": 50,
      "max": 150,
      "probability": 0.25,
      "targetSelf": true
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1429,
      "properties": { "id": MONSTER.PRIESTESS }
    }]
  },
  "loot": [
    {
      "id": 2193,
      "percentage": 0.5
    },
    {
      "id": 2158,
      "percentage": 1
    },
    {
      "id": 2167,
      "percentage": 5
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
      "id": 2178,
      "percentage": 1
    },
    {
      "id": 2354,
      "percentage": 100
    },
    {
      "id": 2446,
      "percentage": 0.1
    },
    {
      "id": 2436,
      "percentage": 0.5
    },
    {
      "id": 2146,
      "percentage": 10,
      "min": 1,
      "max": 3
    }
  ]
}
