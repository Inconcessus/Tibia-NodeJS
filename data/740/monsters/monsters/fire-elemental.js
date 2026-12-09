import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { Area } from "#world/area.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Fire Elemental",
  "article": "a",
  "attack": 38,
  "fistFighting": 38,
  "defense": 20,
  "armor": 18,
  "health": 280,
  "healthMax": 280,
  "speed": 190,
  "outfit": {
    "id": 49
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 220,
  "corpse": 1492,
  "canSeeInvisibility": true,
  "isPushable": false,
  "ignoreBlockPathfind": true,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.BURN,
    CONST.CONDITION.PARALYZED
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 10,
      "probabilities": [80, 0, 0, 20]
    },
    "type": BEHAVIOUR.HOSTILE,
    "spells": [{
      "id": SPELL.FIREBALL,
      "range": 7,
      "min": 50,
      "max": 105,
      "probability": 0.25,
      "properties": { "size": 1, "geometry": Area.cross }
    }, {
      "id": SPELL.FIRE_FIELD,
      "range": 7,
      "probability": 0.3333
    }]
  },
  "loot": []
}
;
