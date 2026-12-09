import { LOOKTYPES } from "#data/outfits/looktypes.js";

const { MONSTER, MALE, FEMALE } = LOOKTYPES;

const SUMMONABLE = new Map([
  [ "war wolf", {
    "outfit": MONSTER.WAR_WOLF,
    "summonCost": 420,
    "illusion": true,
    "convince": true,
    "summonable": false
  } ],
  [ "orc rider", {
    "outfit": MONSTER.ORC_RIDER,
    "summonCost": 490,
    "convince": true,
    "summonable": false
  } ],
  [ "orc", {
    "outfit": MONSTER.ORC,
    "summonCost": 300,
    "illusion": true,
    "convince": true
  } ],
  [ "orc shaman", {
    "outfit": MONSTER.ORC_SHAMAN,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ],
  [ "orc warrior", {
    "outfit": MONSTER.ORC_WARRIOR,
    "summonCost": 360,
    "illusion": true,
    "convince": true
  } ],
  [ "orc berserker", {
    "outfit": MONSTER.ORC_BERSERKER,
    "summonCost": 590,
    "illusion": true,
    "convince": true
  } ],
  [ "black sheep", {
    "outfit": MONSTER.BLACK_SHEEP,
    "summonCost": 250,
    "illusion": true,
    "convince": true
  } ],
  [ "sheep", {
    "outfit": MONSTER.SHEEP,
    "summonCost": 250,
    "illusion": true,
    "convince": true
  } ],
  [ "troll", {
    "outfit": MONSTER.TROLL,
    "summonCost": 290,
    "illusion": true,
    "convince": true
  } ],
  [ "bear", {
    "outfit": MONSTER.BEAR,
    "summonCost": 300,
    "illusion": true,
    "convince": true
  } ],
  [ "ghoul", {
    "outfit": MONSTER.GHOUL,
    "summonCost": 450,
    "illusion": true,
    "convince": true
  } ],
  [ "rat", {
    "outfit": MONSTER.RAT,
    "summonCost": 200,
    "illusion": true,
    "convince": true
  } ],
  [ "minotaur mage", {
    "outfit": MONSTER.MINOTAUR_MAGE,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ],
  [ "minotaur archer", {
    "outfit": MONSTER.MINOTAUR_ARCHER,
    "summonCost": 390,
    "illusion": true,
    "convince": true
  } ],
  [ "minotaur", {
    "outfit": MONSTER.MINOTAUR,
    "summonCost": 330,
    "illusion": true,
    "convince": true
  } ],
  [ "rotworm", {
    "outfit": MONSTER.ROTWORM,
    "summonCost": 305,
    "convince": true,
    "summonable": false
  } ],
  [ "wolf", {
    "outfit": MONSTER.WOLF,
    "summonCost": 255,
    "illusion": true,
    "convince": true
  } ],
  [ "snake", {
    "outfit": MONSTER.SNAKE,
    "summonCost": 205,
    "illusion": true,
    "convince": true
  } ],
  [ "minotaur guard", {
    "outfit": MONSTER.MINOTAUR_GUARD,
    "summonCost": 550,
    "illusion": true,
    "convince": true
  } ],
  [ "spider", {
    "outfit": MONSTER.SPIDER,
    "summonCost": 210,
    "illusion": true,
    "convince": true
  } ],
  [ "deer", {
    "outfit": MONSTER.DEER,
    "summonCost": 260,
    "illusion": true,
    "convince": true
  } ],
  [ "dog", {
    "outfit": MONSTER.DOG,
    "summonCost": 220,
    "illusion": true,
    "convince": true
  } ],
  [ "skeleton", {
    "outfit": MONSTER.SKELETON,
    "summonCost": 300,
    "illusion": true,
    "convince": true
  } ],
  [ "poison spider", {
    "outfit": MONSTER.POISON_SPIDER,
    "summonCost": 270,
    "illusion": true,
    "convince": true
  } ],
  [ "demon skeleton", {
    "outfit": MONSTER.DEMON_SKELETON,
    "summonCost": 620,
    "illusion": true,
    "convince": true
  } ],
  [ "fire devil", {
    "outfit": MONSTER.FIRE_DEVIL,
    "summonCost": 530,
    "illusion": true,
    "convince": true
  } ],
  [ "lion", {
    "outfit": MONSTER.LION,
    "summonCost": 320,
    "illusion": true,
    "convince": true
  } ],
  [ "polar bear", {
    "outfit": MONSTER.POLAR_BEAR,
    "summonCost": 315,
    "illusion": true,
    "convince": true
  } ],
  [ "scorpion", {
    "outfit": MONSTER.SCORPION,
    "summonCost": 310,
    "illusion": true,
    "convince": true
  } ],
  [ "wasp", {
    "outfit": MONSTER.WASP,
    "summonCost": 280,
    "illusion": true,
    "convince": true
  } ],
  [ "bug", {
    "outfit": MONSTER.BUG,
    "summonCost": 250,
    "illusion": true,
    "convince": true
  } ],
  [ "ghost", {
    "outfit": MONSTER.GHOST,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ],
  [ "fire elemental", {
    "outfit": MONSTER.FIRE_ELEMENTAL,
    "summonCost": 690,
    "illusion": true,
    "convince": true
  } ],
  [ "orc spearman", {
    "outfit": MONSTER.ORC_SPEARMAN,
    "summonCost": 310,
    "illusion": true,
    "convince": true
  } ],
  [ "winter wolf", {
    "outfit": MONSTER.WINTER_WOLF,
    "summonCost": 260,
    "illusion": true,
    "convince": true
  } ],
  [ "frost troll", {
    "outfit": MONSTER.FROST_TROLL,
    "summonCost": 300,
    "illusion": true,
    "convince": true
  } ],
  [ "witch", {
    "outfit": MONSTER.WITCH,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ],
  [ "cave rat", {
    "outfit": MONSTER.CAVE_RAT,
    "summonCost": 250,
    "illusion": true,
    "convince": true
  } ],
  [ "monk", {
    "outfit": MONSTER.MONK,
    "summonCost": 600,
    "illusion": true
  } ],
  [ "priestess", {
    "outfit": MONSTER.PRIESTESS,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ],
  [ "orc leader", {
    "outfit": MONSTER.ORC_LEADER,
    "summonCost": 640,
    "illusion": true,
    "convince": true
  } ],
  [ "pig", {
    "outfit": MONSTER.PIG,
    "summonCost": 255,
    "illusion": true,
    "convince": true
  } ],
  [ "goblin", {
    "outfit": MONSTER.GOBLIN,
    "summonCost": 290,
    "illusion": true,
    "convince": true
  } ],
  [ "elf", {
    "outfit": MONSTER.ELF,
    "summonCost": 320,
    "illusion": true,
    "convince": true
  } ],
  [ "elf scout", {
    "outfit": MONSTER.ELF_SCOUT,
    "summonCost": 360,
    "illusion": true,
    "convince": true
  } ],
  [ "mummy", {
    "outfit": MONSTER.MUMMY,
    "summonCost": 510,
    "illusion": true,
    "summonable": false
  } ],
  [ "dwarf geomancer", {
    "outfit": MONSTER.DWARF_GEOMANCER,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ],
  [ "vampire", {
    "outfit": MONSTER.VAMPIRE,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ],
  [ "dwarf", {
    "outfit": MONSTER.DWARF,
    "summonCost": 320,
    "illusion": true,
    "convince": true
  } ],
  [ "dwarf guard", {
    "outfit": MONSTER.DWARF_GUARD,
    "summonCost": 650,
    "illusion": true,
    "convince": true
  } ],
  [ "dwarf soldier", {
    "outfit": MONSTER.DWARF_SOLDIER,
    "summonCost": 360,
    "illusion": true,
    "convince": true
  } ],
  [ "rabbit", {
    "outfit": MONSTER.RABBIT,
    "summonCost": 220,
    "illusion": true,
    "convince": true
  } ],
  [ "swamp troll", {
    "outfit": MONSTER.SWAMP_TROLL,
    "summonCost": 320,
    "illusion": true,
    "convince": true
  } ],
  [ "cobra", {
    "outfit": MONSTER.COBRA,
    "summonCost": 275,
    "illusion": true,
    "convince": true
  } ],
  [ "larva", {
    "outfit": MONSTER.LARVA,
    "summonCost": 355,
    "illusion": true,
    "convince": true
  } ],
  [ "scarab", {
    "outfit": MONSTER.SCARAB,
    "summonCost": 395,
    "illusion": true,
    "convince": true
  } ],
  [ "hyaena", {
    "outfit": MONSTER.HYAENA,
    "summonCost": 275,
    "illusion": true,
    "convince": true
  } ],
  [ "gargoyle", {
    "outfit": MONSTER.GARGOYLE,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ],
  [ "crypt shambler", {
    "outfit": MONSTER.CRYPT_SHAMBLER,
    "summonCost": 580,
    "illusion": true,
    "convince": true,
    "summonable": false
  } ],
  [ "badger", {
    "outfit": MONSTER.BADGER,
    "summonCost": 200,
    "illusion": true,
    "convince": true
  } ],
  [ "skunk", {
    "outfit": MONSTER.SKUNK,
    "summonCost": 200,
    "illusion": true,
    "convince": true
  } ],
  [ "gazer", {
    "outfit": MONSTER.GAZER,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ],
  [ "cyclops", {
    "outfit": MONSTER.CYCLOPS,
    "summonCost": 490,
    "illusion": true,
    "convince": true
  } ],
  [ "dragon", {
    "outfit": MONSTER.DRAGON,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ],
  [ "dragon lord", {
    "outfit": MONSTER.DRAGON_LORD,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ],
  [ "stone golem", {
    "outfit": MONSTER.STONE_GOLEM,
    "summonCost": 590,
    "illusion": true,
    "convince": true
  } ],
  [ "hunter", {
    "outfit": MALE.HUNTER,
    "summonCost": 530,
    "illusion": true,
    "convince": true,
    "summonable": false
  } ],
  [ "amazon", {
    "outfit": FEMALE.HUNTER,
    "summonCost": 390,
    "illusion": true,
    "convince": true
  } ],
  [ "valkyrie", {
    "outfit": FEMALE.KNIGHT,
    "summonCost": 450,
    "illusion": true,
    "convince": true
  } ],
  [ "wild warrior", {
    "outfit": MALE.KNIGHT,
    "summonCost": 420,
    "illusion": true,
    "convince": true
  } ],
  [ "beholder", {
    "outfit": MONSTER.BONELORD,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ],
  [ "elder beholder", {
    "outfit": MONSTER.ELDER_BONELORD,
    "summonCost": 0,
    "illusion": true,
    "summonable": false
  } ]
]);

export { SUMMONABLE };
