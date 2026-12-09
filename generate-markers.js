import { writeFileSync } from "node:fs";

import npcs from "#data/npc/catalog.js";
import items from "#data/items/definitions.json" with { "type": "json" };
import actions from "#data/prototype-actions/definitions.js";
import food from "#data/prototype-actions/scripts/food.js";

/*
 * generate-markers.js
 * Derives the minimap NPC markers from the authoritative server catalog and
 * writes them to the client data directory. Run with: npm run markers
 */

// A trader counts as a weapon or armor dealer when almost everything it trades is
// martial equipment; the general-store chain trades a mix of tools and armor.
const DEALER_THRESHOLD = 0.8;

// Any other trader is marked by the kind of goods making up at least half its stock
const SPECIALIST_THRESHOLD = 0.5;

// Precious stones and pearls, which the item data does not mark as such
const GEMS = new Set([2143, 2144, 2145, 2146, 2147, 2149, 2150]);

// The vial, blank rune, and spellbook that magic shops trade besides runes
const MAGIC_GOODS = new Set([2006, 2260, 2175]);

// Pillows and potted flowers sold by furniture stores next to their wall hangings
const FURNISHINGS = new Set([
  1678, 1679, 1680, 1681, 1682, 1683, 1684, 1685, 1686, 1687, 1688, 1689, 1690, 1691, 1692, 1693,
  2100, 2102, 2103, 2104
]);

// NPCs whose marker is decided by hand instead of by their services; null hides the marker
const EXCEPTIONS = new Map([
  ["Eremo", "magic"],
  ["A Prisoner", null]
]);

const OUTPUT = "./client/data/740/markers.json";

function getFoodIdentifiers() {

  /*
   * getFoodIdentifiers
   * Returns the identifiers of every item eaten through the food action
   */

  let identifiers = new Set();

  for(let action of actions) {

    if(action.callback !== food) {
      continue;
    }

    if(action.id !== undefined) {
      identifiers.add(action.id);
      continue;
    }

    for(let id = action.from; id <= action.to; id++) {
      identifiers.add(id);
    }

  }

  return identifiers;

}

const FOOD = getFoodIdentifiers();

function getGoodsType(entry) {

  /*
   * getGoodsType
   * Returns the marker type a single traded good belongs to, or null for ordinary goods
   */

  let item = items[entry.id];

  if(item === undefined) {
    return null;
  }

  let properties = item.properties;

  if(["weapon", "distance", "wand", "ammunition"].includes(properties.type)) {
    return "blacksmith";
  }

  if(properties.type === "shield" || properties.armor !== undefined) {
    return "armor";
  }

  if(properties.slotType === "ring" || properties.slotType === "necklace" || GEMS.has(entry.id)) {
    return "jewel";
  }

  if(properties.type === "rune" || MAGIC_GOODS.has(entry.id)) {
    return "potion";
  }

  // Drinks are poured into any container but the vial, which already counted as a potion
  if(FOOD.has(entry.id) || (properties.type === "fluidContainer" && entry.subtype > 0)) {
    return "food";
  }

  if(properties.type === "hangable" || FURNISHINGS.has(entry.id)) {
    return "furniture";
  }

  return null;

}

function getTradeType(trade) {

  /*
   * getTradeType
   * Classifies a trader by the goods it deals in: a weapon or armor dealer, a
   * specialist shop, or a general trader
   */

  // Fluids are told apart by their subtype, so a mug of beer and one of water both count
  let goods = new Map();

  for(let entry of (trade.buy || []).concat(trade.sell || [])) {
    goods.set(entry.id + ":" + entry.subtype, getGoodsType(entry));
  }

  if(goods.size === 0) {
    return "trade";
  }

  let types = Array.from(goods.values());
  let weapons = types.filter(type => type === "blacksmith").length;
  let armor = types.filter(type => type === "armor").length;

  if((weapons + armor) / types.length > DEALER_THRESHOLD) {

    if(weapons >= armor) {
      return "blacksmith";
    }

    return "armor";

  }

  for(let specialty of ["food", "potion", "jewel", "furniture"]) {
    if(types.filter(type => type === specialty).length / types.length >= SPECIALIST_THRESHOLD) {
      return specialty;
    }
  }

  return "trade";

}

function isPriest(proto) {

  /*
   * isPriest
   * Returns whether an NPC weds players or grants one of the blessings, each of
   * which has a state named after it
   */

  for(let key in proto) {
    if(key === "vowState" || key.endsWith("BlessingState")) {
      return true;
    }
  }

  return false;

}

function getMarkerType(record) {

  /*
   * getMarkerType
   * Classifies an NPC into a single marker type by priority, or null when it
   * offers none of the marked services
   */

  if(EXCEPTIONS.has(record.definition.name)) {
    return EXCEPTIONS.get(record.definition.name);
  }

  let proto = record.script.prototype;

  // Money changers first: the bank is the most distinctive service
  if("moneyChangeState" in proto || "runConversion" in proto) {
    return "bank";
  }

  if("promotionState" in proto) {
    return "promotion";
  }

  // Priests heal as well, so they are singled out before the plain healers
  if(isPriest(proto)) {
    return "priest";
  }

  if("healPlayer" in proto || "healHealth" in proto) {
    return "healer";
  }

  if("learnSpellState" in proto || "learnSpellOffer" in proto) {
    return "magic";
  }

  // Captains and other NPCs that ferry the player somewhere
  if("travelState" in proto || "travelOffer" in proto) {
    return "travel";
  }

  // Post-office clerks selling letters and parcels; ranked below travel so
  // ferrying captains who also handle mail keep their boat marker
  if("postOfficeStationeryState" in proto) {
    return "postman";
  }

  let trade = record.definition.trade;

  if(trade === undefined) {
    return null;
  }

  return getTradeType(trade);

}

let markers = new Array();

for(let record of npcs.values()) {

  if(!record.enabled) {
    continue;
  }

  let type = getMarkerType(record);

  if(type === null) {
    continue;
  }

  let position = record.position;

  markers.push({
    "x": position.x,
    "y": position.y,
    "z": position.z,
    "type": type
  });

}

writeFileSync(OUTPUT, JSON.stringify(markers, null, 2) + "\n");

console.log(`Wrote ${markers.length} minimap markers to ${OUTPUT}.`);
