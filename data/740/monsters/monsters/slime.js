import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Slime",
  "article": "a",
  "attack": 42,
  "fistFighting": 22,
  "defense": 10,
  "armor": 3,
  "health": 150,
  "healthMax": 150,
  "speed": 120,
  "outfit": {
    "id": LOOKTYPES.MONSTER.SLIME
  },
  "fluidType": CONST.FLUID.SLIME,
  "experience": 160,
  "corpse": 1496,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON
  ],
  "maxSummons": 3,
  "behaviour": {
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Blubb"
      ]
    },
    "spells": [{
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.0909,
      "properties": { "id": 105 }
    }]
  },
  "loot": []
}
