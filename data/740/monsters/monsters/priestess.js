import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Priestess",
  "article": "a",
  "attack": 20,
  "fistFighting": 25,
  "defense": 50,
  "armor": 30,
  "meleePoison": 250,
  "health": 390,
  "healthMax": 390,
  "speed": 170,
  "outfit": {
    "id": 58
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 420,
  "corpse": 3065,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.ENERGY, 0.0 ],
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.ENERGY
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 50,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.RANGED,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Your energy is mine.",
        "Now, your life has come to an end, hahahha!",
        "Throw the soul on the altar!"
      ]
    },
    "spells": [{
      "id": SPELL.SUDDEN_DEATH,
      "range": 7,
      "min": 20,
      "max": 75,
      "probability": 0.25
    }, {
      "id": SPELL.MANA_DRAIN,
      "range": 7,
      "min": 30,
      "max": 90,
      "probability": 0.25
    }, {
      "id": SPELL.HEALING,
      "min": 11,
      "max": 45,
      "probability": 0.1429,
      "targetSelf": true
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.0769,
      "properties": { "id": 56 }
    }]
  },
  "loot": [
    {
      "id": 2529,
      "percentage": 0.2
    },
    {
      "id": 1977,
      "percentage": 7
    },
    {
      "id": 2032,
      "percentage": 20
    },
    {
      "id": 2423,
      "percentage": 1.5
    },
    {
      "id": 2192,
      "percentage": 1.2
    },
    {
      "id": 2125,
      "percentage": 0.6
    },
    {
      "id": 2379,
      "percentage": 23
    },
    {
      "id": 2760,
      "percentage": 12
    },
    {
      "id": 2803,
      "percentage": 6
    },
    {
      "id": 2674,
      "percentage": 7.5,
      "min": 1,
      "max": 2
    },
    {
      "id": 2802,
      "percentage": 14
    },
    {
      "id": 2151,
      "percentage": 0.7
    },
    {
      "id": 2183,
      "percentage": 1
    },
    {
      "id": 2791,
      "percentage": 3.5
    },
    {
      "id": 2070,
      "percentage": 1.4
    }
  ]
}
;
