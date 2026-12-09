import { Channel } from "./channel.js";

const ConsoleChannel = function(name, id) {

  /*
   * Class ConsoleChannel
   * Wrapper for channels from one character to another
   */

  // Inherits from channel
  Channel.call(this, name, id);

}

ConsoleChannel.prototype = Object.create(Channel.prototype);
ConsoleChannel.prototype.constructor = ConsoleChannel;

ConsoleChannel.prototype.send = function(message) {

  /*
   * ConsoleChannel.send
   * Attempts to write (and block) a message to the console channel
   */

  return gameClient.interface.setCancelMessage("The console channel cannot be written to.");

}

ConsoleChannel.prototype.formatCombatEvent = function(packet, playerId, sourceCreature, targetCreature) {

  /*
   * ConsoleChannel.formatCombatEvent
   * Formats a combat event from the local player's perspective as either a heal or an attack
   */

  if(packet.heal) {
    return this.formatHeal(packet, playerId, sourceCreature, targetCreature);
  }

  return this.formatAttack(packet, playerId, sourceCreature, targetCreature);

}

ConsoleChannel.prototype.formatHeal = function(packet, playerId, sourceCreature, targetCreature) {

  /*
   * ConsoleChannel.formatHeal
   * Formats a heal from the local player's perspective
   */

  // The local player is the one being healed
  if(packet.target === playerId) {

    // A heal the player worked on themselves (a potion, a self heal, life drain)
    if(packet.source === playerId) {
      return `You heal yourself for ${packet.value} health.`;
    }

    if(sourceCreature === null) {
      return `You are healed for ${packet.value} health.`;
    }

    return `You are healed by ${sourceCreature.getDescription()} for ${packet.value} health.`;

  }

  // Otherwise only the healer hears about it, and only for a heal they cast
  if(packet.controller !== playerId) {
    return null;
  }

  let target = "your target";

  if(targetCreature !== null) {
    target = targetCreature.getDescription();
  }

  return `You heal ${target} for ${packet.value} health.`;

}

ConsoleChannel.prototype.formatAttack = function(packet, playerId, sourceCreature, targetCreature) {

  /*
   * ConsoleChannel.formatAttack
   * Formats an attack from the local player's perspective
   */

  let target = "your target";

  if(targetCreature !== null) {
    target = targetCreature.getDescription();
  }

  if(packet.target === playerId) {

    if(packet.value === 0) {

      if(sourceCreature === null) {
        return "You block an attack.";
      } else {
        return `You block an attack by ${sourceCreature.getDescription()}.`;
      }

    }

    if(sourceCreature === null) {
      return `You lose ${packet.value} health.`;
    } else {
      return `You lose ${packet.value} health due to an attack by ${sourceCreature.getDescription()}.`;
    }

  }

  if(packet.controller !== playerId) {
    return null;
  }

  let isSummon = packet.source !== packet.controller;
  let summon = "summon";

  if(sourceCreature !== null) {
    summon = sourceCreature.getName();
  }

  if(packet.value === 0) {

    if(isSummon) {
      return `Your ${summon}'s attack is blocked by ${target}.`;
    } else {
      return `Your attack is blocked by ${target}.`;
    }

  }

  if(isSummon) {
    return `Your ${summon} deals ${packet.value} damage to ${target}.`;
  } else {
    return `You deal ${packet.value} damage to ${target}.`;
  }

}

export { ConsoleChannel };
