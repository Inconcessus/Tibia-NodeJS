import antidote from "./scripts/antidote.js";
import bansheeSing from "./scripts/banshee-sing.js";
import convinceCreature from "./scripts/convince-creature.js";
import destroyField from "./scripts/destroy-field.js";
import drunk from "./scripts/drunk.js";
import energyBeam from "./scripts/energy-beam.js";
import energyField from "./scripts/energy-field.js";
import explosion from "./scripts/explosion.js";
import fireField from "./scripts/fire-field.js";
import fireWave from "./scripts/fire-wave.js";
import fireball from "./scripts/fireball.js";
import haste from "./scripts/haste.js";
import healing from "./scripts/healing.js";
import invisible from "./scripts/invisible.js";
import lifeDrain from "./scripts/life-drain.js";
import magicMissile from "./scripts/magic-missile.js";
import magicWall from "./scripts/magic-wall.js";
import manaDrain from "./scripts/mana-drain.js";
import creatureIllusion from "./scripts/creature-illusion.js";
import paralyze from "./scripts/paralyze.js";
import poisonBeam from "./scripts/poison-beam.js";
import poisonField from "./scripts/poison-field.js";
import suddenDeath from "./scripts/sudden-death.js";
import summonCreature from "./scripts/summon-creature.js";
import projectile from "./scripts/projectile.js";
import soulfire from "./scripts/soulfire.js";
import thunderstorm from "./scripts/thunderstorm.js";
import disintegrate from "./scripts/disintegrate.js";
import chameleon from "./scripts/chameleon.js";
import energyWave from "./scripts/energy-wave.js";
import poisonCondition from "./scripts/poison-condition.js";
import energyCondition from "./scripts/energy-condition.js";
import poisonExplosion from "./scripts/poison-explosion.js";
import light from "./scripts/light.js";
import cancelInvisibility from "./scripts/cancel-invisibility.js";
import berserk from "./scripts/berserk.js";
import strike from "./scripts/strike.js";
import ultimateExplosion from "./scripts/ultimate-explosion.js";
import massHealing from "./scripts/mass-healing.js";
import undeadLegion from "./scripts/undead-legion.js";
import wildGrowth from "./scripts/wild-growth.js";
import poisonStorm from "./scripts/poison-storm.js";
import poisonWave from "./scripts/poison-wave.js";
import paralyzeCloud from "./scripts/paralyze-cloud.js";
import lifeDrainWave from "./scripts/life-drain-wave.js";
import burnWave from "./scripts/burn-wave.js";
import energyStorm from "./scripts/energy-storm.js";
import manaDrainStorm from "./scripts/mana-drain-storm.js";
import drunkCloud from "./scripts/drunk-cloud.js";

const SPELL = Object.freeze({
  ANTIDOTE: 1,
  HEALING: 3,
  HASTE: 5,
  LIGHT: 7,
  INVISIBLE: 11,
  CANCEL_INVISIBILITY: 12,
  CREATURE_ILLUSION: 14,
  CHAMELEON: 15,
  SUMMON_CREATURE: 16,
  SUMMON_STRONG: 17,
  CONVINCE_CREATURE: 20,
  PARALYZE: 21,
  BERSERK: 24,
  STRIKE: 25,
  MAGIC_MISSILE: 29,
  SUDDEN_DEATH: 30,
  LIFE_DRAIN: 31,
  MANA_DRAIN: 32,
  SOULFIRE: 33,
  FIREBALL: 35,
  EXPLOSION: 36,
  ENERGY_BEAM: 37,
  POISON_BEAM: 38,
  FIRE_WAVE: 39,
  THUNDERSTORM: 40,
  BANSHEE_SING: 41,
  FIRE_FIELD: 42,
  ENERGY_FIELD: 43,
  POISON_FIELD: 44,
  MAGIC_WALL: 48,
  DESTROY_FIELD: 49,
  DISINTEGRATE: 50,
  PROJECTILE: 51,
  DRUNK: 59,
  ULTIMATE_EXPLOSION: 60,
  ENERGY_WAVE: 61,
  MASS_HEALING: 64,
  UNDEAD_LEGION: 66,
  WILD_GROWTH: 67,
  POISON_CONDITION: 68,
  ENERGY_CONDITION: 69,
  POISON_EXPLOSION: 73,
  POISON_STORM: 74,
  POISON_WAVE: 76,
  PARALYZE_CLOUD: 77,
  LIFE_DRAIN_WAVE: 78,
  BURN_WAVE: 79,
  ENERGY_STORM: 80,
  DRUNK_CLOUD: 81,
  MANA_DRAIN_STORM: 82
});

export default new Map([
  [ SPELL.ANTIDOTE, {
    "script": antidote,
  } ],
  [ SPELL.HEALING, {
    "script": healing,
  } ],
  [ SPELL.HASTE, {
    "script": haste,
  } ],
  [ SPELL.LIGHT, {
    "script": light,
  } ],
  [ SPELL.INVISIBLE, {
    "script": invisible,
  } ],
  [ SPELL.CANCEL_INVISIBILITY, {
    "script": cancelInvisibility,
  } ],
  [ SPELL.CREATURE_ILLUSION, {
    "script": creatureIllusion,
  } ],
  [ SPELL.CHAMELEON, {
    "script": chameleon,
  } ],
  [ SPELL.SUMMON_CREATURE, {
    "script": summonCreature,
  } ],
  [ SPELL.SUMMON_STRONG, {
    "script": summonCreature,
  } ],
  [ SPELL.CONVINCE_CREATURE, {
    "script": convinceCreature,
  } ],
  [ SPELL.PARALYZE, {
    "script": paralyze,
  } ],
  [ SPELL.BERSERK, {
    "script": berserk,
  } ],
  [ SPELL.STRIKE, {
    "script": strike,
  } ],
  [ SPELL.MAGIC_MISSILE, {
    "script": magicMissile,
  } ],
  [ SPELL.SUDDEN_DEATH, {
    "script": suddenDeath,
  } ],
  [ SPELL.LIFE_DRAIN, {
    "script": lifeDrain,
  } ],
  [ SPELL.MANA_DRAIN, {
    "script": manaDrain,
  } ],
  [ SPELL.MANA_DRAIN_STORM, {
    "script": manaDrainStorm,
  } ],
  [ SPELL.SOULFIRE, {
    "script": soulfire,
  } ],
  [ SPELL.FIREBALL, {
    "script": fireball,
  } ],
  [ SPELL.EXPLOSION, {
    "script": explosion,
  } ],
  [ SPELL.ENERGY_BEAM, {
    "script": energyBeam,
  } ],
  [ SPELL.POISON_BEAM, {
    "script": poisonBeam,
  } ],
  [ SPELL.FIRE_WAVE, {
    "script": fireWave,
  } ],
  [ SPELL.THUNDERSTORM, {
    "script": thunderstorm,
  } ],
  [ SPELL.BANSHEE_SING, {
    "script": bansheeSing,
  } ],
  [ SPELL.ULTIMATE_EXPLOSION, {
    "script": ultimateExplosion,
  } ],
  [ SPELL.FIRE_FIELD, {
    "script": fireField,
  } ],
  [ SPELL.ENERGY_FIELD, {
    "script": energyField,
  } ],
  [ SPELL.POISON_FIELD, {
    "script": poisonField,
  } ],
  [ SPELL.MAGIC_WALL, {
    "script": magicWall,
  } ],
  [ SPELL.DESTROY_FIELD, {
    "script": destroyField,
  } ],
  [ SPELL.DISINTEGRATE, {
    "script": disintegrate,
  } ],
  [ SPELL.PROJECTILE, {
    "script": projectile,
  } ],
  [ SPELL.DRUNK, {
    "script": drunk,
  } ],
  [ SPELL.ENERGY_WAVE, {
    "script": energyWave,
  } ],
  [ SPELL.MASS_HEALING, {
    "script": massHealing,
  } ],
  [ SPELL.UNDEAD_LEGION, {
    "script": undeadLegion,
  } ],
  [ SPELL.WILD_GROWTH, {
    "script": wildGrowth,
  } ],
  [ SPELL.POISON_CONDITION, {
    "script": poisonCondition,
  } ],
  [ SPELL.ENERGY_CONDITION, {
    "script": energyCondition,
  } ],
  [ SPELL.POISON_EXPLOSION, {
    "script": poisonExplosion,
  } ],
  [ SPELL.POISON_STORM, {
    "script": poisonStorm,
  } ],
  [ SPELL.POISON_WAVE, {
    "script": poisonWave,
  } ],
  [ SPELL.PARALYZE_CLOUD, {
    "script": paralyzeCloud,
  } ],
  [ SPELL.LIFE_DRAIN_WAVE, {
    "script": lifeDrainWave,
  } ],
  [ SPELL.BURN_WAVE, {
    "script": burnWave,
  } ],
  [ SPELL.ENERGY_STORM, {
    "script": energyStorm,
  } ],
  [ SPELL.DRUNK_CLOUD, {
    "script": drunkCloud,
  } ]
]);

export { SPELL };
