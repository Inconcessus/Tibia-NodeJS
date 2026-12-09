import { InteractiveWindow } from "./window.js";

const BattleWindow = function(element) {

  /*
   * Class BattleWindow
   * Interactive window that lists the creatures currently visible on the game screen
   */

  // Inherit from interactive windows
  InteractiveWindow.call(this, element);

  // While a multi-use crosshair is up, a click on a creature applies the held item to it instead
  // of retargeting: capture beats the per-entry target click
  this.body.addEventListener("click", this.handleMultiUseClick.bind(this), true);

  // Map of creature identifier to the created DOM entry (element, name, health)
  this.entries = new Map();

  // Timestamp of the last refresh: the list is throttled to spare the game loop
  this.__lastUpdate = 0;

}

// Set the prototype and constructor
BattleWindow.prototype = Object.create(InteractiveWindow.prototype);
BattleWindow.prototype.constructor = BattleWindow;

// Refresh the list at most once per this many milliseconds
BattleWindow.prototype.UPDATE_INTERVAL_MS = 100;

BattleWindow.prototype.update = function() {

  /*
   * BattleWindow.update
   * Called every frame from the game loop: refreshes the list on a throttle when opened
   */

  // The player and world only exist once in-game
  if(gameClient.player === null) {
    return;
  }

  // Not drawn while closed or minimized: no highlight should linger on the game screen either
  if(this.element.parentElement === null || this.isMinimized()) {
    this.clearHover();
    return;
  }

  // Throttle the refresh rate
  let now = performance.now();

  if(now - this.__lastUpdate < this.UPDATE_INTERVAL_MS) {
    return;
  }

  this.__lastUpdate = now;

  this.refresh();

}

BattleWindow.prototype.refresh = function() {

  /*
   * BattleWindow.refresh
   * Reconciles the DOM entries with the currently visible creatures
   */

  let creatures = this.getVisibleCreatures();

  // Drop entries for creatures that are no longer visible
  let visible = new Set(creatures.map(creature => creature.getId()));

  for(let [id, entry] of this.entries) {
    if(!visible.has(id)) {
      this.clearHover(entry.creature);
      entry.element.remove();
      this.entries.delete(id);
    }
  }

  // Create missing entries and update the health/target state of all entries
  for(let creature of creatures) {

    let entry = this.entries.get(creature.getId());

    if(entry === undefined) {
      entry = this.createEntry(creature);
      this.entries.set(creature.getId(), entry);
    }

    this.updateEntry(entry, creature);

  }

  // Enforce the sorted order in the DOM, but only when it actually changed
  this.reorder(creatures);

}

BattleWindow.prototype.getVisibleCreatures = function() {

  /*
   * BattleWindow.getVisibleCreatures
   * Returns the creatures visible on the game screen, closest first, excluding the player
   */

  let player = gameClient.player;
  let creatures = new Array();

  for(let creature of gameClient.world.getActiveCreatures().values()) {

    // The player is never listed among the enemies
    if(creature === player) {
      continue;
    }

    // Creatures on another floor are never listed: because canSeeSmall compares projected
    // screen positions (which fold the floor into x/y) an off-floor creature can otherwise
    // land inside the screen box despite being nowhere near the player in the world
    if(creature.getFloor() !== player.getFloor()) {
      continue;
    }

    // Only creatures that fit inside the visible game screen
    if(!player.canSeeSmall(creature)) {
      continue;
    }

    creatures.push(creature);

  }

  // Closest creatures first: floors dominate, then the in-plane distance, then the name
  creatures.sort(function(a, b) {

    let delta = player.getBattleDistance(a) - player.getBattleDistance(b);

    if(delta !== 0) {
      return delta;
    }

    return a.getName().localeCompare(b.getName());

  });

  return creatures;

}

BattleWindow.prototype.reorder = function(creatures) {

  /*
   * BattleWindow.reorder
   * Reorders the DOM entries to match the sorted creature list when the order changed
   */

  let desired = creatures.map(creature => String(creature.getId()));
  // The body also contains the static combat stance controls above the creature entries
  let current = Array.from(this.body.querySelectorAll(":scope > .battle-entry"))
    .map(element => element.getAttribute("data-id"));

  // The order is unchanged: avoid needless DOM reflow
  if(desired.length === current.length && desired.every((id, index) => id === current[index])) {
    return;
  }

  // Re-append the entries in order: appendChild moves an existing node to the end
  for(let creature of creatures) {
    this.body.appendChild(this.entries.get(creature.getId()).element);
  }

}

BattleWindow.prototype.createEntry = function(creature) {

  /*
   * BattleWindow.createEntry
   * Creates a single DOM entry for a creature with a name and a health bar
   */

  let element = document.createElement("div");
  element.className = "battle-entry";
  element.setAttribute("data-id", creature.getId());

  let name = document.createElement("span");
  name.className = "battle-entry-name";

  let title = document.createElement("span");
  title.className = "battle-entry-title";
  title.textContent = creature.getName();
  name.appendChild(title);

  // Players and NPCs carry a small type label pushed to the right; hostile creatures carry none
  let label = this.getTypeLabel(creature);

  if(label !== null) {
    let tag = document.createElement("small");
    tag.className = "battle-entry-tag";
    tag.textContent = label;
    name.appendChild(tag);
  }

  let bar = document.createElement("div");
  bar.className = "battle-entry-bar";

  let health = document.createElement("div");
  health.className = "battle-entry-health";

  bar.appendChild(health);
  element.appendChild(name);
  element.appendChild(bar);

  // NPCs cannot be attacked: they take no click handler and drop the pointer cursor
  if(creature.type === CONST.TYPES.NPC) {
    element.classList.add("no-target");
  } else {
    element.addEventListener("click", () => this.onTargetClick(creature));
  }

  // Hovering an entry highlights the creature on the game screen
  element.addEventListener("mouseenter", () => gameClient.interaction.setHoverCreature(creature));
  element.addEventListener("mouseleave", () => this.clearHover(creature));

  return { element, name, health, creature };

}

BattleWindow.prototype.handleMultiUseClick = function(event) {

  /*
   * BattleWindow.handleMultiUseClick
   * Applies an active multi-use to the creature whose entry is clicked, so a rune or item can be
   * released onto a creature in the combat window instead of aiming at it on the game screen
   */

  let multiUseObject = gameClient.interaction.multiUseObject;

  // No crosshair up: let the click target creatures as usual
  if(multiUseObject === null) {
    return;
  }

  // Only a click on a creature entry has something to use on: empty space falls through
  let element = event.target.closest(".battle-entry");

  if(element === null) {
    return;
  }

  let entry = this.entries.get(Number(element.getAttribute("data-id")));

  if(entry === undefined) {
    return;
  }

  let toObject = gameClient.interaction.getCreatureObject(entry.creature);

  if(toObject === null) {
    return;
  }

  // Take the click before it reaches the entry and changes the target
  event.stopPropagation();

  gameClient.interaction.useWith(multiUseObject, toObject);

}

BattleWindow.prototype.onTargetClick = function(creature) {

  /*
   * BattleWindow.onTargetClick
   * Targets the clicked creature, or cancels the target when it is already the current one
   */

  if(gameClient.player.isCreatureTarget(creature)) {
    return gameClient.player.cancelTarget();
  }

  gameClient.player.targetMonster(new Set([creature]));

}

BattleWindow.prototype.clearHover = function(creature) {

  /*
   * BattleWindow.clearHover
   * Removes the game screen highlight, only when it points at the passed creature if one is given
   */

  gameClient.interaction.clearHoverCreature(creature);

}

BattleWindow.prototype.getTypeLabel = function(creature) {

  /*
   * BattleWindow.getTypeLabel
   * Returns the small type label that flags players and NPCs apart from hostile creatures
   */

  if(creature.type === CONST.TYPES.PLAYER) {
    return "Player";
  }

  if(creature.type === CONST.TYPES.NPC) {
    return "NPC";
  }

  return null;

}

BattleWindow.prototype.updateEntry = function(entry, creature) {

  /*
   * BattleWindow.updateEntry
   * Updates the name, health bar and target highlight of an existing entry
   */

  let fraction = creature.getHealthFraction();

  // NPCs cannot be harmed, so they keep a flat blue label; players and monsters take the
  // health-coloured nameplate that greys out on obscured floors and reads their condition.
  let color = "lightblue";

  if(creature.type !== CONST.TYPES.NPC) {
    color = gameClient.interface.webcolors.getColor(creature.characterElement.getColor(fraction));
  }

  entry.name.style.color = color;

  entry.health.style.transform = `scaleX(${fraction})`;
  entry.health.style.backgroundColor = color;

  // Highlight the creature the player is currently attacking
  entry.element.classList.toggle("target", gameClient.player.isCreatureTarget(creature));

}

export { BattleWindow };
