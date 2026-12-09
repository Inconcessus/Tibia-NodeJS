import { InputConfig } from "../core/input-config.js";

const Settings = function(element) {

  /*
   * Class Settings
   * Container for all the settings
   */

  document.getElementById("resolution").addEventListener("input", this.handleResolutionChange);
  document.getElementById("anti-aliasing").addEventListener("change", this.toggleAntiAliasing);
  document.getElementById("enable-debug").addEventListener("change", this.toggleDebug);
  document.getElementById("enable-hotkey-bar").addEventListener("change", this.toggleHotkeyBar.bind(this));
  document.getElementById("enable-minimap-icons").addEventListener("change", this.toggleMinimapIcons);
  document.getElementById("drag-threshold").addEventListener("input", this.renderControlValues.bind(this));
  document.getElementById("long-press-delay").addEventListener("input", this.renderControlValues.bind(this));

  // Seed the pointer tuning from the shared defaults before any saved values override it
  document.getElementById("drag-threshold").value = InputConfig.DRAG_THRESHOLD;
  document.getElementById("long-press-delay").value = InputConfig.LONG_PRESS_DELAY;

  // The resolution slider defaults to Auto (fit-to-window) until a saved index overrides it
  document.getElementById("resolution").value = 0;

  this.init();

  this.renderControlValues();

}

Settings.prototype.handleResolutionChange = function() {

  /*
   * Settings.handleResolutionChange
   * Rescales the gamescreen and updates the readout live as the slider is dragged
   */

  gameClient.interface.renderResolutionValue();
  gameClient.interface.handleResize();

}

Settings.prototype.toggleAntiAliasing = function() {

  /*
   * Settings.toggleAntiAliasing
   * Toggles AA on and off 
   */

  if(this.checked) {
    gameClient.renderer.screen.canvas.style.imageRendering = "auto";
  } else {
    gameClient.renderer.screen.canvas.style.imageRendering = "pixelated";
  }

}

Settings.prototype.toggleDebug = function() {

  /*
   * Settings.toggleDebug
   * Shows or hides the debug statistics overlay (this is the checkbox element)
   */

  gameClient.debugger.setStatistics(this.checked);

}

Settings.prototype.isDebugEnabled = function() {

  /*
   * Settings.isDebugEnabled
   * Returns true if the debug statistics overlay is enabled
   */

  return document.getElementById("enable-debug").checked;

}

Settings.prototype.toggleMinimapIcons = function() {

  /*
   * Settings.toggleMinimapIcons
   * Redraws the minimap so the NPC markers appear or disappear
   */

  gameClient.minimap.update();

}

Settings.prototype.isMinimapIconsEnabled = function() {

  /*
   * Settings.isMinimapIconsEnabled
   * Returns true when the NPC markers should be drawn on the minimap
   */

  return document.getElementById("enable-minimap-icons").checked;

}

Settings.prototype.toggleHotkeyBar = function() {

  /*
   * Settings.toggleHotkeyBar
   * Shows or hides the function-key bar below the gamescreen and rescales to fit it
   */

  this.renderHotkeyBar();

  gameClient.interface.handleResize();

}

Settings.prototype.isHotkeyBarEnabled = function() {

  /*
   * Settings.isHotkeyBarEnabled
   * Returns true when the function-key bar should be shown below the gamescreen
   */

  return document.getElementById("enable-hotkey-bar").checked;

}

Settings.prototype.renderHotkeyBar = function() {

  /*
   * Settings.renderHotkeyBar
   * Applies the function-key bar setting to the strip below the gamescreen
   */

  document.getElementById("hotkey-bar").classList.toggle("enabled", this.isHotkeyBarEnabled());

}

Settings.prototype.getDragThreshold = function() {

  /*
   * Settings.getDragThreshold
   * Returns the pixels of pointer travel that turn a press into a drag
   */

  return Number(document.getElementById("drag-threshold").value);

}

Settings.prototype.getLongPressDelay = function() {

  /*
   * Settings.getLongPressDelay
   * Returns the milliseconds a touch or pen is held before the context menu opens
   */

  return Number(document.getElementById("long-press-delay").value);

}

Settings.prototype.renderControlValues = function() {

  /*
   * Settings.renderControlValues
   * Reflects the current pointer-tuning sliders in their numeric readouts
   */

  document.getElementById("drag-threshold-value").textContent = `${this.getDragThreshold()} px`;
  document.getElementById("long-press-delay-value").textContent = `${this.getLongPressDelay()} ms`;

}

Settings.prototype.clear = function() {

  /*
   * Settings.clear
   * Clears local storage from the settings
   */

  localStorage.removeItem("settings");

}

Settings.prototype.isWeatherEnabled = function() {

  /*
   * Settings.isWeatherEnabled
   * Returns true if the weather is enabled
   */

  return false;

}

Settings.prototype.isLightingEnabled = function() {

  /*
   * Settings.isLightingEnabled
   * Returns true if the lightning setting is enabled
   */

  return document.getElementById("enable-lighting").checked;

}

Settings.prototype.toJSON = function() {

  /*
   * Settings.toJSON
   * Serializes the settings to JSON
   */

  return new Object({
    "lighting": this.isLightingEnabled(),
    "antiAliasing": this.isAntiAliasingChecked(),
    "resolutionIndex": this.getResolutionIndex(),
    "debug": this.isDebugEnabled(),
    "hotkeyBar": this.isHotkeyBarEnabled(),
    "minimapIcons": this.isMinimapIconsEnabled(),
    "dragThreshold": this.getDragThreshold(),
    "longPressDelay": this.getLongPressDelay(),
  });

}

Settings.prototype.getResolutionIndex = function() {

  /*
   * Settings.getResolutionIndex
   * Returns the resolution slider index for persistence (0 = Auto, higher = fixed preset)
   */

  return Number(document.getElementById("resolution").value);

}

Settings.prototype.isAntiAliasingChecked = function() {

  /*
   * Settings.isAntiAliasingChecked
   * Returns true if anti-aliasing is enabled
   */

  return document.getElementById("anti-aliasing").checked;

}

Settings.prototype.save = function() {

  /*
   * Settings.save
   * Saves the settings to local storage
   */

  localStorage.setItem("settings", JSON.stringify(this));

}

Settings.prototype.init = function() {

  /*
   * Settings.init
   * Returns the settings state from local storage
   */

  // Fetch settings from storage
  let state = localStorage.getItem("settings");

  if(state === null) {
    return;
  }

  // Reset on failure
  try {
    return this.applySettings(state);
  } catch {
    return this.clear();
  }

}

Settings.prototype.applySettings = function(state) {

  /*
   * Settings.applySettings
   * Applies saved settings from local storage
   */

  let json = JSON.parse(state);

  document.getElementById("enable-lighting").checked = json.lighting;
  document.getElementById("anti-aliasing").checked = json.antiAliasing;
  document.getElementById("enable-debug").checked = json.debug;
  document.getElementById("enable-hotkey-bar").checked = Boolean(json.hotkeyBar);

  // Minimap icons were added later and default on: a save that predates them keeps them shown
  document.getElementById("enable-minimap-icons").checked = json.minimapIcons !== false;

  // Pointer tuning was added later: keep the seeded defaults when a save predates it
  if(json.dragThreshold !== undefined) {
    document.getElementById("drag-threshold").value = json.dragThreshold;
  }

  if(json.longPressDelay !== undefined) {
    document.getElementById("long-press-delay").value = json.longPressDelay;
  }

  // The resolution moved from a width/checkbox pair to a slider index; a save that
  // predates it (or its legacy width) is ignored and the seeded Auto default stands.
  // updateResolutionSlider then clamps the index to the presets that currently fit.
  if(json.resolutionIndex !== undefined) {
    document.getElementById("resolution").value = json.resolutionIndex;
  }

  this.renderHotkeyBar();

}

export { Settings };
