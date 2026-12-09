const LoginInterface = function() {

  /*
   * Class LoginInterface
   * Wrapper for the login interface before the gameworld is loaded
   */

  // The load asset button & delegator
  document.getElementById("enter-game").addEventListener("click", this.getAccountCharacters.bind(this));
  document.getElementById("select-character").addEventListener("click", this.enterGame.bind(this));
  document.getElementById("create-character").addEventListener("click", this.openCreateCharacter.bind(this));

  // Prefill the saved account name when the player chose to be remembered
  this.restoreAccount();

}

LoginInterface.prototype.restoreAccount = function() {

  /*
   * LoginInterface.restoreAccount
   * Prefills the saved account name and ticks the remember box when one is stored
   */

  let account = localStorage.getItem("account");

  if(account === null) {
    return;
  }

  document.getElementById("user-username").value = account;
  document.getElementById("remember-login").checked = true;

}

LoginInterface.prototype.rememberAccount = function() {

  /*
   * LoginInterface.rememberAccount
   * Stores or clears the account name for next time based on the remember box
   */

  if(document.getElementById("remember-login").checked) {
    localStorage.setItem("account", document.getElementById("user-username").value.trim());
  } else {
    localStorage.removeItem("account");
  }

}

LoginInterface.prototype.setAccountName = function(account) {

  /*
   * LoginInterface.setAccountName
   * Fills the login account field, e.g. with the name of a freshly created account
   */

  document.getElementById("user-username").value = account;

}

LoginInterface.prototype.getAccountCharacters = function() {

  /*
   * LoginInterface.getAccountCharacters
   * Remembers the account when asked, then requests the account's characters
   */

  this.rememberAccount();

  gameClient.networkManager.loginSystem.getAccount(this.getAccountDetails());

}

LoginInterface.prototype.openCreateCharacter = async function() {

  /*
   * LoginInterface.openCreateCharacter
   * Loads the configured realms before showing the character creation modal
   */

  let json = await gameClient.networkManager.loginSystem.getRealms();

  if(json === null) {
    return;
  }

  gameClient.interface.modalManager.open("create-character-modal", json);

}

LoginInterface.prototype.enterGame = function() {

  /*
   * LoginInterface.enterGame
   * Callback fired when the enter game button is clicked
   */

  let select = document.getElementById("character-select");

  // No character is selected
  if(select.value === "") {
    return;
  }

  let credentials = this.getAccountDetails();

  let options = new Object({
    "character": select.value,
    "world": select.options[select.selectedIndex].dataset.world
  });

  let requestOptions = Object.assign(options, credentials);

  // This tap is a user gesture: the one chance to go fullscreen on a phone, which
  gameClient.interface.enterFullscreenOnTouch();

  // Connect with the connection details
  gameClient.connect(requestOptions);
    
}   

LoginInterface.prototype.getAccountDetails = function() {
  
  /*
   * LoginInterface.getAccountDetails
   * Returns the account details from the DOM
   */

  return new Object({
    "account": document.getElementById("user-username").value.trim(),
    "password": document.getElementById("user-password").value.trim()
  });

}


LoginInterface.prototype.enableEnterGame = function() {

  /*
   * LoginInterface.enableEnterGame
   * Enables the enter game button if the sprites and data files are loaded
   */

  document.getElementById("enter-game").removeAttribute("disabled");

}

export { LoginInterface };
