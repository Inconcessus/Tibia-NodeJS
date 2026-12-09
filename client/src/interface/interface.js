import { Settings } from "../app/settings.js";
import { Hotkeys } from "./hotkeys.js";
import { HotkeyBar } from "./hotkey-bar.js";
import { LoginInterface } from "./login-screen.js";
import { ImageLoader } from "../rendering/image-loader.js";
import { WebColors} from "../rendering/web-colors.js";
import { ChannelManager } from "../chat/channel-manager.js";
import { NotificationManager } from "./notification.js";
import { ModalManager } from "./modals/modal-manager.js";
import { StatusBar } from "./status-bar.js";
import { WindowManager } from "./windows/window-manager.js";
import { MenuManager } from "./menus/menu-manager.js";
import { ScreenElementManager } from "./screen-elements/screen-element-manager.js";
import { CombatStance } from "./combat-stance.js";
import { ChaseToggle } from "./chase-toggle.js";
import { ChatResizer } from "../chat/chat-resizer.js";
import { KeyringOpenPacket, LogoutPacket } from "../network/protocol.js";

const Interface = function() {

  /*
   * Class Interface
   * Wrapper for the entire game interface
   */

  // Interface settings
  this.settings = new Settings();

  // The chat messages and items assigned to the function keys
  this.hotkeys = new Hotkeys();

  // The clickable shortcut bar displayed below the gamescreen when enabled
  this.hotkeyBar = new HotkeyBar(this.hotkeys);

  // Interface for logging in
  this.loginInterface = new LoginInterface();

  this.imageLoader = new ImageLoader();

  // Colors
  this.webcolors = new WebColors();

  // Manager for chat channels
  this.channelManager = new ChannelManager();

  // Manager for notifications
  this.notificationManager = new NotificationManager();

  // The manager for modals (popup windows in the center of the screen)
  this.modalManager = new ModalManager();

  // The bar with condition statuses
  this.statusBar = new StatusBar();

  // The manager for windows (windows in the sidebars, particularly containers)
  this.windowManager = new WindowManager();

  // Manager for context menus
  this.menuManager = new MenuManager();

  // Manager for the text window
  this.screenElementManager = new ScreenElementManager();

  // The handle that resizes the chatbox below the gamescreen
  this.chatResizer = new ChatResizer(document.getElementById("chat-resize-handle"));

  // The combat stance toggle, wired once the runtime constants are available
  this.combatStance = null;

  // The chase-opponent toggle, wired alongside the combat stance
  this.chaseToggle = null;

  // Enable all the listeners in the DOM
  this.enableListeners();
  this.updateResolutionSlider();

}

Interface.prototype.SCREEN_WIDTH_MIN = 480;
Interface.prototype.SCREEN_HEIGHT_MIN = 352;

// Compact (phone) layout: viewport height at or below which the sidebars become
// fixed and narrow and the screen scales down to fit. Mirrors the mobile.css breakpoint.
Interface.prototype.COMPACT_MAX_HEIGHT = 540;

// The width both fixed sidebars occupy together, reserved when scaling the screen.
Interface.prototype.COMPACT_SIDEBAR_WIDTH = 320;

// The screen never scales below this so it stays legible on very short viewports.
Interface.prototype.COMPACT_SCALE_MIN = 0.5;

// Height the chatbox takes below the screen once toggled open. Mirrors mobile.css.
Interface.prototype.COMPACT_CHAT_HEIGHT = 140;

// Height the hotkey bar takes below the screen when enabled. Mirrors game.css.
Interface.prototype.HOTKEY_BAR_HEIGHT = 36;

// Fixed game-screen presets in ascending order. Slider index 0 is Auto (fit-to-window),
// which sits beside the largest fitting preset; each following index descends toward the smallest.
Interface.prototype.RESOLUTIONS = Object.freeze(new Array(
  { "width": 480, "height": 352 },
  { "width": 800, "height": 600 },
  { "width": 960, "height": 720 },
  { "width": 1024, "height": 768 },
  { "width": 1152, "height": 864 }
));

Interface.prototype.setBar = function(id, value, maximum) {

  /*
   * Interface.setBar
   * Sets information on a bar
   */

  let bar = document.getElementById(id);
  let percentage = 100 * (value / maximum);

  // Round to nearest multiple of 2
  percentage = Math.round(percentage / 2) * 2;

  bar.firstElementChild.style.width = percentage + "%";
  bar.lastElementChild.textContent = `${value} / ${maximum}`;

}

Interface.prototype.updateMailbox = function(count) {

  /*
   * Interface.updateMailbox
   * Updates the indicator that shows the number of items waiting in the mailbox
   */

  let indicator = document.getElementById("mailbox-indicator");

  indicator.hidden = (count === 0);
  indicator.lastElementChild.textContent = count;

}

Interface.prototype.toggleKeyring = function(version) {

  /*
   * Interface.toggleKeyring
   * Requests the keyring to be opened / closed
   */

  gameClient.send(new KeyringOpenPacket());

}

Interface.prototype.toggleTrade = function() {

  /*
   * Interface.toggleTrade
   * Opens the trade modal
   */

  this.modalManager.open("trade-modal");

}

Interface.prototype.getAvailableColumn = function() {

  /*
   * Interface.getAvailableColumn
   * Returns a column to open a window in: one with room to spare, or otherwise the
   * emptiest so the window still opens and its column scrolls to reveal it
   */

  let emptiest = null;
  let mostSpace = -Infinity;

  for(let stack of Array.from(document.getElementsByClassName("column")).reverse()) {

    let space = this.getColumnSpaceBelow(stack);

    if(space >= 80) {
      return stack;
    }

    if(space > mostSpace) {
      mostSpace = space;
      emptiest = stack;
    }

  }

  return emptiest;

}

Interface.prototype.getColumnSpaceBelow = function(stack) {

  /*
   * Interface.getColumnSpaceBelow
   * Returns the vertical space left below the last window in a column stack
   */

  let lastItem = stack.lastElementChild;

  if(lastItem === null) {
    return stack.clientHeight;
  }

  return stack.clientHeight - lastItem.offsetTop - lastItem.offsetHeight;

}

Interface.prototype.showInformation = function(message) {

  /*
   * Interface.showInformation
   * Shows an informational message in the connecting floater
   */

  this.modalManager.open("floater-connecting", message);

}

Interface.prototype.awaitRepaint = function() {

  /*
   * Interface.awaitRepaint
   * Resolves once the browser has had a chance to paint the current DOM
   */

  return new Promise(function(resolve) {

    let done = false;

    let settle = function() {
      if(done) {
        return;
      }
      done = true;
      resolve();
    };

    // Two frames guarantee the style change committed on the first frame has
    requestAnimationFrame(() => requestAnimationFrame(settle));

    // Never let a suppressed paint stall the connection indefinitely
    setTimeout(settle, 500);

  });

}

Interface.prototype.isShowingError = function() {

  /*
   * Interface.isShowingError
   * Returns true while the uncaught-error modal is the one on screen
   */

  return this.modalManager.openedModal === this.modalManager.getModal("error-modal");

}

Interface.prototype.showError = function(error, fallbackMessage) {

  /*
   * Interface.showError
   * Surfaces an uncaught client error in a modal so failures are visible on screen
   */

  // Already up: hold the first error on screen instead of reopening it for every later one
  if(this.isShowingError()) {
    return;
  }

  this.modalManager.open("error-modal", this.formatError(error, fallbackMessage));

}

Interface.prototype.formatError = function(error, fallbackMessage) {

  /*
   * Interface.formatError
   * Reduces a thrown value to the readable text the console would show
   */

  if(error instanceof Error) {

    // The stack already begins with the error name and message
    if(error.stack) {
      return error.stack;
    }

    return error.message;

  }

  // A non-Error value was thrown or rejected: show whatever it stringifies to
  if(error !== null && error !== undefined) {
    return String(error);
  }

  return fallbackMessage;

}

Interface.prototype.handleClientReady = function() {

  /*
   * Interface.handleClientReady
   * Hands the client over to the player when the game assets have finished loading
   */

  this.modalManager.closeCurrentModal();
  this.loginInterface.enableEnterGame();

}

Interface.prototype.reset = function() {

  /*
   * Interface.reset
   * Resets the entire game interface to a clean state
   */

  if(!gameClient.world) {
    return;
  }

  // Clean up the interface
  this.screenElementManager.clear();

  // All windows need to be closed
  this.windowManager.closeAll();

  // Show the game interface instead of the login box
  this.hideGameInterface();


}

Interface.prototype.showModal = function(id) {

  /*
   * Interface.showModal
   * Delegates call to the modal manager to show a modal window with a particular identifier
   */

  this.modalManager.open(id);

}

Interface.prototype.toggleWindow = function(which) {

  /*
   * Interface.toggleWindow
   * Opens or closes an interface window
   */

  this.windowManager.toggle(which);

}

Interface.prototype.setCancelMessage = function(message) {

  /*
   * Interface.setCancelMessage
   * Delegates to the notification manager to set a cancel message
   */

  this.notificationManager.setCancelMessage(message);

}

Interface.prototype.hideGameInterface = function() {

  /*
   * Interface.hideGameInterface
   * Hides the game interface and shows the login interface
   */

  // Sets the login screen to hidden and opens the game interface
  document.getElementById("login-wrapper").style.display = "flex";
  document.getElementById("game-wrapper").style.display = "none";

  window.onresize();

}

Interface.prototype.showGameInterface = function() {

  /*
   * Interface.showGameInterface
   * Shows the game interface and hides the login interface
   */

  // Sets the login screen to hidden and opens the game interface
  document.getElementById("login-wrapper").style.display = "none";
  document.getElementById("game-wrapper").style.display = "flex";

  this.windowManager.init();

  // Wire the combat stance toggle now that the constants are loaded (once per session)
  if(this.combatStance === null) {
    this.combatStance = new CombatStance(document.getElementById("combat-stance"));
  }

  // Wire the chase-opponent toggle (once per session)
  if(this.chaseToggle === null) {
    this.chaseToggle = new ChaseToggle(document.getElementById("chase-toggle"));
  }

  // Reflect the saved debug-overlay preference now the game is showing
  gameClient.debugger.setStatistics(this.settings.isDebugEnabled());

  window.onresize();

}

Interface.prototype.loadGameAssetsManual = function(event) {

  /*
   * Interface.loadGameAssetsManual
   * Wrapper to load the Tibia .dat and .spr assets files from disk
   */

  // Go over the list of files
  Array.from(event.target.files).forEach(function(file) {

    // Open a new filereader
    let reader = new FileReader();

    if(file.name === "Tibia.dat") {

      reader.addEventListener("load", function(event) {
        gameClient.dataObjects.load(file.name, event.target.result);
        gameClient.database.storeFile("Tibia.dat", event.target.result, gameClient.dataObjects.getVersion());
      });

    } else if(file.name === "Tibia.spr") {

      reader.addEventListener("load", function(event) {
        gameClient.spriteDirectory.load(file.name, event.target.result);
        gameClient.database.storeFile("Tibia.spr", event.target.result, gameClient.spriteDirectory.getVersion());
      });

    } else {
      return console.error(`An unknown file was selected: ${file.name}`);
    }

    // Read as a buffer for easy parsing
    return reader.readAsArrayBuffer(file);

  });

}

Interface.prototype.requestFullScreen = function() {

  /*
   * Interface.requestFullScreen
   * Requests the game to go fullscreen in the browser
   */

  // Fullscreen the root so every game, modal, and interface element is included.
  let element = document.documentElement;
  
  // Standard API plus the names used by older Safari and legacy browsers.
  let requestMethod = element.requestFullscreen || element.webkitRequestFullscreen || element.requestFullScreen || element.webkitRequestFullScreen || element.mozRequestFullScreen || element.msRequestFullscreen || element.msRequestFullScreen;
  
  if(requestMethod) {
    // Keep Escape for the game (cancel target, close menus): without this the browser
    // swallows it to leave fullscreen. Chromium-only; elsewhere it is a no-op.
    this.lockEscapeKey();
    return requestMethod.call(element);
  }

  return null;

}

Interface.prototype.lockEscapeKey = function() {

  /*
   * Interface.lockEscapeKey
   * Routes the Escape key to the page while fullscreen instead of leaving fullscreen.
   * Only Chromium implements the Keyboard Lock API; other browsers ignore this
   */

  if(navigator.keyboard === undefined || navigator.keyboard.lock === undefined) {
    return;
  }

  // A refusal is harmless: the browser simply keeps Escape bound to exiting fullscreen
  navigator.keyboard.lock(["Escape"]).catch(function() {});

}

Interface.prototype.unlockEscapeKey = function() {

  /*
   * Interface.unlockEscapeKey
   * Releases the Escape key back to the browser when leaving fullscreen
   */

  if(navigator.keyboard === undefined || navigator.keyboard.unlock === undefined) {
    return;
  }

  navigator.keyboard.unlock();

}

Interface.prototype.exitFullScreen = function() {

  /*
   * Interface.exitFullScreen
   * Leaves browser fullscreen mode
   */

  let exitMethod = document.exitFullscreen || document.webkitExitFullscreen || document.webkitCancelFullScreen || document.mozCancelFullScreen || document.msExitFullscreen;

  if(exitMethod) {
    return exitMethod.call(document);
  }

  return null;

}

Interface.prototype.toggleFullScreen = function() {

  /*
   * Interface.toggleFullScreen
   * Enters or exits fullscreen from a direct user button press
   */

  let active = Boolean(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
  let result;

  try {
    result = active ? this.exitFullScreen() : this.requestFullScreen();
  } catch(error) {
    return this.setCancelMessage("Fullscreen could not be opened.");
  }

  if(result === null) {
    return this.setCancelMessage("Fullscreen is not supported by this browser.");
  }

  // Modern fullscreen methods return a promise; consume rejections so browsers
  // that refuse the request do not create an unhandled promise rejection.
  if(result && typeof result.then === "function") {
    return result.catch(function() {
      gameClient.interface.setCancelMessage("Fullscreen could not be opened.");
    });
  }

  return result;

}

Interface.prototype.enterFullscreenOnTouch = function() {

  /*
   * Interface.enterFullscreenOnTouch
   * Goes fullscreen on a touch device to hand the game the whole screen. The browser
   * only grants this from a user gesture, so it must be called from within a tap
   */

  if(!this.windowManager.isTouchDevice()) {
    return;
  }

  let result = this.requestFullScreen();

  // Quietly ignore a refusal here: a failed background fullscreen should not nag
  if(result !== null && typeof result.then === "function") {
    result.catch(function() {});
  }

}

Interface.prototype.getSpriteScaling = function() {

  /*
   * Interface.getSpriteScaling
   * Returns the sprite scaling: if the gamewindow is larger than default (480x352)
   */

  // Scale default pixels by the scale
  return SPRITE_SIZE * this.getResolutionScale();

}

Interface.prototype.getFittingResolutionCount = function() {

  /*
   * Interface.getFittingResolutionCount
   * How many ascending presets still fit beside the interface at the current window size
   */

  let count = 0;

  for(let resolution of this.RESOLUTIONS) {

    // The static resolution should fit within the available screen
    if((window.visualViewport.width - 504) < resolution.width || (window.visualViewport.height - this.chatResizer.getHeight()) < resolution.height) {
      break;
    }

    count++;

  }

  return count;

}

Interface.prototype.updateResolutionSlider = function() {

  /*
   * Interface.updateResolutionSlider
   * Fits the slider range to the presets that fit now and clamps the selection into it
   */

  let slider = document.getElementById("resolution");

  // Index 0 is Auto, then the fitting presets descend from largest to smallest. When none fit the slider collapses to Auto
  slider.max = this.getFittingResolutionCount();
  slider.value = Math.min(Number(slider.value), Number(slider.max));

  this.renderResolutionValue();

}

Interface.prototype.getSelectedResolution = function() {

  /*
   * Interface.getSelectedResolution
   * The chosen fixed preset, or null when the slider rests on Auto (fit-to-window)
   */

  let slider = document.getElementById("resolution");
  let index = Number(slider.value);

  // Auto sits next to the largest preset at the top; steps below it descend to the smallest
  if(index === 0) {
    return null;
  }

  return this.RESOLUTIONS[Number(slider.max) - index];

}

Interface.prototype.renderResolutionValue = function() {

  /*
   * Interface.renderResolutionValue
   * Reflects the resolution slider in its readout: Auto, or the fixed width×height
   */

  let resolution = this.getSelectedResolution();

  if(resolution === null) {
    document.getElementById("resolution-value").textContent = "Auto";
    return;
  }

  document.getElementById("resolution-value").textContent = `${resolution.width}×${resolution.height}`;

}

Interface.prototype.getResolutionScale = function() {

  /*
   * Interface.getResolutionScale
   * Returns the required scale of the game screen canvas
   */

  // Fixed resolution is requested: divide the requested width by the minimum to get the scale
  let resolution = this.getSelectedResolution();

  if(resolution !== null) {
    return resolution.width / this.SCREEN_WIDTH_MIN;
  }

  // A phone in landscape scales the screen down to fit beside the fixed sidebars
  if(this.isCompactLayout()) {
    return this.getCompactResolutionScale();
  }

  // Dynamic resolution is requested (subtract interface elements)
  let scaleX = (window.visualViewport.width - 480) / this.SCREEN_WIDTH_MIN;
  let scaleY = (window.visualViewport.height - this.chatResizer.getHeight() - this.getHotkeyBarHeight()) / this.SCREEN_HEIGHT_MIN;

  // Limit the scale to the minimum or maximum of the available width / height
  return Math.max(1, Math.min(scaleX, scaleY));

}

Interface.prototype.getHotkeyBarHeight = function() {

  /*
   * Interface.getHotkeyBarHeight
   * The height the hotkey bar takes below the screen when enabled, zero otherwise. It
   * sits outside the chatbox, so the screen always leaves room for it (mirrors game.css)
   */

  if(document.getElementById("hotkey-bar").classList.contains("enabled")) {
    return this.HOTKEY_BAR_HEIGHT;
  }

  return 0;

}

Interface.prototype.isCompactLayout = function() {

  /*
   * Interface.isCompactLayout
   * Whether the viewport is too short for the full desktop layout (a phone in landscape)
   */

  return window.matchMedia(`(max-height: ${this.COMPACT_MAX_HEIGHT}px)`).matches;

}

Interface.prototype.getCompactResolutionScale = function() {

  /*
   * Interface.getCompactResolutionScale
   * Scales the screen to fill the space beside the fixed sidebars, shrinking it below
   * the default size so the interface never has to scroll off the viewport
   */

  let scaleX = (window.visualViewport.width - this.COMPACT_SIDEBAR_WIDTH) / this.SCREEN_WIDTH_MIN;
  let scaleY = (window.visualViewport.height - this.getCompactChatHeight() - this.getHotkeyBarHeight()) / this.SCREEN_HEIGHT_MIN;

  return Math.max(this.COMPACT_SCALE_MIN, Math.min(scaleX, scaleY));

}

Interface.prototype.isCompactChatOpen = function() {

  /*
   * Interface.isCompactChatOpen
   * Whether the chatbox has been toggled out below the screen on the compact layout
   */

  return document.getElementById("game-wrapper").classList.contains("compact-chat-open");

}

Interface.prototype.getCompactChatHeight = function() {

  /*
   * Interface.getCompactChatHeight
   * The height the toggled-out chatbox subtracts from the screen, or zero when hidden
   */

  if(this.isCompactChatOpen()) {
    return this.COMPACT_CHAT_HEIGHT;
  }

  return 0;

}

Interface.prototype.toggleChat = function() {

  /*
   * Interface.toggleChat
   * Drops the chatbox below the screen on the compact layout (shrinking the screen), or hides it
   */

  let open = document.getElementById("game-wrapper").classList.toggle("compact-chat-open");

  document.getElementById("toggle-chat-button").setAttribute("aria-pressed", open);

  // The screen has to rescale to the space the chatbox now takes or gives back
  this.handleResize();

}

Interface.prototype.getRequiredScreenHeight = function() {

  /*
   * Interface.getRequiredScreenHeight
   * Returns the height the gamescreen and hotkey bar need above the chatbox
   */

  // A dynamic gamescreen always scales down to its minimum height
  if(this.getSelectedResolution() === null) {
    return this.SCREEN_HEIGHT_MIN + this.getHotkeyBarHeight();
  }

  // A fixed resolution does not scale down and needs its full height
  return (this.SCREEN_HEIGHT_MIN * this.getResolutionScale()) + this.getHotkeyBarHeight();

}

Interface.prototype.handleResize = function(event) {

  /*
   * Interface.handleResize
   * Closes windows in the column if the window is resized
   */

  // The chatbox may no longer fit above a gamescreen of this size
  this.chatResizer.clamp();

  // Get and set the resolution scale
  gameClient.renderer.screen.setScale(this.getResolutionScale());

  // We should update the wrapper size explicitly too
  let { width, height } = gameClient.renderer.screen.canvas.getBoundingClientRect();

  document.getElementById("canvas-id").style.width = `${Math.round(width)}px`;
  document.getElementById("canvas-id").style.height = `${Math.round(height)}px`;

}

Interface.prototype.sendLogout = async function() {

  /*
   * Interface.sendLogout
   * Writes a logout request to the server
   */

  // Wait for the confirmation modal; abort unless the player confirmed
  let confirmed = await this.modalManager.open("confirm-modal");

  if(!confirmed) {
    return;
  }

  // Block no logout zones
  if(gameClient.player.getTile().isNoLogoutZone()) {
    return this.setCancelMessage("You may not logout here.");
  }

  gameClient.send(new LogoutPacket());

}

Interface.prototype.handleVisibiliyChange = function(event) {

  /*
   * Interface.handleVisibiliyChange
   * Callback fired when the window is hidden
   */

  // Must be connected to the gameserver
  if(!gameClient.networkManager.isConnected()) {
    return;
  }

  // Disable the keyboard when tabbing out: reset all active keys to prevent "hanging"
  gameClient.keyboard.setInactive();
  gameClient.renderer.handleVisibiliyChange(event);

}


Interface.prototype.handleWindowResize = function() {

  /*
   * Interface.handleWindowResize
   * Called when the browser window is resized
   */

  // When resizing we have to re-calculate the presets that fit within the window
  this.updateResolutionSlider();

  // Handle resizing of the gamescreen
  this.handleResize()

}

Interface.prototype.enableListeners = function() {

  /*
   * Interface.enableListeners
   * All configured event listeners for the DOM
   */

  // Visibility changes need to be handled
  window.addEventListener("visibilitychange", this.handleVisibiliyChange.bind(this));
  window.addEventListener("blur", this.handleVisibiliyChange.bind(this));

  // Callback before the window is unloaded to close the client and terminate the client gracefully
  if(false) {
    window.onbeforeunload = this.handleUnload.bind(this);
  }

  let onResize = this.handleWindowResize.bind(this);
  window.onresize = onResize;

  // Mobile browser chrome (the address bar) collapsing resizes the visual viewport
  // without firing window.resize, so the layout must follow that event too or it stays
  // stale until the next real window resize (which is why fullscreen "fixes" it)
  window.visualViewport.addEventListener("resize", onResize);

  // Going fullscreen is the one moment a browser will honour a landscape lock (Android)
  document.addEventListener("fullscreenchange", this.lockLandscape.bind(this));

  // Release the Escape key when fullscreen ends by any route (Esc-hold, F11, the OS)
  document.addEventListener("fullscreenchange", this.releaseEscapeOnExit.bind(this));

}

Interface.prototype.releaseEscapeOnExit = function() {

  /*
   * Interface.releaseEscapeOnExit
   * Hands the Escape key back to the browser once we are no longer fullscreen
   */

  if(document.fullscreenElement !== null) {
    return;
  }

  this.unlockEscapeKey();

}

Interface.prototype.lockLandscape = function() {

  /*
   * Interface.lockLandscape
   * Best-effort landscape lock on entering fullscreen; unsupported browsers (iOS) ignore it
   */

  if(document.fullscreenElement === null) {
    return;
  }

  if(screen.orientation === undefined || screen.orientation.lock === undefined) {
    return;
  }

  screen.orientation.lock("landscape").catch(function() {});

}

Interface.prototype.handleUnload = function(event) {

  /*
   * Interface.handleUnload
   * Stop immediate leaving and ask for browser confirmation
   */

  event.preventDefault()

}

Interface.prototype.setClientVersion = function(version) {

  /*
   * Interface.setClientVersion
   * Writes the version of the client to the DOM
   */

  document.getElementById("client-version").textContent = version;

}

export { Interface };
