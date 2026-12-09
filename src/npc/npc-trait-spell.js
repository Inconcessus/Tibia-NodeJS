import CONST from "#const/constants.json" with { "type": "json" };

const SpellTeacher = function() {

  /*
   * SpellTeacher
   * Provides shared NPC spell-teaching behaviour
   */

}

SpellTeacher.prototype.learnSpellEligible = function(player, spellOffer) {

  /*
   * SpellTeacher.learnSpellEligible
   * Returns whether the player may learn the offered spell
   */

  return spellOffer.vocations.includes(player.getVocation().getBaseVocation());

}

SpellTeacher.prototype.learnSpellUnavailable = function(player, spellOffer) {

  /*
   * SpellTeacher.learnSpellUnavailable
   * Returns the response used when a spell is unavailable
   */

  return null;

}

SpellTeacher.prototype.learnSpellOffer = function(player, spellOffer) {

  /*
   * SpellTeacher.learnSpellOffer
   * Returns the spell purchase question
   */

  return `Do you want to buy the spell '${spellOffer.name}' for ${spellOffer.price} gold?`;

}

SpellTeacher.prototype.learnSpellDecline = function(player, spellOffer) {

  /*
   * SpellTeacher.learnSpellDecline
   * Returns the response used when a spell purchase is declined
   */

  return "Maybe next time.";

}

SpellTeacher.prototype.learnSpellAlreadyKnown = function(player, spellOffer) {

  /*
   * SpellTeacher.learnSpellAlreadyKnown
   * Returns the response used when the spell is already known
   */

  return "You already know how to cast this spell.";

}

SpellTeacher.prototype.learnSpellNoMagicLevel = function(player, spellOffer) {

  /*
   * SpellTeacher.learnSpellNoMagicLevel
   * Returns the response used when the player's magic level is too low
   */

  return `You need magic level ${spellOffer.magicLevel} to learn this spell.`;

}

SpellTeacher.prototype.learnSpellNoMoney = function(player, spellOffer) {

  /*
   * SpellTeacher.learnSpellNoMoney
   * Returns the response used when the player cannot afford a spell
   */

  return "Return when you have enough gold.";

}

SpellTeacher.prototype.learnSpellSuccess = function(player, spellOffer) {

  /*
   * SpellTeacher.learnSpellSuccess
   * Returns the response used after teaching a spell
   */

  return "Here you are. Look in your spellbook for the pronunciation of this spell.";

}

SpellTeacher.prototype.learnSpellState = function*({ player, spellOffer }) {

  /*
   * SpellTeacher.learnSpellState
   * Confirms a spell purchase, validates it, charges it, and teaches the spell
   */

  // Not eligible: NPC may say something
  if(!this.learnSpellEligible(player, spellOffer)) {

    let unavailable = this.learnSpellUnavailable(player, spellOffer);

    if(unavailable !== null) {
      this.say(unavailable);
    }

    return this.baseState;

  }

  // Proceed with the offer
  this.say(this.learnSpellOffer(player, spellOffer));

  // Decline
  if(!this.isConfirmation(yield)) {
    this.say(this.learnSpellDecline(player, spellOffer));
    return this.baseState;
  }

  // Already learned
  if(player.spellbook.hasSpell(spellOffer.id)) {
    this.say(this.learnSpellAlreadyKnown(player, spellOffer));
    return this.baseState;
  }

  // Not high enough magic level: spells are gated by magic level, not character level (Tibia 7.4)
  if(player.getMagicLevel() < spellOffer.magicLevel) {
    this.say(this.learnSpellNoMagicLevel(player, spellOffer));
    return this.baseState;
  }

  // No money
  if(!gameServer.world.exchangeSystem.takeGold(player, spellOffer.price)) {
    this.say(this.learnSpellNoMoney(player, spellOffer));
    return this.baseState;
  }

  // Learn it
  player.spellbook.addSpell(spellOffer.id);
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
  this.say(this.learnSpellSuccess(player, spellOffer));

  return this.baseState;

}

export { SpellTeacher };
