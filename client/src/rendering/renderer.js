import { Canvas } from "./canvas.js";
import { LightSystem } from "./light-system.js";
import { WeatherSystem } from "./weather-system.js";
import { RenderStatistics } from "./render-statistics.js";
import { AnimationSystem } from "./animation-system.js";
import { Interface } from "../interface/interface.js";
import { Position } from "../core/position.js";
import { PropBitFlag } from "../core/bitflag.js";
import { BoxAnimation } from "./animation-box.js";
import { DistanceAnimation } from "./animation-distance.js";
import { Tile } from "../world/tile.js";

// Items stacked on a tile raise what lies on top of them by at most this many tiles
const MAXIMUM_ELEVATION = 0.75;

const Renderer = function() {

  /*
   * Class Renderer
   * Responsible for the rendering the game screen
   */

  // Main game screen
  this.screen = new Canvas("screen", Interface.prototype.SCREEN_WIDTH_MIN, Interface.prototype.SCREEN_HEIGHT_MIN);

  // This is the screen through which lighting is handled
  this.lightSystem = new LightSystem(this.screen);

  // This is the canvas through which weather is handled (e.g., fog and clouds)
  this.weatherSystem = new WeatherSystem(this.screen);

  // Statistics for the debugger
  this.renderStatistics = new RenderStatistics(this);

  // Animation handler
  this.animationSystem = new AnimationSystem();

}

Renderer.prototype.render = function() {

  /*
   * Renderer.render
   * Main entry point that is called every frame
   */

  // Cache the item being hovered over
  this.hoverItem = gameClient.interaction.getHoverItem();

  // Increment the renderer with the delta (ms) from previous frame
  this.renderStatistics.increment();

  // Render the gameworld
  this.renderWorld();

  // Render other overlaid things
  this.renderInterface();

}

Renderer.prototype.takeScreenshot = function(event) {

  /*
   * Renderer.takeScreenshot
   * Takes a screenshot of the gamescreen and downloads it to file. Getting the canvas is easy but rendering the DOM text takes some extra work
   */

  // Stop default F12 behavior
  // Set up downloading element
  let element = document.createElement("a");
  element.download = "screenshot-%s.png".format(new Date().toISOString());

  // Click and clean up
  element.href = this.screen.canvas.toDataURL();
  element.click();

}

Renderer.prototype.getStaticScreenPosition = function(position) {

  /*
   * Renderer.getStaticScreenPosition
   * Return the static position of a particular world position
   */

  let playerPosition = gameClient.player.getPosition();
  let moveOffset = gameClient.player.movementSystem.getMoveOffset();

  // True floor difference, not projected(): its sector modulo jumps 7 tiles across the 7/8 boundary
  let dz = position.z - playerPosition.z;

  // Sum of the player moving, the tile position, the player position, the floor elevation, the viewport offset
  let x = 7 + moveOffset.x + position.x - playerPosition.x - dz;
  let y = 5 + moveOffset.y + position.y - playerPosition.y - dz;

  // Projected on "zeroth" 2D floor
  return new Position(x, y, 0);

}

Renderer.prototype.drawDistanceAnimation = function(animation) {

  /*
   * Renderer.drawDistanceAnimation
   * Draws a projectile animation to the canvas
   */

  let position = this.getStaticScreenPosition(animation.getPosition());
  let renderPosition = position.add(animation.getFractionPosition());

  // Draw sprite to the canvas
  return this.screen.drawSprite(animation, renderPosition);

}

Renderer.prototype.getCreatureScreenPosition = function(creature) {

  /*
   * Renderer.getCreatureScreenPosition
   * Returns the creature position which is a static position plus the creature move offset
   */

  // Add the creature moving offset to the static position
  let staticPosition = this.getStaticScreenPosition(creature.getPosition());
  let creatureMoveOffset = creature.movementSystem.getMoveOffset();

  // Add the move offset to the static position
  return new Position(
    staticPosition.x - creatureMoveOffset.x,
    staticPosition.y - creatureMoveOffset.y,
    0
  );

}

Renderer.prototype.renderWorld = function() {

  /*
   * Renderer.renderWorld
   * Renders the game world, tiles, and creatures per layer
   */

  let start = performance.now();

  // Clear the full game canvas
  this.screen.clear();

  // Read tiles from cache
  this.renderViewport();

  // Lighting
  this.renderStatistics.beginLightRendering();
  this.lightSystem.drawLighting();
  this.renderStatistics.endLightRendering();

  // Weather
  this.weatherSystem.drawWeather();

  // Record how long drawing took
  this.renderStatistics.updateDrawTime(performance.now() - start);

}

Renderer.prototype.renderViewport = function() {

  /*
   * Renderer.renderViewport
   * Renders a single floor to the gamescreen
   */

  // Render the tiles diagonal by diagonal
  let viewport = gameClient.world.lattice.getViewport();

  for(let diagonal of viewport) {

    // Floors and walls of a diagonal go first: a wide object spills into the cell a wall south-west of it rises into
    for(let tile of diagonal) {
      this.renderTile(tile);
      this.renderTileBottomItems(tile);
    }

    for(let tile of diagonal) {
      this.renderTileObjects(tile);
      this.renderTileAnimations(tile);
    }

  }

  // Projectiles are drawn in a final pass so that tiles, items, and creatures rendered
  // afterwards never clip a distance animation mid-flight
  for(let diagonal of viewport) {
    for(let tile of diagonal) {
      this.renderTileDistanceAnimations(tile);
    }
  }

}

Renderer.prototype.renderAnimation = function(animation, thing) {

  /*
   * Renderer.renderAnimation
   * Renders an animation to the screen
   */

  // If the animation has expirted
  if(animation.isExpired()) {
    thing.deleteAnimation(animation);
  }

  let position = this.getStaticScreenPosition(thing.getPosition());

  // Add light
  if(animation.isLight()) {
    this.lightSystem.renderLight(thing.getPosition(), animation, position);
  }

   // If distance
  if(animation instanceof DistanceAnimation) {
    return this.drawDistanceAnimation(animation);
  } else if(thing instanceof Tile) {
    this.screen.drawSprite(animation, position);
  }

}

Renderer.prototype.renderTileAnimations = function(tile) {

  /*
   * Renderer.renderTileAnimations
   * Renders the tile-bound animations (magic effects): projectiles are deferred to a later pass
   */

  for(let animation of Array.from(tile.getAnimations())) {

    // Distance animations are drawn last so nothing overdraws them
    if(animation instanceof DistanceAnimation) {
      continue;
    }

    this.renderAnimation(animation, tile);
  }

}

Renderer.prototype.renderTileDistanceAnimations = function(tile) {

  /*
   * Renderer.renderTileDistanceAnimations
   * Renders only the projectile animations attached to the tile, on top of the world
   */

  for(let animation of Array.from(tile.getAnimations())) {

    if(!(animation instanceof DistanceAnimation)) {
      continue;
    }

    this.renderAnimation(animation, tile);
  }

}

Renderer.prototype.renderTileBottomItems = function(tile) {

  /*
   * Renderer.renderTileBottomItems
   * Renders the wall layer of a tile (ground borders and walls), raised by whatever lies below it
   */

  let position = this.getStaticScreenPosition(tile.getPosition());
  let elevation = 0;

  for(let item of tile.getItems()) {

    // On-top items are rendered last and never raise anything
    if(item.hasFlag(PropBitFlag.prototype.flags.DatFlagOnTop)) {
      continue;
    }

    if(item.isBottom()) {
      this.renderTileItem(tile, item, position, elevation);
    }

    elevation = Math.min(MAXIMUM_ELEVATION, elevation + item.getElevation());

  }

}

Renderer.prototype.renderTileItems = function(tile, renderPosition) {

  /*
   * Renderer.renderTileItems
   * Renders the common items of a tile and returns the elevation its creatures stand on
   */

  let elevation = 0;

  for(let item of tile.getItems()) {

    // Immediatelly skip objects with on-top property: these are rendered later
    if(item.hasFlag(PropBitFlag.prototype.flags.DatFlagOnTop)) {
      continue;
    }

    // The wall layer was drawn in the diagonal's first pass but still raises what lies on it
    if(!item.isBottom()) {
      this.renderTileItem(tile, item, renderPosition, elevation);
    }

    // Keep track of the elevation of the item: what an item is displaced by is its own business,
    // and only what it elevates raises whatever is drawn on top of it
    elevation = Math.min(MAXIMUM_ELEVATION, elevation + item.getElevation());

  }

  return elevation;

}

Renderer.prototype.renderTileItem = function(tile, item, renderPosition, elevation) {

  /*
   * Renderer.renderTileItem
   * Renders a single item of a tile raised by the given elevation
   */

  // Apply a hover effect
  let hover = (item === this.hoverItem && item.isMoveable());

  if(hover) {
    this.screen.context.save();
    this.screen.context.filter = "brightness(150%)";
  }

  // The item is drawn raised by whatever it lies on. Its own displacement moves the item and
  // nothing else, so it is added here and never to the elevation the rest of the tile stands on
  let offset = elevation;

  if(item.hasDisplacement()) {
    offset = offset + 0.25;
  }

  let renderElevationPosition = new Position(
    renderPosition.x - offset,
    renderPosition.y - offset,
    0
  );

  if(item.isLight()) { 
    this.lightSystem.renderLight(tile.getPosition(), item, renderElevationPosition);
  }

  // Draw the sprite at the right position
  this.screen.drawSprite(item, renderElevationPosition);

  if(hover) {
    this.screen.context.restore();
  }

}

Renderer.prototype.renderTileObjects = function(tile) {

  /*
   * Renderer.renderTileObjects
   * Renders all objects & creatures on a tile
   */

  let position = this.getStaticScreenPosition(tile.getPosition());

  // Render all the items on the tile first
  let elevation = this.renderTileItems(tile, position);

  // Render the entities on the tile
  this.renderCreatures(tile.getCreatures(), elevation, false);

  // Render all the creatures on this tile that were deferred
  this.renderDeferred(tile, elevation, position);

  // Render the items that always belong on top (e.g., doors)
  this.renderAlwaysOnTopItems(tile.getItems(), position);

}

Renderer.prototype.renderAlwaysOnTopItems = function(items, position) {

  /*
   * Renderer.renderAlwaysOnTopItems
   * Renders the items that are always on top of the other items
   */

  for(let item of items) {

    // Inverse
    if(!item.hasFlag(PropBitFlag.prototype.flags.DatFlagOnTop)) {
      continue;
    }

    // Draw the sprite
    this.screen.drawSprite(item, position);

  }

}

Renderer.prototype.renderTile = function(tile) {

  /*
   * Renderer.renderTile
   * Rendering function for a particular tile
   */

  // May be null
  if(tile.id === 0) {
    return;
  }

  let position = this.getStaticScreenPosition(tile.getPosition());

  // There is a flag that identifies light coming from the tile
  if(tile.isLight()) {
    this.lightSystem.renderLight(tile.getPosition(), tile, position);
  }

  // Draw the sprite to the screen
  this.screen.drawSprite(tile, position);

}

Renderer.prototype.renderDeferred = function(tile, elevation, position) {

  /*
   * Renderer.renderDeferred
   * Renders the deferred entities on the tile
   */

  // Do not render if not needed
  if(tile.deferredCreatures.size === 0) {
    return;
  }

  // All deferred creatures on this tile
  this.renderCreatures(tile.deferredCreatures, elevation, true);

  // Reset
  tile.deferredCreatures.clear();

}

Renderer.prototype.renderCreatures = function(creatures, elevation, deferred) {

  /*
   * Renderer.renderCreatures
   * Render the available creatures to the screen
   */

  if(creatures.length === 0) {
    return;
  }

  let hoverCreature = gameClient.interaction.getHoverCreature();

  for(let creature of creatures) {

    // Get the position of the creature
    let position = this.getCreatureScreenPosition(creature);
    let renderPosition = new Position(position.x - elevation, position.y - elevation, 0);

    // Should the rendering of the creature be deferred to another tile
    let deferTile = this.getDeferTile(creature);
    if(deferTile !== null && !deferred) {
      deferTile.addDeferredCreatureRender(creature);
      continue;
    }

    // Render box animations below the creature, aligned to the same elevation-adjusted position as
    // the creature sprite and the target box so the marker sits square on the creature
    for(let animation of creature.getAnimations()) {

      if(!(animation instanceof BoxAnimation)) {
        continue;
      }

      // Drop the box once its flash has elapsed
      if(animation.isExpired()) {
        creature.deleteAnimation(animation);
        continue;
      }

      this.screen.drawInnerCombatRect(renderPosition, animation.getColor());

    }

    // Combat box: orange marks a creature that is both attacked and followed (a chase), red an
    // attack target on its own, light-green a hand-picked follow
    let target = gameClient.player.isCreatureTarget(creature);
    let follow = gameClient.player.isCreatureFollow(creature);

    if(target && follow) {
      this.screen.drawOuterCombatRect(renderPosition, CONST.COLOR.ORANGE);
    } else if(target) {
      this.screen.drawOuterCombatRect(renderPosition, CONST.COLOR.RED);
    } else if(follow) {
      this.screen.drawOuterCombatRect(renderPosition, CONST.COLOR.LIGHTGREEN);
    }

    // Creature has a light condition
    this.lightSystem.renderLight(creature.getPosition(), creature, renderPosition);

    // Brighten the creature while it is hovered on the game screen or in the battle list
    let hover = (creature === hoverCreature);

    if(hover) {
      this.screen.context.save();
      this.screen.context.filter = "brightness(150%)";
    }

    // Otherwise render the character to the screen with a small offset
    this.screen.drawCharacter(creature, renderPosition);

    if(hover) {
      this.screen.context.restore();
    }

  }

}

Renderer.prototype.getDeferTile = function(creature) {

  /*
   * Renderer.getDeferTile
   * Returns the tile a mid-step creature must be drawn on so the ground it straddles does not clip it,
   * or null to draw it in place on its own (destination) tile
   */

  // Only an animated step needs deferring: teleports jump straight to the tile and draw in place
  if(!creature.movementSystem.isWalking()) {
    return null;
  }

  let destination = creature.getPosition();
  let origin = creature.movementSystem.getPreviousPosition();

  // Draw on the last tile painted (furthest south, then east) among the tiles the step overlaps
  let deferTile = this.getLastStraddledTile(origin, destination);

  // That is the creature's own tile: it already renders there in place, so no deferral is needed
  if(deferTile === gameClient.world.getTileFromWorldPosition(destination)) {
    return null;
  }

  return deferTile;

}

Renderer.prototype.getLastStraddledTile = function(origin, destination) {

  /*
   * Renderer.getLastStraddledTile
   * Returns the rendered tile drawn last in painter's order (furthest south, then east) among the tiles
   * a creature overlaps while stepping between two adjacent positions, or null if none of them render
   */

  let latest = null;

  // A step spans the rectangle between the origin and destination tiles: two tiles cardinally, four diagonally
  for(let x = Math.min(origin.x, destination.x); x <= Math.max(origin.x, destination.x); x++) {
    for(let y = Math.min(origin.y, destination.y); y <= Math.max(origin.y, destination.y); y++) {

      let tile = gameClient.world.getTileFromWorldPosition(new Position(x, y, destination.z));

      // A gap or missing tile is never drawn, so it can never clip the creature
      if(tile === null || tile.skipRender()) {
        continue;
      }

      if(latest === null) {
        latest = tile;
        continue;
      }

      // Painter's order draws the furthest south (max y), then furthest east (max x), tile last
      let best = latest.getPosition();

      if(y > best.y || (y === best.y && x > best.x)) {
        latest = tile;
      }

    }
  }

  return latest;

}

Renderer.prototype.renderInterface = function() {

  /*
   * Renderer.renderInterface
   * Renders other information to the screen
   */

  // Render the equipment and modals if opened
  gameClient.player.equipment.render();
  gameClient.player.containerSystem.render();

  // This is the clock time
  gameClient.world.clock.updateClockDOM();

  // Update all active text elements
  gameClient.interface.modalManager.render();
  gameClient.interface.screenElementManager.render();

}

Renderer.prototype.handleVisibiliyChange = function(event) {

  /*
   * Renderer.handleVisibiliyChange
   * Handles a tab-out event of the game window
   */

  // Only when tabbing out
  if(!document.hidden) {
    return;
  }

  // Set the movement events of all creatures to null
  for(let creature of gameClient.world.getActiveCreatures().values()) {
    creature.movementSystem.setMovementEvent(null);
  }

}

export { Renderer };
