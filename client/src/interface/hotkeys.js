// The three hotkey sets: a set is selected by holding no modifier, shift or control. The unmodified
// set keeps the bare "F1" storage key so hotkeys saved before the sets existed stay in the first set
const STORAGE_PREFIX = [ "", "shift+", "ctrl+" ];
const LABEL_PREFIX = [ "", "⇧\n", "⎈\n" ];

const Hotkeys = function() {

  /*
   * Class Hotkeys
   * Container for the chat messages or items assigned to the function keys (F1 - F12) across three sets
   */

  // Mapping of prefixed function keys (e.g., "F1", "shift+F1") to the configured chat message
  this.hotkeys = new Map();

  // Mapping of prefixed function keys to the item they use: its identifier and, for a vial, the fluid it holds
  this.items = new Map();

  this.init();

}

Hotkeys.prototype.NUMBER_OF_KEYS = 12;
Hotkeys.prototype.NUMBER_OF_SETS = 3;

Hotkeys.prototype.init = function() {

  /*
   * Hotkeys.init
   * Loads the configured hotkeys from local storage
   */

  let messages = localStorage.getItem("hotkeys");
  let items = localStorage.getItem("hotkey-items");

  // Reset on failure
  try {
    if(messages !== null) {
      this.hotkeys = new Map(JSON.parse(messages));
    }
    if(items !== null) {
      this.items = new Map(JSON.parse(items));
    }
  } catch {
    this.clear();
  }

}

Hotkeys.prototype.clear = function() {

  /*
   * Hotkeys.clear
   * Clears the configured hotkeys and removes them from local storage
   */

  this.hotkeys = new Map();
  this.items = new Map();
  localStorage.removeItem("hotkeys");
  localStorage.removeItem("hotkey-items");

}

Hotkeys.prototype.save = function() {

  /*
   * Hotkeys.save
   * Saves the configured hotkeys to local storage as arrays of [key, value] entries
   */

  localStorage.setItem("hotkeys", JSON.stringify(Array.from(this.hotkeys)));
  localStorage.setItem("hotkey-items", JSON.stringify(Array.from(this.items)));

}

Hotkeys.prototype.getStorageKey = function(set, index) {

  /*
   * Hotkeys.getStorageKey
   * Returns the local storage key for a function key (1 - 12) within a set (0 - 2)
   */

  return `${STORAGE_PREFIX[set]}F${index}`;

}

Hotkeys.prototype.getLabel = function(set, index) {

  /*
   * Hotkeys.getLabel
   * Returns the human readable name of a function key within a set (e.g., "⇧\nF1": the modifier on its own line)
   */

  return `${LABEL_PREFIX[set]}F${index}`;

}

Hotkeys.prototype.getMessage = function(set, index) {

  /*
   * Hotkeys.getMessage
   * Returns the message configured for a function key (1 - 12) within a set (0 - 2) or null
   */

  let key = this.getStorageKey(set, index);

  if(!this.hotkeys.has(key)) {
    return null;
  }

  return this.hotkeys.get(key);

}

Hotkeys.prototype.setMessage = function(set, index, message) {

  /*
   * Hotkeys.setMessage
   * Sets the message for a function key within a set, replacing an item: an empty message clears the assignment
   */

  let key = this.getStorageKey(set, index);

  message = message.trim();

  this.items.delete(key);

  if(message === "") {
    this.hotkeys.delete(key);
    return;
  }

  this.hotkeys.set(key, message);

}

Hotkeys.prototype.getItem = function(set, index) {

  /*
   * Hotkeys.getItem
   * Returns the item binding (identifier and fluid) configured for a function key within a set or null
   */

  let key = this.getStorageKey(set, index);

  if(!this.items.has(key)) {
    return null;
  }

  return this.items.get(key);

}

Hotkeys.prototype.setItem = function(set, index, item) {

  /*
   * Hotkeys.setItem
   * Assigns the kind of an item to a function key within a set, replacing a message
   */

  let key = this.getStorageKey(set, index);
  let binding = new Object({ "id": item.getId(), "fluid": null });

  // A vial is bound to the fluid it holds, so a mana hotkey never picks up an empty vial
  if(item.isFluidContainer()) {
    binding.fluid = item.getFluidType();
  }

  this.hotkeys.delete(key);
  this.items.set(key, binding);

}

Hotkeys.prototype.handleKey = function(set, index) {

  /*
   * Hotkeys.handleKey
   * Uses the configured item or sends the configured message for the pressed function key and returns whether it was handled
   */

  // Do not fire hotkeys while a modal is opened (e.g., when editing the hotkeys themselves)
  if(gameClient.interface.modalManager.isOpened()) {
    return false;
  }

  let binding = this.getItem(set, index);

  if(binding !== null) {
    gameClient.interaction.useHotkeyItem(binding);
    return true;
  }

  let message = this.getMessage(set, index);

  if(message === null) {
    return false;
  }

  // Hotkeys always speak in the default channel: the server intercepts spell words
  let channel = gameClient.interface.channelManager.getChannel(0);

  if(channel === null) {
    return false;
  }

  channel.send(message);

  return true;

}

export { Hotkeys };
