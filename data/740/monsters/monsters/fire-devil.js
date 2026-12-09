import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { Area } from "#world/area.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Fire Devil",
  "article": "a",
  "attack": 22,
  "fistFighting": 30,
  "defense": 15,
  "armor": 13,
  "health": 200,
  "healthMax": 200,
  "speed": 180,
  "outfit": {
    "id": 40
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 110,
  "corpse": 2886,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.BURN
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
        "Hot, eh?",
        "Hell, oh hell!"
      ]
    },
    "spells": [{
      "id": SPELL.FIREBALL,
      "range": 7,
      "min": 15,
      "max": 75,
      "probability": 0.1111,
      "properties": { "size": 3 }
    }, {
      "id": SPELL.FIREBALL,
      "range": 7,
      "min": 15,
      "max": 35,
      "probability": 0.25,
      "properties": { "size": 2, "geometry": Area.cross }
    }]
  },
  "loot": [
    {
      "id": 2260,
      "percentage": 11
    },
    {
      "id": 2568,
      "percentage": 9
    },
    {
      "id": 2387,
      "percentage": 1.5
    },
    {
      "id": 2515,
      "percentage": 0.2
    },
    {
      "id": 2548,
      "percentage": 50
    },
    {
      "id": 2419,
      "percentage": 6
    },
    {
      "id": 2150,
      "percentage": 0.3
    },
    {
      "id": 2050,
      "percentage": 15,
      "min": 1,
      "max": 2
    },
    {
      "id": 2185,
      "percentage": 0.5
    }
  ]
}
;
