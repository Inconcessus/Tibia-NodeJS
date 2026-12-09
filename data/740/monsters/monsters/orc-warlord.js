import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Orc Warlord",
  "article": "an",
  "attack": 68,
  "fistFighting": 72,
  "defense": 55,
  "armor": 28,
  "health": 950,
  "healthMax": 950,
  "speed": 234,
  "outfit": {
    "id": 2
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 670,
  "corpse": 2967,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.BURN
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 15, 15, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Ranat Ulderek!",
        "Orc buta bana!",
        "Ikem rambo zambo!",
        "Futchi maruk buta!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 10,
      "max": 110,
      "probability": 0.25,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.THROWINGSTAR }
    }, {
      "id": SPELL.INVISIBLE,
      "probability": 0.04,
      "targetSelf": true,
      "properties": { "duration": 2000 }
    }]
  },
  "loot": [
    {
      "id": 2465,
      "percentage": 1
    },
    {
      "id": 2478,
      "percentage": 10
    },
    {
      "id": 2497,
      "percentage": 0.2
    },
    {
      "id": 2490,
      "percentage": 1.5
    },
    {
      "id": 2434,
      "percentage": 0.2
    },
    {
      "id": 2667,
      "percentage": 10,
      "min": 1,
      "max": 2
    },
    {
      "id": 2148,
      "percentage": 19,
      "min": 1,
      "max": 45
    },
    {
      "id": 2666,
      "percentage": 20,
      "min": 1,
      "max": 2
    },
    {
      "id": 2428,
      "percentage": 15
    },
    {
      "id": 2463,
      "percentage": 6
    },
    {
      "id": 2647,
      "percentage": 4
    },
    {
      "id": 2200,
      "percentage": 2
    },
    {
      "id": 2419,
      "percentage": 12
    },
    {
      "id": 2165,
      "percentage": 0.1
    },
    {
      "id": 2399,
      "percentage": 30,
      "min": 1,
      "max": 40
    },
    {
      "id": 2377,
      "percentage": 2
    }
  ]
}
;
