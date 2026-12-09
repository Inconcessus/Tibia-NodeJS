import CONST from "#const/constants.json" with { "type": "json" };
import { SPLASH } from "#data/items/identifiers.js";
import { Fluid } from "./fluid.js";
import { Tile } from "../world/tile.js";

const FluidContainer = function(id) {

  /*
   * Class FluidContainer
   * Container for items that can contain a fluid
   */

  // Inherit from fluid
  Fluid.call(this, id);

}

FluidContainer.prototype = Object.create(Fluid.prototype);
FluidContainer.prototype.constructor = FluidContainer;

FluidContainer.prototype.handleUseWith = function(player, source, sourceIndex, target, targetIndex) {

  /*
   * FluidContainer.handleUseWith
   * Callback fired when the fluid container is used with something
   */

  // The container is not filled
  if(this.isEmpty()) {
    return this.handleFill(player, this, target, targetIndex);
  }

  // Drinking self
  if(target instanceof Tile) {
    if(target.getCreature() === player) {
      return this.consumeBy(player);
    }
  }

  let useWithItem = target.peekIndex(targetIndex);

  if(useWithItem !== null) {

    if(useWithItem.isFluidSource()) {
      return player.sendCancelMessage(`The ${this.getName()} is already full.`);
    }

    if(useWithItem instanceof FluidContainer) {

      if(useWithItem.isEmpty()) {
        return this.swapLiquid(useWithItem);
      } else {
        return player.sendCancelMessage("This container is already full.");
      }

    }

  }

  // Only tiles pass preventing from dumping inside equipment, containers
  if(!(target instanceof Tile)) {
    return player.sendCancelMessage("You cannot empty the flask here.");
  }

  // The tile is occupied and blocked by solid objects
  if(target.isBlockSolid()) {
    return player.sendCancelMessage("There is no space.");
  }

  // Spill on the floor
  this.createSplash(target);

}

FluidContainer.prototype.consumeBy = function(player) {

  /*
   * FluidContainer.consumeBy
   * Consumes the fluid by the passed player
   */

  if(this.isEmpty()) {
    return; 
  }

  return player.drink(this);

}

FluidContainer.prototype.isLava = function() {

  return this.getFluidType() === CONST.FLUID.LAVA;

}

FluidContainer.prototype.isOil = function() {

  return this.getFluidType() === CONST.FLUID.OIL;

}

FluidContainer.prototype.isWater = function() {

  /*
   * FluidContainer.isWater
   * Returns true if the fluid container holds water
   */

  return this.getFluidType() === CONST.FLUID.WATER ||
         this.getFluidType() === CONST.FLUID.WATER2;

}

FluidContainer.prototype.isSlime = function() {

  /*
   * FluidContainer.isSlime
   * Returns true if the fluid container has slime in it
   */

  return this.getFluidType() === CONST.FLUID.SLIME;

}

FluidContainer.prototype.isAlcohol = function() {

  /*
   * FluidContainer.isAlcohol
   * Returns true if the fluid being consumed is alcoholic
   */

  return this.getFluidType() === CONST.FLUID.BEER ||
         this.getFluidType() === CONST.FLUID.WINE ||
         this.getFluidType() === CONST.FLUID.RUM;

}

FluidContainer.prototype.empty = function() {

  /*
   * FluidContainer.empty
   * Empties the fluid container by replacing it with its unfilled counterpart
   */

  this.replace(gameServer.database.createThing(this.id));

}

FluidContainer.prototype.handleFill = function(player, item, target, targetIndex) {

  /*
   * FluidContainer.handleFill
   * Handles filling of a fluid container after using it with another tile or item
   */

  // Get the item from the top stack position
  let useWithItem = target.peekIndex(targetIndex);

  if(useWithItem === null) {
    return player.sendCancelMessage("You cannot use this item here.");
  }

  // If the player is using it with another container that has liquid
  if(useWithItem instanceof FluidContainer && !useWithItem.isEmpty()) {
    return useWithItem.swapLiquid(this);
  }

  // Fetch the prototype
  let fluidSource = useWithItem.getAttribute("fluidSource");

  // Fill the fluid container
  if(fluidSource === null) {
    return player.sendCancelMessage("You cannot use this item here.");
  }

  // Fill it from the fluid source
  let thing = gameServer.database.createThing(this.id);

  // Set the fluid type from the source
  thing.setFluidType(this.getFluidTypeFromString(fluidSource));

  // Swap it
  this.replace(thing);

  player.sendCancelMessage(`You fill the ${thing.getName()} with ${fluidSource}.`);

}

FluidContainer.prototype.swapLiquid = function(item) {

  /*
   * FluidContainer.swapLiquid
   * Swaps liquid between this and a new item
   */

  // Create a new item of the appropriate type
  item.replace(gameServer.database.createThing(item.id).setFluidType(this.getFluidType()));

  // And clear itself carrying no fluid
  this.replace(gameServer.database.createThing(this.id).setFluidType(CONST.FLUID.NONE));

}

FluidContainer.prototype.createSplash = function(tile) {

  /*
   * FluidContainer.createSplash
   * Creates a splash of the contained fluid on the tile and empties the container
   */

  let splash = gameServer.database.createThing(SPLASH.POOL).setFluidType(this.getFluidType());

  tile.addSplash(splash);

  this.empty()

}

FluidContainer.prototype.getFluidTypeFromString = function(fluidSource) {

  /*
   * FluidContainer.getFluidTypeFromString
   * Maps item definition string to the proper fill type
   */

  switch(fluidSource) {
    case "blood": return CONST.FLUID.BLOOD;
    case "water": return CONST.FLUID.WATER;
    case "slime": return CONST.FLUID.SLIME;
    case "beer": return CONST.FLUID.BEER;
    case "wine": return CONST.FLUID.WINE;
    case "lemonade": return CONST.FLUID.LEMONADE;
    case "lava": return CONST.FLUID.LAVA;
    default: return CONST.FLUID.NONE;
  }

}

FluidContainer.prototype.getDrinkText = function() {

  /*
   * FluidContainer.getDrinkText
   * Returns the text when something is drank from the container
   */

  switch(this.getFluidType()) {
    case CONST.FLUID.WATER: return "Gulp..";
    case CONST.FLUID.SLIME:
    case CONST.FLUID.BLOOD: return "Ugh!";
    case CONST.FLUID.BEER: return "Glug!";
    case CONST.FLUID.LAVA: return "Argh!";
    default: return "Ahhh..";
  }

}

FluidContainer.prototype.getLookText = function(adjacent, los) {

  /*
   * FluidContainer.getLookText
   * Returns the look text of a splash
   */

  let sentences = new Array();

  sentences.push(`You see ${this.getArticle()} ${this.getName()}.`);

  // Add description
  if(adjacent) {

    if(this.isEmpty()) {
      sentences.push(`It is empty.`);
    } else {
      sentences.push(`It contains ${this.getFluidName()}.`);
    }

    if(this.showsWeight()) {
      sentences.push(`It weighs ${this.getWeightString()}.`);
    }

  }

  return sentences.join(" ");

}

export { FluidContainer };
