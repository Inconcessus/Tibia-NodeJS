import { Channel } from "./channel.js";
import { ConsoleChannel } from "./channel-console.js";
import { Message } from "./message.js";
import { GlobalChannel } from "./channel-global.js";
import { PrivateChannel } from "./channel-private.js";
import { ChannelLeavePacket, ChannelJoinPacket } from "../network/protocol.js";
import { CharacterMessage } from "./message-character.js";
import { Draggable } from "../interface/draggable.js";

const ChannelManager = function() {

  /*
   * Class ChannelManager
   * Container that manages all the incoming chat channels and messages
   */

  this.channels = new Map();

  // Keep track of the currently active DOM element
  this.activeChannel = null;

  // Element for the text input and the button that locks it (Enter does the same)
  this.inputElement = document.getElementById("chat-input");
  this.inputElement.disabled = true;
  this.lockElement = document.getElementById("chat-lock");

  // Button that toggles how loudly the player speaks in the default channel.
  // Defaults to "say" (matching the static button label); the constants are not
  // loaded yet at construction time so the numeric value is resolved lazily.
  this.loudnessElement = document.getElementById("chat-loudness");
  this.loudness = null;

  // Default channel is always open
  this.addChannel(new Channel(0, "Default"));
  this.initEventListeners();

}

ChannelManager.prototype.getLoudness = function() {

  /*
   * ChannelManager.getLoudness
   * Returns the current speech volume, defaulting to "say" on first use
   */

  if(this.loudness === null) {
    this.loudness = CONST.LOUDNESS.SAY;
  }

  return this.loudness;

}

ChannelManager.prototype.updateLoudnessLabel = function() {

  /*
   * ChannelManager.updateLoudnessLabel
   * Reflects the current speech volume on the toggle button
   */

  const LABELS = {
    [ CONST.LOUDNESS.WHISPER ]: "\u{1F508}",
    [ CONST.LOUDNESS.SAY ]: "\u{1F509}",
    [ CONST.LOUDNESS.YELL ]: "\u{1F50A}",
  };

  this.loudnessElement.textContent = LABELS[this.loudness];

}

ChannelManager.prototype.cycleLoudness = function() {

  /*
   * ChannelManager.cycleLoudness
   * Cycles the speech volume through whisper, say, and yell
   */

  // Three loudness levels: whisper (0), say (1), yell (2)
  this.loudness = (this.getLoudness() + 1) % 3;

  this.updateLoudnessLabel();

}

ChannelManager.prototype.handleReturn = function() {

  /*
   * ChannelManager.handleReturn
   * Handles the return key being pressed
   */

  // If not focusing on the chat input element
  if(document.activeElement !== this.inputElement) {
    return this.toggleInputLock();
  }

  // If the input is empty: lock it
  if(document.activeElement.value === "") {
    return this.toggleInputLock();
  }

  // Write the message to the server
  return this.handleMessageSend();

}

ChannelManager.prototype.canDrag = function(event) {

  /*
   * ChannelManager.canDrag
   * Every channel tab is draggable; a plain tap still selects it
   */

  return true;

}

ChannelManager.prototype.startDrag = function(handle) {

  /*
   * ChannelManager.startDrag
   * Picks up a channel tab for reordering
   */

  // Ghost the tab and stop it hit-testing so the tab below is exposed
  handle.style.opacity = 0.25;
  handle.style.pointerEvents = "none";

  return handle;

}

ChannelManager.prototype.moveDrag = function(dragElement, event, below) {

  /*
   * ChannelManager.moveDrag
   * Reorders the dragged tab among its siblings beneath the pointer
   */

  if(below === null) {
    return;
  }

  let container = document.getElementById("chat-header-container");

  // Past the last tab: append to the end of the header
  if(below === container) {
    return container.appendChild(dragElement);
  }

  let tab = below.closest(".chat-title");

  if(tab === null || tab === dragElement) {
    return;
  }

  // Insert before or after based on which half of the tab the pointer is over
  let { left, width } = tab.getBoundingClientRect();
  let midpoint = left + (width / 2);

  if(event.clientX < midpoint) {
    if(dragElement !== tab.previousSibling) {
      tab.parentNode.insertBefore(dragElement, tab);
    }
  } else {
    if(dragElement !== tab.nextSibling) {
      tab.parentNode.insertBefore(dragElement, tab.nextSibling);
    }
  }

}

ChannelManager.prototype.endDrag = function(dragElement) {

  /*
   * ChannelManager.endDrag
   * Restores a tab after a reorder drag
   */

  dragElement.style.opacity = 1;
  dragElement.style.pointerEvents = "";

}

ChannelManager.prototype.dragElement = function(element) {

  /*
   * ChannelManager.dragElement
   * Makes a channel tab reorderable by dragging
   */

  new Draggable(element, this);

}

ChannelManager.prototype.initEventListeners = function() {

  /*
   * ChannelManager.initEventListeners
   * Initializes the event listeners
   */

  // Add listeners to left and right buttons for the channels
  document.getElementById("left-channel").addEventListener("click", this.handleChannelIncrement.bind(this, -1));
  document.getElementById("right-channel").addEventListener("click", this.handleChannelIncrement.bind(this, 1));
  document.getElementById("send-chat-message").addEventListener("click", this.handleMessageSend.bind(this));

  // Toggle button to cycle whisper/say/yell
  this.loudnessElement.addEventListener("click", this.cycleLoudness.bind(this));

  // Lock button: the tablet equivalent of pressing Enter to unlock the input
  this.lockElement.addEventListener("click", this.toggleInputLock.bind(this));

}

ChannelManager.prototype.toggleInputLock = function() {

  /*
   * ChannelManager.toggleInputLock
   * Opens and closes the input element
   */

  // Toggle disabled
  this.inputElement.disabled = !this.inputElement.disabled;

  if(!this.inputElement.disabled) {
    this.inputElement.placeholder = "Press enter to lock";
    this.inputElement.focus();
  } else {
    this.inputElement.placeholder = "Press enter to unlock";
    this.inputElement.blur();
  }

  this.updateLockLabel();

}

ChannelManager.prototype.updateLockLabel = function() {

  /*
   * ChannelManager.updateLockLabel
   * Reflects whether the chat input is locked on the toggle button
   */

  if(this.inputElement.disabled) {
    this.lockElement.textContent = "\u{1F512}";
  } else {
    this.lockElement.textContent = "\u{1F513}";
  }

}

ChannelManager.prototype.addMessage = function(id, message) {

  /*
   * ChannelManager.addMessage
   * Adds a message class to the channel with {id}
   */

  let channel = this.getChannel(id);

  if(channel === null) {
    return;
  }

  // Add
  channel.addMessage(message);

  // Not active: set title to orange
  if(this.activeChannel !== channel.getElement()) {
    return channel.setColor("orange");
  } else {
    return this.renderChatbox(this.getActiveChannel());
  }

}

ChannelManager.prototype.scrollToBottom = function() {

  /*
   * ChannelManager.scrollToBottom
   * Scrolls to the bottom of the game text area
   */

  document.getElementById("chat-text-area").scrollTop = document.getElementById("chat-text-area").scrollHeight;

}

ChannelManager.prototype.addChannel = function(channel) {

  /*
   * ChannelManager.addChannel
   * Adds a channel
   */

  // Already exists
  if(this.channels.has(channel.getId())) {
    return;
  }

  // Add to javascript map
  this.channels.set(channel.getId(), channel);

  // DOM manipulation
  document.getElementById("chat-header-container").appendChild(channel.getElement());

  // Always set a new channel as active
  this.setActiveChannelElement(channel.getElement());

  // Enable dragging
  this.dragElement(channel.getElement());

}

ChannelManager.prototype.handleOpenChannel = function(packet) {

  /*
   * ChannelManager.handleOpenChannel
   * Callback fired when a channel open packet is received
   */

  this.addChannel(new GlobalChannel(packet.id, packet.name));

}

ChannelManager.prototype.scrollToActiveElement = function() {

  /*
   * ChannelManager.scrollToActiveElement
   * Scrolls the parent element to the start of the channel header
   */

  // Relative to parent
  let parentElement = this.activeChannel.parentElement;
  let elementLeft = this.activeChannel.getBoundingClientRect().left;
  let parentLeft =  parentElement.getBoundingClientRect().left;

  parentElement.scrollLeft = elementLeft + parentLeft + parentElement.scrollLeft;

}

ChannelManager.prototype.setActiveChannelElement = function(element) {

  /*
   * ChannelManager.setActiveChannelElement
   * Sets the active channel element in the header
   */

  // Remove from previous tab
  if(this.activeChannel !== null) {
    this.activeChannel.classList.remove("selected");
  }

  // Set new tab active
  this.activeChannel = element;  
  this.activeChannel.classList.add("selected");
  this.scrollToActiveElement();

  // Select the active element
  this.renderChatbox(this.getActiveChannel());

  // Immediately focus on the text area
  if(!this.inputElement.disabled) {
    this.inputElement.focus();
  }

}

ChannelManager.prototype.addPrivateMessageSelf = function(name, message) {

  /*
   * ChannelManager.addPrivateMessageSelf
   * Adds private myself in light blue written by self
   */

  this.addMessage(name, new CharacterMessage(message, 0, gameClient.player.getName(), CONST.COLOR.MAYABLUE));

}

ChannelManager.prototype.addPrivateMessage = function(packet) {

  /*
   * ChannelManager.addPrivateMessage
   * Handles an incoming private message and directs it to the proper channel
   */

  // Try to get the channel
  let channel = this.getChannel(packet.name);

  // If it does not exist write to default instead
  if(channel === null) {
    channel = this.getChannel(CONST.CHANNEL.DEFAULT);
    gameClient.interface.notificationManager.setPrivateMessage(`${packet.name}:\n${packet.message}`, CONST.COLOR.SKYBLUE);
  }

  this.addMessage(channel.getId(), new CharacterMessage(packet.message, 0, packet.name, CONST.COLOR.SKYBLUE));

}

ChannelManager.prototype.addDefaultMessage = function(message) {

  /*
   * ChannelManager.addDefaultMessage
   * Adds a message to the default channel
   */

  this.addMessage(CONST.CHANNEL.DEFAULT, new Message(message, CONST.COLOR.YELLOW));

}

ChannelManager.prototype.addConsoleMessage = function(message) {

  /*
   * ChannelManager.addConsoleMessage
   * Adds a message to the console channel
   */

  this.addMessage(CONST.CHANNEL.CONSOLE, new Message(message, CONST.COLOR.WHITE));

}

ChannelManager.prototype.addCombatMessage = function(packet, source, target) {

  /*
   * ChannelManager.addCombatMessage
   * Formats a combat event through the console channel and adds it when relevant to this player
   */

  let channel = this.getChannel(CONST.CHANNEL.CONSOLE);

  if(!(channel instanceof ConsoleChannel)) {
    return;
  }

  let message = channel.formatCombatEvent(packet, gameClient.player.getId(), source, target);

  if(message !== null) {
    this.addConsoleMessage(message);
  }

}

ChannelManager.prototype.renderChatbox = function(channel) {

  /*
   * ChannelManager.renderChatbox
   * Renders the chatbox with messages from the channel
   */

  // When opened always set title to white
  channel.setColor("white");

  // Get the chatbox element from the DOM
  let chatbox = document.getElementById("chat-text-area");

  // The channel is empty
  if(channel.isEmpty()) {
    chatbox.classList.add("chat-center");
    return chatbox.textContent = channel.getEmptyMessage();
  }

  chatbox.classList.remove("chat-center");

  // Add all the content to the element
  chatbox.replaceChildren(...channel.getMessages());

  // Scroll to the bottom
  this.scrollToBottom();

}

ChannelManager.prototype.requestJoinChannel = function(id) {

  /*
   * ChannelManager.requestJoinChannel
   * Handles the joining of public channel
   */

  // Write the join request to the gameserver
  gameClient.send(new ChannelJoinPacket(id));

}

ChannelManager.prototype.closeChannel = function(element) {

  /*
   * ChannelManager.closeChannel
   * Deletes a channel by channel reference
   */

  // Get the channel belonging to the element
  let channel = this.getChannelFromElement(element);
  let id = channel.getId();

  // Impossible to close
  if(id === CONST.CHANNEL.DEFAULT) {
    return gameClient.interface.setCancelMessage("The Default channel cannot be closed.");
  }

  // Clean up the manager
  this.channels.delete(id);
  this.handleChannelIncrement(-1);

  // Eliminate from DOM
  element.remove();

  // Global channels need server to be informed
  if(channel instanceof GlobalChannel) {
    return gameClient.send(new ChannelLeavePacket(id));
  }

}

ChannelManager.prototype.closeCurrentChannel = function() {

  /*
   * ChannelManager.closeCurrentChannel
   * Closes the currently selected and active channel
   */

  return this.closeChannel(this.activeChannel);

}

ChannelManager.prototype.handleChannelIncrement = function(increment) {

  /*
   * ChannelManager.handleChannelIncrement
   * Increments or decrements the active channel through the dom
   */

  // Skip between adjacent siblings forwards and backwards
  if(increment === 1) {
    if(this.activeChannel.nextElementSibling === null) {
      this.setActiveChannelElement(this.activeChannel.parentElement.firstElementChild);
    } else {
      this.setActiveChannelElement(this.activeChannel.nextElementSibling);
    }
  } else {
    if(this.activeChannel.previousElementSibling === null) {
      this.setActiveChannelElement(this.activeChannel.parentElement.lastElementChild);
    } else {
      this.setActiveChannelElement(this.activeChannel.previousElementSibling);
    }
  }

}

ChannelManager.prototype.getChannelFromElement = function(element) {

  /*
   * ChannelManager.getChannelFromElement
   * Returns the channel from a specific element
   */

  if(Boolean(element.getAttribute("data-private"))) {
    return this.getChannel(element.getAttribute("data-index"));
  }

  return this.getChannel(Number(element.getAttribute("data-index")));

}

ChannelManager.prototype.getActiveChannel = function() {

  /*
   * ChannelManager.getActiveChannel
   * Returns a reference to the currently active channel
   */

  return this.getChannelFromElement(this.activeChannel);

}

ChannelManager.prototype.getChannel = function(id) {

  /*
   * ChannelManager.getChannel
   * Returns the private channel with another player
   */

  // Does not exist
  if(!this.channels.has(id)) {
    return null;
  }

  return this.channels.get(id);

}

ChannelManager.prototype.handleMessageSend = function() {

  /*
   * ChannelManager.handleMessageSend
   * Handles writing of chat message to server
   */

  // Read the input from the DOM and eliminate white spaces
  let message = this.inputElement.value.trim();

  // String length is empty, nothing to do!
  if(message.length === 0) {
    return;
  }

  // Reset the value to nothing
  this.inputElement.value = "";

  // Limit
  if(message.length > 100) {
    return;
  }

  let channel = this.getActiveChannel();

  // Add text to own channel
  if(channel instanceof PrivateChannel) {
    this.addPrivateMessageSelf(channel.getName(), message);
  }

  // Write to the currently active channel: the server intercepts messages that are spell words.
  // The loudness only affects the default channel; other channel types ignore it.
  channel.send(message, this.getLoudness());


}

ChannelManager.prototype.clearCurrentChannel = function() {

  /*
   * ChannelManager.clearCurrentChannel
   * Clears all messages from the currently selected channel
   */

  let channel = this.getActiveChannel();
  channel.clear();

  this.renderChatbox(channel);

}

export { ChannelManager };
