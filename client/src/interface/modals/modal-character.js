import { Modal } from "./modal.js";

const CharacterModal = function(element) {

  /*
   * Class CharacterModal
   * Wrapper for the modal that shows the list of available characters in the login screen 
   */

  // Inherit from modal
  Modal.call(this, element);

  this.characterElement = this.getElement("#character-select");
  this.expirationElement = this.getElement("#premium-expiration");
  this.statusElement = this.getElement("#account-status");
  this.upgradeElement = this.getElement("#premium-upgrade");

  // Selectable through double click
  this.characterElement.ondblclick = this.handleDoubleClick.bind(this);

}

CharacterModal.prototype = Object.create(Modal.prototype);
CharacterModal.prototype.constructor = CharacterModal;

CharacterModal.prototype.handleConfirm = function() {

  /*
   * CharacterModal.handleConfirm
   * Callback fired when confirm action is pressed
   */

  if(this.characterElement.value === "") {
    return false;
  }

  return true;

}

CharacterModal.prototype.handleDoubleClick = function() {

  /*
   * CharacterModal.handleDoubleClick
   * Returns the currently selected default channel
   */

  if(this.characterElement.value === "") {
    return;
  }

  // Simulate a confirm click
  gameClient.interface.loginInterface.enterGame();

}

CharacterModal.prototype.handleOpen = function(json) {

  /*
   * CharacterModal.handleOpen
   * Callback fired when the modal is opened
   */

  let nodes = new Array();
  let characters = Array.from(json.characters).sort(function(a, b) {
    return a.name.localeCompare(b.name);
  });

  for(let { id, world, name, online } of characters) {

    let option = document.createElement("option");
    option.value = id;
    // Keep the world beside the id so the connect flow can name the destination
    option.dataset.world = world;
    // Names and world names arrive already correctly cased from the server: show them
    // verbatim. capitalize() would lowercase the tail (e.g. "Tommy the Destroyer").
    option.append(`${name} (`, this.createWorldElement(world, online), ")");

    nodes.push(option);

  }

  this.characterElement.replaceChildren(...nodes);
  this.characterElement.selectedIndex = 0;

  // Show whether the account has premium and make its expiration visible below the status
  this.statusElement.textContent = json.premium ? "Golden Account" : "Free Account";
  this.statusElement.title = this.getPremiumTitle(json);
  this.statusElement.classList.toggle("premium", json.premium);
  this.statusElement.classList.toggle("free", !json.premium);

  if(json.premium) {
    this.expirationElement.textContent = this.getPremiumTimeRemaining(json.premiumUntil);
    this.expirationElement.title = `Expires at ${this.toISOTimestamp(json.premiumUntil)}`;
  } else {
    this.expirationElement.title = "";
  }

  this.expirationElement.hidden = !json.premium;
  this.upgradeElement.hidden = json.premium;

}

CharacterModal.prototype.getPremiumTimeRemaining = function(premiumUntil) {

  /*
   * CharacterModal.getPremiumTimeRemaining
   * Returns the premium time left in days, switching to hours for the final day
   */

  let expiration = new Date(`${premiumUntil.replace(" ", "T")}Z`);

  if(Number.isNaN(expiration.getTime())) {
    return premiumUntil;
  }

  let remaining = expiration.getTime() - Date.now();

  if(remaining <= 0) {
    return "Expired";
  }

  let hour = 60 * 60 * 1E3;
  let day = 24 * hour;

  if(remaining < day) {
    let hours = Math.ceil(remaining / hour);
    return `${hours} ${hours === 1 ? "hour" : "hours"} remaining`;
  }

  let days = Math.ceil(remaining / day);

  return `${days} ${days === 1 ? "day" : "days"} remaining`;

}

CharacterModal.prototype.createWorldElement = function(world, online) {

  /*
   * CharacterModal.createWorldElement
   * Returns the world beside a character, colored by the health the login server reports for it
   */

  let element = document.createElement("span");

  element.textContent = world;
  element.title = this.getWorldTitle(world, online);
  element.classList.toggle("world-online", online);
  element.classList.toggle("world-offline", !online);

  return element;

}

CharacterModal.prototype.getWorldTitle = function(world, online) {

  /*
   * CharacterModal.getWorldTitle
   * Returns why a world is shown as healthy or not
   */

  if(!online) {
    return `${world} is not answering the login server.`;
  }

  return `${world} is online.`;

}

CharacterModal.prototype.getPremiumTitle = function(json) {

  /*
   * CharacterModal.getPremiumTitle
   * Returns the account detail stating when premium expires or prompting a free account to upgrade
   */

  if(!json.premium || !json.premiumUntil) {
    return "Upgrade to access additional premium features!";
  }

  return `You have access to additional premium features!`;

}

CharacterModal.prototype.toISOTimestamp = function(premiumUntil) {

  /*
   * CharacterModal.toISOTimestamp
   * Converts the sqlite UTC timestamp ("YYYY-MM-DD HH:MM:SS") to an ISO 8601 string
   */

  // The timestamp is UTC without a marker: make it explicit before parsing
  let date = new Date(`${premiumUntil.replace(" ", "T")}Z`);

  // Fall back to the raw string if the timestamp could not be parsed
  if(Number.isNaN(date.getTime())) {
    return premiumUntil;
  }

  return date.toISOString().replace(/\.\d{3}Z$/, "Z");

}

export { CharacterModal };
