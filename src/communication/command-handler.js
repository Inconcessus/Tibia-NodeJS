import COMMANDS, { PREFIX } from "#data/commands/definitions.js";

const CommandHandler = function() {

  /*
   * Class CommandHandler
   * Dispatches the chat commands available to staff to their handlers, enforcing the minimum role
   * that each command declares in its definition
   */

  // The command catalog mapping each command to its minimum role and handler
  this.commands = COMMANDS;

}

CommandHandler.prototype.isCommand = function(message) {

  /*
   * CommandHandler.isCommand
   * Returns true when a chat message opens with the command prefix and should be routed here
   */

  return message.startsWith(PREFIX);

}

CommandHandler.prototype.handle = function(player, message) {

  /*
   * CommandHandler.handle
   * Executes a chat message that has already been identified as a command. The role a command
   * declares is the only thing that gates it: one declaring no role at all is open to everybody
   */

  if(!this.isCommand(message)) {
    return;
  }

  // Drop the prefix and excess whitespace to isolate the command and its arguments
  let parts = message.split(" ").filter(part => part !== "");
  let command = parts[0].slice(PREFIX.length).toLowerCase();

  if(!this.commands.has(command)) {
    return player.sendCancelMessage(`The command ${PREFIX}${command} does not exist.`);
  }

  let definition = this.commands.get(command);

  // A command that outranks the player is hidden and reported as non-existent
  if(player.getRole() < definition.role) {
    return player.sendCancelMessage(`The command ${PREFIX}${command} does not exist.`);
  }

  return definition.handler(player, parts.slice(1));

}

export { CommandHandler };
