import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { ROLES } from "./player.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";
import { Position } from "../core/position.js";
import { Skills } from "./skills.js";
import { Vocation, VOCATION } from "./vocation.js";
import { Sex } from "./sex.js";

const CharacterCreator = function() {

  /*
   * Class CharacterCreator
   * Handler for the creation of new characters
   */

  let level = CONFIG.SERVER.CHARACTER.LEVEL;
  let vocation = new Vocation(VOCATION.CITIZEN);
  let experience = Skills.prototype.getExperience(level);

  // Only the starting current health and mana are stored; the maxima are derived from vocation and level on load
  let { healthMax, manaMax } = vocation.getMaximumProperties(level);

  this.blueprint = new Object({
    "position": null,
    "templePosition": null,
    "role": ROLES.NONE,
    "premium": false,
    "lastVisit": null,
    "playtime": 0,
    "friendlist": [],
    "ignorelist": [],
    "sex": null,
    "sleep": null,
    "storage": [],
    "depot": [],
    "mailbox": [],
    "trade": [],
    "vocation": vocation,
    "availableMounts": [],
    "availableOutfits": [],
    "name": null,
    "level": level,
    "direction": CONST.DIRECTION.SOUTH,
    "stance": CONST.STANCE.BALANCED,
    "health": healthMax,
    "mana": manaMax,
    "spellbook": {
      "learned": []
    },
    "conditions": [],
    "outfit": {
      "id": null,
      "details": {
        "head": 78,
        "body": 69,
        "legs": 58,
        "feet": 76
      }
    },
    "skills": {
      "experience": experience,
      "magic": 0,
      "fist": 0,
      "club": 0,
      "sword": 0,
      "axe": 0,
      "distance": 0,
      "shielding": 0,
      "fishing": 0
    },
    "equipment": {
      "helmet": null,
      "armor": {"id": 2650},
      "left": {"id": 2382},
      "right": null,
      "necklace": null,
      "quiver": null,
      "legs": {"id": 2649},
      "boots": null,
      "ring": null,
      "backpack": {
        "id": 1987,
        "items": [{
          "id": 2674,
          "count": 1
        }, {
          "id": 2050
        }]
      },
      "keyring": [],
      "tradebox": []
    }
  });

}

CharacterCreator.prototype.copyTemplate = function() {

  /*
   * CharacterCreator.copyTemplate
   * Returns a deep, instance-free copy of the blueprint
   */

  return JSON.parse(JSON.stringify(this.blueprint));

}

CharacterCreator.prototype.fromData = function(data) {

  /*
   * CharacterCreator.fromData
   * Overlays a saved character onto the template so fields added since it was saved fall back to their blueprint defaults
   */

  return Object.assign(this.copyTemplate(), data);

}

CharacterCreator.prototype.create = function(name, sex) {

  /*
   * CharacterCreator.create
   * Creates a new character with the given properties
   */

  // Memory copy of the template
  let copiedTemplate = this.copyTemplate();

  // Replace the character name
  copiedTemplate.name = name;
  copiedTemplate.position = CONFIG.SERVER.CHARACTER.TEMPLE;
  copiedTemplate.templePosition = CONFIG.SERVER.CHARACTER.TEMPLE;

  // And sex specific attributes
  copiedTemplate.outfit.id = new Sex(sex).getCitizenLooktype();

  // Return the template as a string to write it to the filesystem
  return copiedTemplate;

}

export { CharacterCreator };
