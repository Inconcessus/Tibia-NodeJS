import { SEX } from "../player/sex.js";

const MINIMUM_ACCOUNT_LENGTH = 6;
const MAXIMUM_ACCOUNT_LENGTH = 64;
const MINIMUM_PASSWORD_LENGTH = 6;
const MAXIMUM_PASSWORD_LENGTH = 64;

const RequestValidator = function(worlds) {

  /*
   * Class RequestValidator
   * Validator for the payloads sent to the login server with one isValid<Path> method per request path
   */

  this.worlds = worlds;

}

RequestValidator.prototype.isValidCreateAccount = function(queryObject) {

  /*
   * RequestValidator.isValidCreateAccount
   * Returns true when the credential pair satisfies the credential rules that only apply to newly created accounts
   */

  return this.hasCredentials(queryObject)
    && this.hasValidAccountName(queryObject.account)
    && this.hasValidPassword(queryObject.password);

}

RequestValidator.prototype.isValidLogin = function(queryObject) {

  /*
   * RequestValidator.isValidLogin
   * Listing an account's characters requires a credential pair to authenticate
   */

  return this.hasCredentials(queryObject);

}

RequestValidator.prototype.isValidCreateCharacter = function(queryObject) {

  /*
   * RequestValidator.isValidCreateCharacter
   * A new character needs valid attributes and a credential pair to own it
   */

  return this.hasCharacterAttributes(queryObject) && this.hasCredentials(queryObject);

}

RequestValidator.prototype.isValidToken = function(queryObject) {

  /*
   * RequestValidator.isValidToken
   * A token is minted for a specific character owned by an authenticated account
   */

  return this.hasCharacterId(queryObject) && this.hasCredentials(queryObject);

}

RequestValidator.prototype.hasCredentials = function(queryObject) {

  /*
   * RequestValidator.hasCredentials
   * Returns true when both an account and a password are supplied within the maximum lengths
   */

  queryObject.account = this.getCredential(queryObject.account);
  queryObject.password = this.getCredential(queryObject.password);

  if(queryObject.account.length < MINIMUM_ACCOUNT_LENGTH || queryObject.account.length > MAXIMUM_ACCOUNT_LENGTH) {
    return false;
  }

  if(queryObject.password.length < MINIMUM_PASSWORD_LENGTH || queryObject.password.length > MAXIMUM_PASSWORD_LENGTH) {
    return false;
  }

  return true;

}

RequestValidator.prototype.getCredential = function(value) {

  /*
   * RequestValidator.getCredential
   * Returns a supplied credential, or the empty string for anything that is not one
   */

  if(typeof value !== "string") {
    return "";
  }

  return value;

}

RequestValidator.prototype.hasCharacterAttributes = function(queryObject) {

  /*
   * RequestValidator.hasCharacterAttributes
   * Returns true when the attributes of a new character are valid
   */

  queryObject.sex = Number(queryObject.sex);
  queryObject.world = Number(queryObject.world);

  return this.hasValidName(queryObject.name)
    && this.hasValidSex(queryObject.sex)
    && this.hasValidWorld(queryObject.world);

}

RequestValidator.prototype.hasCharacterId = function(queryObject) {

  /*
   * RequestValidator.hasCharacterId
   * A token request must identify the character by a positive integer
   */

  queryObject.character = Number(queryObject.character);

  return Number.isInteger(queryObject.character) && queryObject.character > 0;

}

RequestValidator.prototype.hasValidAccountName = function(account) {

  /*
   * RequestValidator.hasValidAccountName
   * Returns true when the account name is a single word within the length bounds that opens with a letter or a digit
   */

  const ACCOUNT_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9._@+-]*$/;

  if(account.length < MINIMUM_ACCOUNT_LENGTH || account.length > MAXIMUM_ACCOUNT_LENGTH) {
    return false;
  }

  return ACCOUNT_PATTERN.test(account);

}

RequestValidator.prototype.hasValidPassword = function(password) {

  /*
   * RequestValidator.hasValidPassword
   * A new password is bounded on both sides (min 8; max 64)
   */

  return password.length >= MINIMUM_PASSWORD_LENGTH && password.length <= MAXIMUM_PASSWORD_LENGTH;

}

RequestValidator.prototype.hasValidName = function(name) {

  /*
   * RequestValidator.hasValidName
   * Returns true when the name is one to three well-cased words within the length bounds
   */

  const MINIMUM_LENGTH = 3;
  const MAXIMUM_LENGTH = 20;
  const MAXIMUM_WORDS = 3;

  if(typeof name !== "string") {
    return false;
  }

  if(name.length < MINIMUM_LENGTH || name.length > MAXIMUM_LENGTH) {
    return false;
  }

  if(name.split(" ").length > MAXIMUM_WORDS) {
    return false;
  }

  return name.isWellCasedName();

}

RequestValidator.prototype.hasValidSex = function(sex) {

  /*
   * RequestValidator.hasValidSex
   * A created character may only be male or female; OTHER exists for data-declared characters
   */

  return sex === SEX.MALE || sex === SEX.FEMALE;

}

RequestValidator.prototype.hasValidWorld = function(world) {

  /*
   * RequestValidator.hasValidWorld
   * Returns true when the world is one of the configured worlds
   */

  return this.worlds.has(world);

}

export { RequestValidator };
