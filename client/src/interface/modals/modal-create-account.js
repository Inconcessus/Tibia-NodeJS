import { Modal } from "./modal.js";

// Account names open with a letter or a digit and may carry the punctuation an
// e-mail address is built from, within these bounds; passwords are free-form but
// bounded on both sides. The login server enforces the same rules when an
// account is created: these exist to explain the rejection before it happens
const MINIMUM_ACCOUNT_LENGTH = 6;
const MAXIMUM_ACCOUNT_LENGTH = 64;
const MINIMUM_PASSWORD_LENGTH = 8;
const MAXIMUM_PASSWORD_LENGTH = 64;
const ACCOUNT_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9._@+-]*$/;

const CreateAccountModal = function(element) {

  /*
   * Class CreateAccountModal
   * Modal that pops up to ask for a confirmation and apply a callback if succesful
   */

  // Inherit from modal
  Modal.call(this, element);

  this.accountElement = this.getElement("#create-username");
  this.passwordElement = this.getElement("#create-password");

  // A field that is being corrected drops its error message
  this.accountElement.addEventListener("input", this.handleFieldInput.bind(this));
  this.passwordElement.addEventListener("input", this.handleFieldInput.bind(this));

  // Confirm through a real form submission so the browser offers to save the new credential
  this.getElement("#create-account-form").addEventListener("submit", this.handleSubmit.bind(this));

}

CreateAccountModal.prototype = Object.create(Modal.prototype);
CreateAccountModal.prototype.constructor = CreateAccountModal;

CreateAccountModal.prototype.handleSubmit = function(event) {

  /*
   * CreateAccountModal.handleSubmit
   * Confirms the account through the form submit event: the submission itself is what lets the browser save the credential
   */

  // Stay a single page; the submit gesture is all the password manager needs
  event.preventDefault();

  let result = this.handleConfirm();

  if(result) {
    gameClient.interface.modalManager.closeCurrentModal(result);
  }

}

CreateAccountModal.prototype.handleOpen = function() {

  /*
   * CreateAccountModal.handleOpen
   * Opens the modal on a clean form: an error from an earlier attempt is stale
   */

  this.setFieldValidity(this.accountElement, true);
  this.setFieldValidity(this.passwordElement, true);

}

CreateAccountModal.prototype.handleConfirm = function() {

  /*
   * CreateAccountModal.handleConfirm
   * Callback fired when confirm action is pressed
   */

  // Both are trimmed because the login screen trims what it sends: a password
  // with surrounding whitespace could never be used to log in again
  let options = new Object({
    "account": this.accountElement.value.trim(),
    "password": this.passwordElement.value.trim()
  });

  // Keep the modal open and point at the offending fields
  if(!this.__isValidSubmission(options)) {
    return false;
  }

  gameClient.networkManager.loginSystem.createAccount(options);
  return true;

}

CreateAccountModal.prototype.__isValidSubmission = function(options) {

  /*
   * CreateAccountModal.__isValidSubmission
   * Marks both fields and returns true if the submission is valid, always evaluating both
   */

  let hasAccount = this.setFieldValidity(this.accountElement, this.__isValidAccount(options.account));
  let hasPassword = this.setFieldValidity(this.passwordElement, this.__isValidPassword(options.password));

  return hasAccount && hasPassword;

}

CreateAccountModal.prototype.__isValidAccount = function(account) {

  /*
   * CreateAccountModal.__isValidAccount
   * Returns true if the account name is within bounds and shaped like one
   */

  if(account.length < MINIMUM_ACCOUNT_LENGTH || account.length > MAXIMUM_ACCOUNT_LENGTH) {
    return false;
  }

  return ACCOUNT_PATTERN.test(account);

}

CreateAccountModal.prototype.__isValidPassword = function(password) {

  /*
   * CreateAccountModal.__isValidPassword
   * Returns true if the password is within bounds
   */

  return password.length >= MINIMUM_PASSWORD_LENGTH && password.length <= MAXIMUM_PASSWORD_LENGTH;

}

export { CreateAccountModal };
