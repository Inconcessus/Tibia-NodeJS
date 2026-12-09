/*
 * The item identifiers the server refers to by name. Every identifier here belongs to the client
 * version this dataset serves: a server on another version replaces this leaf and nothing else.
 * This module carries no imports so that anything may name an item without pulling in the catalog
 */

// The stationery that mail is written on, stamped and delivered in
const MAIL = Object.freeze({
  UNSTAMPED_PARCEL: 2595,
  STAMPED_PARCEL:   2596,
  UNSTAMPED_LETTER: 2597,
  STAMPED_LETTER:   2598,
  LABEL:            2599
});

// The coins an exchange is paid in: their worth is decided by the exchange, not by this leaf
const CURRENCY = Object.freeze({
  GOLD:     2148,
  PLATINUM: 2152,
  CRYSTAL:  2160
});

// The containers a character carries that are not ordinary bags. A depot and a trade box are both
// shown as a locker: they are named apart because only their contents have anything in common
const CONTAINERS = Object.freeze({
  DEPOT:   2589,
  TRADE:   2589,
  KEYRING: 1997,
  MAILBOX: 2593
});

// Both are a "pool" in this version and differ only in what they decay into
const SPLASH = Object.freeze({
  POOL:    2016,
  SPATTER: 2019
});

// The corpse a character leaves behind
const CORPSE = Object.freeze({
  MALE:   3058,
  FEMALE: 3065
});

// Every field that may lie on a tile, whether it was cast or laid on the map. The safe variants
// harm no player, and the permanent ones never decay on their own
const FIELDS = Object.freeze({
  FIRE_PERMANENT:        1487,
  FIRE_PERMANENT_MEDIUM: 1488,
  FIRE_PERMANENT_SMALL:  1489,
  POISON_PERMANENT:      1490,
  ENERGY_PERMANENT:      1491,
  FIRE:                  1492,
  FIRE_MEDIUM:           1493,
  FIRE_SMALL:            1494,
  ENERGY:                1495,
  POISON:                1496,
  SAFE_FIRE:             1500,
  SAFE_FIRE_MEDIUM:      1501,
  SAFE_FIRE_SMALL:       1502,
  SAFE_POISON:           1503,
  SAFE_ENERGY:           1504
});

// The runes that may be conjured and used
const RUNES = Object.freeze({
  BLANK_RUNE:          2260,
  LIGHT_MAGIC_MISSILE: 2287,
  HEAVY_MAGIC_MISSILE: 2311,
  SUDDEN_DEATH:        2268,
  FIREBALL:            2302,
  GREAT_FIREBALL:      2304,
  EXPLOSION:           2313,
  ANTIDOTE:            2266,
  INTENSE_HEALING:     2265,
  PARALYZE:            2278,
  CONVINCE_CREATURE:   2290,
  FIRE_FIELD:          2301,
  ENERGY_FIELD:        2277,
  POISON_FIELD:        2285,
  FIRE_BOMB:           2305,
  ENERGY_BOMB:         2262,
  POISON_BOMB:         2286,
  FIRE_WALL:           2303,
  ENERGY_WALL:         2279,
  POISON_WALL:         2289,
  MAGIC_WALL:          2293,
  DESTROY_FIELD:       2261,
  SOULFIRE:            2308,
  ENVENOM:             2292,
  DISINTEGRATE:        2310,
  ULTIMATE_HEALING:    2273,
  ANIMATE_DEAD:        2316,
  CHAMELEON:           2291
});

export { MAIL, CURRENCY, CONTAINERS, SPLASH, CORPSE, FIELDS, RUNES };
