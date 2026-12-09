import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Ghoul",
  "article": "a",
  "attack": 26,
  "fistFighting": 37,
  "defense": 17,
  "armor": 8,
  "health": 100,
  "healthMax": 100,
  "speed": 144,
  "outfit": {
    "id": 18
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 85,
  "corpse": 2853,
  "ignoreBlockPathfind": true,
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
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 5,
      "max": 20,
      "probability": 0.1111
    }, {
      "id": SPELL.HEALING,
      "min": 3,
      "max": 12,
      "probability": 0.125,
      "targetSelf": true
    }]
  },
  "loot": [
    {
      "id": 2460,
      "percentage": 20
    },
    {
      "id": 2148,
      "percentage": 75,
      "min": 1,
      "max": 30
    },
    {
      "id": 2403,
      "percentage": 15
    },
    {
      "id": 2168,
      "percentage": 0.2
    },
    {
      "id": 2483,
      "percentage": 4
    },
    {
      "id": 2229,
      "percentage": 3
    },
    {
      "id": 2050,
      "percentage": 60
    },
    {
      "id": 2473,
      "percentage": 5
    }
  ]
}
;
