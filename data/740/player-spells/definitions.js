import { VOCATION } from "#player/vocation.js";
import { RUNES } from "../items/identifiers.js";

import { ScriptSpell } from "#combat/spell-player-script.js";
import { TransformSpell } from "#combat/spell-player-transform.js";
import { ConjureSpell } from "#combat/spell-player-conjure.js";
import { HouseSpell } from "#combat/spell-player-house.js";

import antidote from "./scripts/antidote.js";
import intenseHealing from "./scripts/intense-healing.js";
import haste from "./scripts/haste.js";
import light from "./scripts/light.js";
import levitate from "./scripts/levitate.js";
import magicRope from "./scripts/magic-rope.js";
import invisible from "./scripts/invisible.js";
import manaShield from "./scripts/mana-shield.js";
import creatureIllusion from "./scripts/creature-illusion.js";
import summonCreature, { manaCost as summonManaCost } from "./scripts/summon-creature.js";
import findPerson from "./scripts/find-person.js";
import lightHealing from "./scripts/light-healing.js";
import ultimateHealing from "./scripts/ultimate-healing.js";
import strongHaste from "./scripts/strong-haste.js";
import ultimateLight from "./scripts/ultimate-light.js";
import cancelInvisibility from "./scripts/cancel-invisibility.js";
import food from "./scripts/food.js";
import challenge from "./scripts/challenge.js";
import berserk, { manaCost as berserkManaCost } from "./scripts/berserk.js";
import energyBeam from "./scripts/energy-beam.js";
import greatEnergyBeam from "./scripts/great-energy-beam.js";
import fireWave from "./scripts/fire-wave.js";
import fireStrike from "./scripts/fire-strike.js";
import energyStrike from "./scripts/energy-strike.js";
import deathStrike from "./scripts/death-strike.js";
import ultimateExplosion from "./scripts/ultimate-explosion.js";
import energyWave from "./scripts/energy-wave.js";
import poisonStorm from "./scripts/poison-storm.js";
import healFriend from "./scripts/heal-friend.js";
import massHealing from "./scripts/mass-healing.js";
import greatLight from "./scripts/great-light.js";
import undeadLegion from "./scripts/undead-legion.js";
import wildGrowth from "./scripts/wild-growth.js";
import houseExpel from "./scripts/house-expel.js";
import houseGuest from "./scripts/house-guest.js";
import houseSubowner from "./scripts/house-subowner.js";
import houseDoor from "./scripts/house-door.js";

const { SORCERER, DRUID, PALADIN, KNIGHT, ROYAL_PALADIN, MASTER_SORCERER } = VOCATION;

const PLAYER_SPELL = Object.freeze({
  ANTIDOTE: 1,
  INTENSE_HEALING: 2,
  HASTE: 3,
  LIGHT: 4,
  LEVITATE: 5,
  MAGIC_ROPE: 6,
  INVISIBLE: 7,
  MANA_SHIELD: 8,
  CREATURE_ILLUSION: 9,
  SUMMON_CREATURE: 10,
  FIND_PERSON: 12,
  LIGHT_HEALING: 13,
  ULTIMATE_HEALING: 14,
  STRONG_HASTE: 15,
  ULTIMATE_LIGHT: 16,
  CANCEL_INVISIBILITY: 17,
  FOOD: 19,
  CHALLENGE: 20,
  BERSERK: 21,
  ENERGY_BEAM: 22,
  FIRE_WAVE: 23,
  FIRE_STRIKE: 24,
  ENERGY_STRIKE: 25,
  DEATH_STRIKE: 27,
  LIGHT_MAGIC_MISSILE_RUNE: 28,
  HEAVY_MAGIC_MISSILE_RUNE: 29,
  SUDDEN_DEATH_RUNE: 30,
  FIREBALL_RUNE: 31,
  GREAT_FIREBALL_RUNE: 32,
  EXPLOSION_RUNE: 33,
  ANTIDOTE_RUNE: 34,
  INTENSE_HEALING_RUNE: 35,
  PARALYZE_RUNE: 36,
  CONVINCE_CREATURE_RUNE: 37,
  FIRE_FIELD_RUNE: 38,
  ENERGY_FIELD_RUNE: 39,
  POISON_FIELD_RUNE: 40,
  FIRE_BOMB_RUNE: 41,
  ENERGY_BOMB_RUNE: 42,
  POISON_BOMB_RUNE: 43,
  FIRE_WALL_RUNE: 44,
  ENERGY_WALL_RUNE: 45,
  POISON_WALL_RUNE: 46,
  MAGIC_WALL_RUNE: 47,
  DESTROY_FIELD_RUNE: 48,
  SOULFIRE_RUNE: 49,
  DISINTEGRATE_RUNE: 52,
  ULTIMATE_HEALING_RUNE: 53,
  ANIMATE_DEAD_RUNE: 54,
  CHAMELEON_RUNE: 55,
  ENCHANT_STAFF: 57,
  ULTIMATE_EXPLOSION: 58,
  ENERGY_WAVE: 59,
  HEAL_FRIEND: 61,
  MASS_HEALING: 62,
  GREAT_LIGHT: 63,
  UNDEAD_LEGION: 64,
  CONJURE_ARROW: 65,
  CONJURE_POISONED_ARROW: 66,
  CONJURE_BOLT: 67,
  CONJURE_EXPLOSIVE_ARROW: 68,
  CONJURE_POWER_BOLT: 69,
  WILD_GROWTH: 70,
  GREAT_ENERGY_BEAM: 71,
  POISON_STORM: 72,
  ENVENOM_RUNE: 73,
  HOUSE_EXPEL: 74,
  HOUSE_GUEST: 75,
  HOUSE_SUBOWNER: 76,
  HOUSE_DOOR: 77
});

export default new Map([

  [ PLAYER_SPELL.ANTIDOTE, {
    "constructor": ScriptSpell,
    "script": antidote,
    "name": "Antidote",
    "premium": false,
    "words": "exana pox",
    "magicLevel": 2,
    "mana": 30
  } ],
  [ PLAYER_SPELL.INTENSE_HEALING, {
    "constructor": ScriptSpell,
    "script": intenseHealing,
    "name": "Intense Healing",
    "premium": false,
    "words": "exura gran",
    "magicLevel": 2,
    "mana": 40,
    "vocations": [ SORCERER, DRUID, PALADIN ]
  } ],
  [ PLAYER_SPELL.HASTE, {
    "constructor": ScriptSpell,
    "script": haste,
    "name": "Haste",
    "premium": true,
    "words": "utani hur",
    "magicLevel": 4,
    "mana": 60
  } ],
  [ PLAYER_SPELL.LIGHT, {
    "constructor": ScriptSpell,
    "script": light,
    "name": "Light",
    "premium": false,
    "words": "utevo lux",
    "magicLevel": 0,
    "mana": 20
  } ],
  [ PLAYER_SPELL.LEVITATE, {
    "constructor": ScriptSpell,
    "script": levitate,
    "name": "Levitate",
    "premium": true,
    "words": "exani hur",
    "magicLevel": 3,
    "mana": 50
  } ],
  [ PLAYER_SPELL.MAGIC_ROPE, {
    "constructor": ScriptSpell,
    "script": magicRope,
    "name": "Magic Rope",
    "premium": true,
    "words": "exani tera",
    "magicLevel": 1,
    "mana": 20
  } ],
  [ PLAYER_SPELL.INVISIBLE, {
    "constructor": ScriptSpell,
    "script": invisible,
    "name": "Invisible",
    "premium": false,
    "words": "utana vid",
    "magicLevel": 15,
    "mana": 210,
    "vocations": [ PALADIN, SORCERER, DRUID ]
  } ],
  [ PLAYER_SPELL.MANA_SHIELD, {
    "constructor": ScriptSpell,
    "script": manaShield,
    "name": "Magic Shield",
    "premium": false,
    "words": "utamo vita",
    "magicLevel": 4,
    "mana": 50,
    "vocations": [ PALADIN, SORCERER, DRUID ]
  } ],
  [ PLAYER_SPELL.CREATURE_ILLUSION, {
    "constructor": ScriptSpell,
    "script": creatureIllusion,
    "name": "Creature Illusion",
    "premium": true,
    "words": "utevo res ina",
    "magicLevel": 10,
    "mana": 100,
    "vocations": [ SORCERER, DRUID ]
  } ],
  [ PLAYER_SPELL.SUMMON_CREATURE, {
    "constructor": ScriptSpell,
    "script": summonCreature,
    "name": "Summon Creature",
    "premium": false,
    "words": "utevo res",
    "magicLevel": 16,
    "mana": summonManaCost,
    "vocations": [ SORCERER, DRUID ]
  } ],
  [ PLAYER_SPELL.FIND_PERSON, {
    "constructor": ScriptSpell,
    "script": findPerson,
    "name": "Find Person",
    "premium": false,
    "words": "exiva",
    "magicLevel": 0,
    "mana": 20
  } ],
  [ PLAYER_SPELL.LIGHT_HEALING, {
    "constructor": ScriptSpell,
    "script": lightHealing,
    "name": "Light Healing",
    "premium": false,
    "words": "exura",
    "magicLevel": 1,
    "mana": 25
  } ],
  [ PLAYER_SPELL.ULTIMATE_HEALING, {
    "constructor": ScriptSpell,
    "script": ultimateHealing,
    "name": "Ultimate Healing",
    "premium": false,
    "words": "exura vita",
    "magicLevel": 8,
    "mana": 80,
    "vocations": [ PALADIN, SORCERER, DRUID ]
  } ],
  [ PLAYER_SPELL.STRONG_HASTE, {
    "constructor": ScriptSpell,
    "script": strongHaste,
    "name": "Strong Haste",
    "premium": true,
    "words": "utani gran hur",
    "magicLevel": 8,
    "mana": 100,
    "vocations": [ SORCERER, DRUID ]
  } ],
  [ PLAYER_SPELL.ULTIMATE_LIGHT, {
    "constructor": ScriptSpell,
    "script": ultimateLight,
    "name": "Ultimate Light",
    "premium": true,
    "words": "utevo vis lux",
    "magicLevel": 12,
    "mana": 140,
    "vocations": [ SORCERER, DRUID ]
  } ],
  [ PLAYER_SPELL.CANCEL_INVISIBILITY, {
    "constructor": ScriptSpell,
    "script": cancelInvisibility,
    "name": "Cancel Invisibility",
    "premium": true,
    "words": "exana ina",
    "magicLevel": 12,
    "mana": 200,
    "vocations": [ SORCERER ]
  } ],
  [ PLAYER_SPELL.FOOD, {
    "constructor": ScriptSpell,
    "script": food,
    "name": "Food",
    "premium": false,
    "words": "exevo pan",
    "magicLevel": 0,
    "mana": 30,
    "vocations": [ PALADIN, DRUID ]
  } ],
  [ PLAYER_SPELL.CHALLENGE, {
    "constructor": ScriptSpell,
    "script": challenge,
    "name": "Challenge",
    "premium": true,
    "aggressive": true,
    "words": "exeta res",
    "magicLevel": 4,
    "mana": 90,
    "vocations": [ KNIGHT ]
  } ],
  [ PLAYER_SPELL.BERSERK, {
    "constructor": ScriptSpell,
    "script": berserk,
    "name": "Berserk",
    "premium": true,
    "aggressive": true,
    "words": "exori",
    "magicLevel": 5,
    "mana": berserkManaCost,
    "vocations": [ KNIGHT ]
  } ],

  [ PLAYER_SPELL.ENERGY_BEAM, {
    "constructor": ScriptSpell,
    "script": energyBeam,
    "name": "Energy Beam",
    "premium": false,
    "aggressive": true,
    "words": "exevo vis lux",
    "magicLevel": 10,
    "mana": 100,
    "vocations": [ SORCERER ]
  } ],
  [ PLAYER_SPELL.GREAT_ENERGY_BEAM, {
    "constructor": ScriptSpell,
    "script": greatEnergyBeam,
    "name": "Great Energy Beam",
    "premium": false,
    "aggressive": true,
    "words": "exevo gran vis lux",
    "magicLevel": 14,
    "mana": 200,
    "vocations": [ SORCERER ]
  } ],
  [ PLAYER_SPELL.FIRE_WAVE, {
    "constructor": ScriptSpell,
    "script": fireWave,
    "name": "Fire Wave",
    "premium": false,
    "aggressive": true,
    "words": "exevo flam hur",
    "magicLevel": 7,
    "mana": 80,
    "vocations": [ SORCERER ]
  } ],

  [ PLAYER_SPELL.FIRE_STRIKE, {
    "constructor": ScriptSpell,
    "script": fireStrike,
    "name": "Flame Strike",
    "premium": true,
    "aggressive": true,
    "words": "exori flam",
    "magicLevel": 3,
    "mana": 20,
    "vocations": [ SORCERER, DRUID ]
  } ],
  [ PLAYER_SPELL.ENERGY_STRIKE, {
    "constructor": ScriptSpell,
    "script": energyStrike,
    "name": "Energy Strike",
    "premium": true,
    "aggressive": true,
    "words": "exori vis",
    "magicLevel": 3,
    "mana": 20,
    "vocations": [ SORCERER, DRUID ]
  } ],
  [ PLAYER_SPELL.DEATH_STRIKE, {
    "constructor": ScriptSpell,
    "script": deathStrike,
    "name": "Force Strike",
    "premium": true,
    "aggressive": true,
    "words": "exori mort",
    "magicLevel": 2,
    "mana": 20,
    "vocations": [ SORCERER, DRUID ]
  } ],
  [ PLAYER_SPELL.ULTIMATE_EXPLOSION, {
    "constructor": ScriptSpell,
    "script": ultimateExplosion,
    "name": "Ultimate Explosion",
    "premium": true,
    "aggressive": true,
    "words": "exevo gran mas vis",
    "magicLevel": 40,
    "mana": 800,
    "vocations": [ SORCERER ]
  } ],
  [ PLAYER_SPELL.ENERGY_WAVE, {
    "constructor": ScriptSpell,
    "script": energyWave,
    "name": "Energy Wave",
    "premium": true,
    "aggressive": true,
    "words": "exevo mort hur",
    "magicLevel": 20,
    "mana": 250,
    "vocations": [ SORCERER ]
  } ],
  [ PLAYER_SPELL.POISON_STORM, {
    "constructor": ScriptSpell,
    "script": poisonStorm,
    "name": "Poison Storm",
    "premium": true,
    "aggressive": true,
    "words": "exevo gran mas pox",
    "magicLevel": 28,
    "mana": 600,
    "vocations": [ DRUID ]
  } ],

  [ PLAYER_SPELL.HEAL_FRIEND, {
    "constructor": ScriptSpell,
    "script": healFriend,
    "name": "Heal Friend",
    "premium": true,
    "words": "exura sio",
    "magicLevel": 7,
    "mana": 70,
    "vocations": [ DRUID ]
  } ],
  [ PLAYER_SPELL.MASS_HEALING, {
    "constructor": ScriptSpell,
    "script": massHealing,
    "name": "Mass Healing",
    "premium": true,
    "words": "exura gran mas res",
    "magicLevel": 19,
    "mana": 150,
    "vocations": [ DRUID ]
  } ],
  [ PLAYER_SPELL.GREAT_LIGHT, {
    "constructor": ScriptSpell,
    "script": greatLight,
    "name": "Great Light",
    "premium": false,
    "words": "utevo gran lux",
    "magicLevel": 3,
    "mana": 60
  } ],
  [ PLAYER_SPELL.UNDEAD_LEGION, {
    "constructor": ScriptSpell,
    "script": undeadLegion,
    "name": "Undead Legion",
    "premium": true,
    "words": "exana mas mort",
    "magicLevel": 15,
    "mana": 400,
    "vocations": [ DRUID ]
  } ],
  [ PLAYER_SPELL.WILD_GROWTH, {
    "constructor": ScriptSpell,
    "script": wildGrowth,
    "name": "Wild Growth",
    "premium": true,
    "words": "exevo grav vita",
    "magicLevel": 13,
    "mana": 220,
    "vocations": [ DRUID ]
  } ],

  /*
   * The home spells: usable by any owner or sub-owner of the house they are standing in
   */

  [ PLAYER_SPELL.HOUSE_EXPEL, {
    "constructor": HouseSpell,
    "script": houseExpel,
    "name": "Expel",
    "premium": false,
    "words": "alana sio",
    "magicLevel": 0
  } ],
  [ PLAYER_SPELL.HOUSE_GUEST, {
    "constructor": HouseSpell,
    "script": houseGuest,
    "name": "Invite Guest",
    "premium": false,
    "words": "aleta som",
    "magicLevel": 0
  } ],
  [ PLAYER_SPELL.HOUSE_SUBOWNER, {
    "constructor": HouseSpell,
    "script": houseSubowner,
    "name": "Appoint Sub-owner",
    "premium": false,
    "words": "aleta sio",
    "magicLevel": 0
  } ],
  [ PLAYER_SPELL.HOUSE_DOOR, {
    "constructor": HouseSpell,
    "script": houseDoor,
    "name": "Door Access",
    "premium": false,
    "words": "aleta grav",
    "magicLevel": 0
  } ],

  /*
   * The conjurations: each creates its ammunition out of nothing and needs no reagent
   */

  [ PLAYER_SPELL.CONJURE_ARROW, {
    "constructor": ConjureSpell,
    "name": "Conjure Arrow",
    "premium": false,
    "words": "exevo con",
    "magicLevel": 2,
    "mana": 40,
    "vocations": [ PALADIN ],
    "conjure": 2544,
    "count": 10
  } ],
  [ PLAYER_SPELL.CONJURE_POISONED_ARROW, {
    "constructor": ConjureSpell,
    "name": "Conjure Poisoned Arrow",
    "premium": false,
    "words": "exevo con pox",
    "magicLevel": 5,
    "mana": 70,
    "vocations": [ PALADIN ],
    "conjure": 2545,
    "count": 7
  } ],
  [ PLAYER_SPELL.CONJURE_BOLT, {
    "constructor": ConjureSpell,
    "name": "Conjure Bolt",
    "premium": true,
    "words": "exevo con mort",
    "magicLevel": 6,
    "mana": 70,
    "vocations": [ PALADIN ],
    "conjure": 2543,
    "count": 10
  } ],
  [ PLAYER_SPELL.CONJURE_EXPLOSIVE_ARROW, {
    "constructor": ConjureSpell,
    "name": "Conjure Explosive Arrow",
    "premium": false,
    "words": "exevo con flam",
    "magicLevel": 10,
    "mana": 120,
    "vocations": [ PALADIN ],
    "conjure": 2546,
    "count": 5
  } ],
  [ PLAYER_SPELL.CONJURE_POWER_BOLT, {
    "constructor": ConjureSpell,
    "name": "Conjure Power Bolt",
    "premium": true,
    "words": "exevo con vis",
    "magicLevel": 14,
    "mana": 200,
    "vocations": [ ROYAL_PALADIN ],
    "conjure": 2547,
    "count": 1
  } ],

  /*
   * The rune spells: each transforms its declared reagent item (conventionally a blank rune) into its conjure
   */

  [ PLAYER_SPELL.LIGHT_MAGIC_MISSILE_RUNE, {
    "constructor": TransformSpell,
    "name": "Light Magic Missile Rune",
    "premium": false,
    "words": "adori",
    "magicLevel": 1,
    "mana": 40,
    "vocations": [ SORCERER, DRUID, PALADIN ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.LIGHT_MAGIC_MISSILE
  } ],
  [ PLAYER_SPELL.HEAVY_MAGIC_MISSILE_RUNE, {
    "constructor": TransformSpell,
    "name": "Heavy Magic Missile Rune",
    "premium": false,
    "words": "adori gran",
    "magicLevel": 3,
    "mana": 70,
    "vocations": [ SORCERER, DRUID, PALADIN ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.HEAVY_MAGIC_MISSILE
  } ],
  [ PLAYER_SPELL.SUDDEN_DEATH_RUNE, {
    "constructor": TransformSpell,
    "name": "Sudden Death Rune",
    "premium": false,
    "words": "adori vita vis",
    "magicLevel": 25,
    "mana": 220,
    "vocations": [ SORCERER ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.SUDDEN_DEATH
  } ],
  [ PLAYER_SPELL.FIREBALL_RUNE, {
    "constructor": TransformSpell,
    "name": "Fireball Rune",
    "premium": false,
    "words": "adori flam",
    "magicLevel": 5,
    "mana": 60,
    "vocations": [ SORCERER, DRUID, PALADIN ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.FIREBALL
  } ],
  [ PLAYER_SPELL.GREAT_FIREBALL_RUNE, {
    "constructor": TransformSpell,
    "name": "Great Fireball Rune",
    "premium": false,
    "words": "adori gran flam",
    "magicLevel": 9,
    "mana": 120,
    "vocations": [ SORCERER, DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.GREAT_FIREBALL
  } ],
  [ PLAYER_SPELL.EXPLOSION_RUNE, {
    "constructor": TransformSpell,
    "name": "Explosion Rune",
    "premium": false,
    "words": "adevo mas hur",
    "magicLevel": 12,
    "mana": 180,
    "vocations": [ SORCERER, DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.EXPLOSION
  } ],
  [ PLAYER_SPELL.ANTIDOTE_RUNE, {
    "constructor": TransformSpell,
    "name": "Antidote Rune",
    "premium": false,
    "words": "adana pox",
    "magicLevel": 5,
    "mana": 50,
    "vocations": [ DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.ANTIDOTE
  } ],
  [ PLAYER_SPELL.INTENSE_HEALING_RUNE, {
    "constructor": TransformSpell,
    "name": "Intense Healing Rune",
    "premium": false,
    "words": "adura gran",
    "magicLevel": 4,
    "mana": 60,
    "vocations": [ DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.INTENSE_HEALING
  } ],
  [ PLAYER_SPELL.PARALYZE_RUNE, {
    "constructor": TransformSpell,
    "name": "Paralyze Rune",
    "premium": true,
    "words": "adana ani",
    "magicLevel": 35,
    "mana": 900,
    "vocations": [ DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.PARALYZE
  } ],
  [ PLAYER_SPELL.CONVINCE_CREATURE_RUNE, {
    "constructor": TransformSpell,
    "name": "Convince Creature Rune",
    "premium": false,
    "words": "adeta sio",
    "magicLevel": 10,
    "mana": 100,
    "vocations": [ DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.CONVINCE_CREATURE
  } ],
  [ PLAYER_SPELL.FIRE_FIELD_RUNE, {
    "constructor": TransformSpell,
    "name": "Fire Field Rune",
    "premium": false,
    "words": "adevo grav flam",
    "magicLevel": 3,
    "mana": 60,
    "vocations": [ SORCERER, DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.FIRE_FIELD
  } ],
  [ PLAYER_SPELL.ENERGY_FIELD_RUNE, {
    "constructor": TransformSpell,
    "name": "Energy Field Rune",
    "premium": false,
    "words": "adevo grav vis",
    "magicLevel": 5,
    "mana": 80,
    "vocations": [ SORCERER, DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.ENERGY_FIELD
  } ],
  [ PLAYER_SPELL.POISON_FIELD_RUNE, {
    "constructor": TransformSpell,
    "name": "Poison Field Rune",
    "premium": false,
    "words": "adevo grav pox",
    "magicLevel": 2,
    "mana": 50,
    "vocations": [ SORCERER, DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.POISON_FIELD
  } ],
  [ PLAYER_SPELL.FIRE_BOMB_RUNE, {
    "constructor": TransformSpell,
    "name": "Fire Bomb Rune",
    "premium": false,
    "words": "adevo mas flam",
    "magicLevel": 9,
    "mana": 150,
    "vocations": [ SORCERER, DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.FIRE_BOMB
  } ],
  [ PLAYER_SPELL.ENERGY_BOMB_RUNE, {
    "constructor": TransformSpell,
    "name": "Energy Bomb Rune",
    "premium": true,
    "words": "adevo mas vis",
    "magicLevel": 18,
    "mana": 220,
    "vocations": [ SORCERER ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.ENERGY_BOMB
  } ],
  [ PLAYER_SPELL.POISON_BOMB_RUNE, {
    "constructor": TransformSpell,
    "name": "Poison Bomb Rune",
    "premium": true,
    "words": "adevo mas pox",
    "magicLevel": 8,
    "mana": 130,
    "vocations": [ DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.POISON_BOMB
  } ],
  [ PLAYER_SPELL.FIRE_WALL_RUNE, {
    "constructor": TransformSpell,
    "name": "Fire Wall Rune",
    "premium": false,
    "words": "adevo mas grav flam",
    "magicLevel": 13,
    "mana": 200,
    "vocations": [ SORCERER, DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.FIRE_WALL
  } ],
  [ PLAYER_SPELL.ENERGY_WALL_RUNE, {
    "constructor": TransformSpell,
    "name": "Energy Wall Rune",
    "premium": true,
    "words": "adevo mas grav vis",
    "magicLevel": 18,
    "mana": 250,
    "vocations": [ SORCERER, DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.ENERGY_WALL
  } ],
  [ PLAYER_SPELL.POISON_WALL_RUNE, {
    "constructor": TransformSpell,
    "name": "Poison Wall Rune",
    "premium": false,
    "words": "adevo mas grav pox",
    "magicLevel": 11,
    "mana": 160,
    "vocations": [ SORCERER, DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.POISON_WALL
  } ],
  [ PLAYER_SPELL.MAGIC_WALL_RUNE, {
    "constructor": TransformSpell,
    "name": "Magic Wall Rune",
    "premium": true,
    "words": "adevo grav tera",
    "magicLevel": 14,
    "mana": 250,
    "vocations": [ SORCERER ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.MAGIC_WALL
  } ],
  [ PLAYER_SPELL.DESTROY_FIELD_RUNE, {
    "constructor": TransformSpell,
    "name": "Destroy Field Rune",
    "premium": false,
    "words": "adito grav",
    "magicLevel": 6,
    "mana": 60,
    "vocations": [ SORCERER, DRUID, PALADIN ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.DESTROY_FIELD
  } ],
  [ PLAYER_SPELL.SOULFIRE_RUNE, {
    "constructor": TransformSpell,
    "name": "Soulfire Rune",
    "premium": true,
    "words": "adevo res flam",
    "magicLevel": 13,
    "mana": 150,
    "vocations": [ SORCERER, DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.SOULFIRE
  } ],
  [ PLAYER_SPELL.ENVENOM_RUNE, {
    "constructor": TransformSpell,
    "name": "Envenom Rune",
    "premium": true,
    "words": "adevo res pox",
    "magicLevel": 7,
    "mana": 100,
    "vocations": [ DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.ENVENOM
  } ],
  [ PLAYER_SPELL.DISINTEGRATE_RUNE, {
    "constructor": TransformSpell,
    "name": "Disintegrate Rune",
    "premium": false,
    "words": "adito tera",
    "magicLevel": 8,
    "mana": 100,
    "vocations": [ SORCERER, DRUID, PALADIN ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.DISINTEGRATE
  } ],
  [ PLAYER_SPELL.ULTIMATE_HEALING_RUNE, {
    "constructor": TransformSpell,
    "name": "Ultimate Healing Rune",
    "premium": false,
    "words": "adura vita",
    "magicLevel": 11,
    "mana": 100,
    "vocations": [ DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.ULTIMATE_HEALING
  } ],
  [ PLAYER_SPELL.ANIMATE_DEAD_RUNE, {
    "constructor": TransformSpell,
    "name": "Animate Dead Rune",
    "premium": false,
    "words": "adana mort",
    "magicLevel": 7,
    "mana": 300,
    "vocations": [ SORCERER, DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.ANIMATE_DEAD
  } ],
  [ PLAYER_SPELL.CHAMELEON_RUNE, {
    "constructor": TransformSpell,
    "name": "Chameleon Rune",
    "premium": false,
    "words": "adevo ina",
    "magicLevel": 11,
    "mana": 150,
    "vocations": [ DRUID ],
    "reagent": RUNES.BLANK_RUNE,
    "conjure": RUNES.CHAMELEON
  } ],
  [ PLAYER_SPELL.ENCHANT_STAFF, {
    "constructor": TransformSpell,
    "name": "Enchant Staff",
    "premium": true,
    "words": "exeta vis",
    "magicLevel": 22,
    "mana": 80,
    "vocations": [ MASTER_SORCERER ],
    "reagent": 2401,
    "conjure": 2433
  } ]

]);

export { PLAYER_SPELL };
