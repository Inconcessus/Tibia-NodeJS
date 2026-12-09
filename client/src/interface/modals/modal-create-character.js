import { Modal } from "./modal.js";

// A character name is one to three letter-only words joined by single spaces
// within these bounds. The login server enforces the same rule: these exist to
// explain the rejection before it happens
const MINIMUM_NAME_LENGTH = 3;
const MAXIMUM_NAME_LENGTH = 20;
const MAXIMUM_NAME_WORDS = 3;
const NAME_PATTERN = /^[\p{L}]+(?: [\p{L}]+)*$/u;
const INTERIOR_CAPITAL_PATTERN = /(?<=\p{L})\p{Lu}/u;

const CreateCharacterModal = function(element) {

  /*
   * Class CreateCharacterModal
   * Wrapper for the modal used to create a character on a configured realm
   */

  Modal.call(this, element);

  this.nameElement = this.getElement("#create-name");
  this.worldElement = this.getElement("#create-world");
  this.createElement = this.getElement("#create-real-character");
  this.worldTemplate = document.getElementById("world-choice-template");

  // A name that is being corrected drops its error message
  this.nameElement.addEventListener("input", this.handleFieldInput.bind(this));
  this.acceptLettersOnly("#create-name");

}

CreateCharacterModal.prototype = Object.create(Modal.prototype);
CreateCharacterModal.prototype.constructor = CreateCharacterModal;

CreateCharacterModal.prototype.handleOpen = function(json) {

  /*
   * CreateCharacterModal.handleOpen
   * Populates the configured realms whenever the modal is opened
   */

  // An error from an earlier attempt is stale
  this.setFieldValidity(this.nameElement, true);

  let nodes = new Array();

  // Add a component for each realm
  for(let realm of json.realms) {

    let label = this.worldTemplate.content.firstElementChild.cloneNode(true);
    let input = label.querySelector("input[name='create-world']");
    let name = label.querySelector(".world-name-text");
    let details = label.querySelector(".world-details");
    let recommended = label.querySelector(".world-recommended");
    let realmDetails = [realm.location, realm.status].filter(Boolean).join(" - ");

    input.value = realm.id;
    name.textContent = realm.name;
    details.textContent = realmDetails;
    recommended.hidden = !realm.recommended;

    nodes.push(label);

  }

  this.worldElement.replaceChildren(...nodes);
  this.worldElement.classList.toggle("world-empty", nodes.length === 0);

  // Make an empty configuration explicit and prevent an invalid submission
  if(nodes.length === 0) {
    this.worldElement.textContent = "No realms available";
  }

  let firstWorld = this.worldElement.querySelector("input[name='create-world']");

  if(firstWorld !== null) {
    firstWorld.checked = true;
  }

  this.createElement.disabled = json.realms.length === 0;

}

CreateCharacterModal.prototype.getCheckedValue = function(name) {

  /*
   * CreateCharacterModal.getCheckedValue
   * Returns the value of the checked radio button in a group, or an empty string when the player
   * has not picked one: querySelector answers null for a group with nothing checked
   */

  let checked = this.getElement(`input[name='${name}']:checked`);

  if(checked === null) {
    return "";
  }

  return checked.value;

}

CreateCharacterModal.prototype.handleConfirm = function() {

  /*
   * CreateCharacterModal.handleConfirm
   * Callback fired when confirm action is pressed
   */

  // Trimmed because a name is stored recased and never with surrounding spaces
  let name = this.nameElement.value.trim();

  // Keep the modal open and point at the name
  if(!this.setFieldValidity(this.nameElement, this.__isValidName(name))) {
    return false;
  }

  // The name is sent as it was typed: lowercasing it here would hide the casing
  // from the server, which applies the same rule before recasing it for storage
  let options = new Object({
    "name": name,
    "sex": this.getCheckedValue("create-sex"),
    "world": this.getCheckedValue("create-world")
  });

  // The account that will own the character is the one entered on the login screen
  let credentials = gameClient.interface.loginInterface.getAccountDetails();

  gameClient.networkManager.loginSystem.createCharacter(Object.assign(options, credentials));

  return true;

}

CreateCharacterModal.prototype.__isValidName = function(name) {

  /*
   * CreateCharacterModal.__isValidName
   * Returns true if the name is within bounds and at most three words capitalized on their first letter
   */

  if(name.length < MINIMUM_NAME_LENGTH || name.length > MAXIMUM_NAME_LENGTH) {
    return false;
  }

  if(name.split(" ").length > MAXIMUM_NAME_WORDS) {
    return false;
  }

  // A capital may only open a word: recasing for storage would flatten any other
  // capital, so "GorumTheDwarf" is rejected instead of stored as "Gorumthedwarf"
  if(INTERIOR_CAPITAL_PATTERN.test(name)) {
    return false;
  }

  return NAME_PATTERN.test(name);

}

export { CreateCharacterModal };
