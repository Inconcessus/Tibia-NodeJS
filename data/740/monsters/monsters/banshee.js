import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Banshee",
  "article": "a",
  "attack": 30,
  "fistFighting": 45,
  "defense": 65,
  "armor": 25,
  "meleePoison": 65,
  "health": 1000,
  "healthMax": 1000,
  "speed": 220,
  "outfit": {
    "id": 78
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 900,
  "corpse": 2998,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ],
    [ DAMAGE.FIRE, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.PARALYZED
  ],
  "behaviour": {
    "fleeAtHealth": 500,
    "targetStrategy": {
      "chance": 3,
      "probabilities": [80, 10, 10, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Are you ready to rock?",
        "That's what I call easy listening!",
        "Let the music play!",
        "I will mourn your death!",
        "Dance for me your dance of death!",
        "Feel my gentle kiss of death."
      ],
      "yells": [
        "IIIIEEEeeeeeehhhHHHHH!"
      ]
    },
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 150,
      "max": 200,
      "probability": 0.0333
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.1,
      "properties": {
        "strength": 90,
        "duration": 20000
      }
    }, {
      "id": SPELL.BANSHEE_SING,
      "min": 40,
      "max": 160,
      "probability": 0.3333,
      "targetSelf": true
    }, {
      "id": SPELL.HEALING,
      "min": 37,
      "max": 150,
      "probability": 0.25,
      "targetSelf": true
    }]
  },
  "loot": [
    {
      "id": 2144,
      "percentage": 2
    },
    {
      "id": 2656,
      "percentage": 0.6
    },
    {
      "id": 2047,
      "percentage": 70
    },
    {
      "id": 2124,
      "percentage": 0.1
    },
    {
      "id": 2237,
      "percentage": 19.9
    },
    {
      "id": 2148,
      "percentage": 30,
      "min": 1,
      "max": 80
    },
    {
      "id": 2177,
      "percentage": 0.1
    },
    {
      "id": 2071,
      "percentage": 1
    },
    {
      "id": 2560,
      "percentage": 7
    },
    {
      "id": 2411,
      "percentage": 1.5
    },
    {
      "id": 2655,
      "percentage": 0.1
    },
    {
      "id": 2214,
      "percentage": 0.8
    },
    {
      "id": 2170,
      "percentage": 9
    },
    {
      "id": 2134,
      "percentage": 1.5
    },
    {
      "id": 2657,
      "percentage": 60
    },
    {
      "id": 2175,
      "percentage": 0.5
    },
    {
      "id": 2197,
      "percentage": 0.8
    },
    {
      "id": 2121,
      "percentage": 0.5
    },
    {
      "id": 2143,
      "percentage": 1
    }
  ]
}
;
