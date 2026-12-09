import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Giant Spider",
  "article": "a",
  "attack": 65,
  "fistFighting": 80,
  "defense": 40,
  "armor": 30,
  "meleePoison": 150,
  "health": 1300,
  "healthMax": 1300,
  "speed": 240,
  "outfit": {
    "id": 38
  },
  "fluidType": CONST.FLUID.SLIME,
  "experience": 900,
  "corpse": 2857,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 10,
      "probabilities": [70, 20, 0, 10]
    },
    "type": BEHAVIOUR.HOSTILE,
    "spells": [{
      "id": SPELL.POISON_FIELD,
      "range": 7,
      "probability": 0.1667
    }, {
      "id": SPELL.HASTE,
      "probability": 0.0556,
      "targetSelf": true,
      "properties": {
        "strength": 65,
        "duration": 20000
      }
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1,
      "properties": { "id": 92 }
    }]
  },
  "loot": [
    {
      "id": 2478,
      "percentage": 8
    },
    {
      "id": 2148,
      "percentage": 33.3,
      "min": 1,
      "max": 55
    },
    {
      "id": 2148,
      "percentage": 66.6,
      "min": 1,
      "max": 33
    },
    {
      "id": 2148,
      "percentage": 99.9,
      "min": 1,
      "max": 11
    },
    {
      "id": 2476,
      "percentage": 0.3
    },
    {
      "id": 2477,
      "percentage": 0.3
    },
    {
      "id": 2463,
      "percentage": 10
    },
    {
      "id": 2171,
      "percentage": 0.1
    },
    {
      "id": 2457,
      "percentage": 5
    },
    {
      "id": 2169,
      "percentage": 0.7
    }
  ]
}
;
