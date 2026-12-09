import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Vampire",
  "article": "a",
  "attack": 42,
  "fistFighting": 65,
  "defense": 38,
  "armor": 27,
  "health": 450,
  "healthMax": 450,
  "speed": 220,
  "outfit": {
    "id": 68
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 290,
  "corpse": 2956,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.PARALYZED
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 30, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Let me kiss your neck.",
        "I smell warm blood.",
        "I call you, my bats! Come!"
      ],
      "yells": [
        "BLOOD!"
      ]
    },
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 25,
      "max": 80,
      "probability": 0.2
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.1111,
      "properties": {
        "strength": 70,
        "duration": 30000
      }
    }]
  },
  "loot": [
    {
      "id": 2144,
      "percentage": 1.5
    },
    {
      "id": 2032,
      "percentage": 11
    },
    {
      "id": 2172,
      "percentage": 0.2
    },
    {
      "id": 2127,
      "percentage": 0.2
    },
    {
      "id": 2148,
      "percentage": 15,
      "min": 1,
      "max": 20
    },
    {
      "id": 2747,
      "percentage": 18
    },
    {
      "id": 2396,
      "percentage": 0.3
    },
    {
      "id": 2412,
      "percentage": 15
    },
    {
      "id": 2649,
      "percentage": 8
    },
    {
      "id": 2229,
      "percentage": 10
    },
    {
      "id": 2383,
      "percentage": 1
    },
    {
      "id": 2479,
      "percentage": 0.4
    },
    {
      "id": 2534,
      "percentage": 0.1
    }
  ]
}
;
