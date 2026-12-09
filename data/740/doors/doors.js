import { UNIQUE_ID } from "#data/unique/identifiers.js";
import { STORAGE as BANSHEE_STORAGE } from "#data/player-storage/quests/banshee.js";

import * as royalMailbox from "./definitions/royal-mailbox.js";
import * as dermotPresent from "./definitions/dermot-present.js";
import * as waldoPassage from "./definitions/waldo-passage.js";
import * as santaLetters from "./definitions/santa-letters.js";
import * as bansheeKiss from "./definitions/banshee-kiss.js";
import * as whiteRavenTomb from "./definitions/white-raven-tomb.js";
import * as magicHat from "./definitions/magic-hat.js";
import * as tombsMusicDoor from "./definitions/tombs-music-door.js";
import * as djinnEfreet from "./definitions/djinn-efreet.js";
import * as djinnMarid from "./definitions/djinn-marid.js";
import * as djinnGabelChamber from "./definitions/djinn-gabel-chamber.js";
import * as djinnMalorChamber from "./definitions/djinn-malor-chamber.js";
import * as annihilator from "./definitions/annihilator.js";

export default new Map([
  [ UNIQUE_ID.POSTMAN_ROYAL_MAILBOX_DOOR, royalMailbox ],
  [ UNIQUE_ID.POSTMAN_DERMOT_PRESENT_DOOR, dermotPresent ],
  [ UNIQUE_ID.POSTMAN_WALDO_DOOR, waldoPassage ],
  [ UNIQUE_ID.POSTMAN_SANTA_LETTERS_DOOR, santaLetters ],
  [ BANSHEE_STORAGE.KISS, bansheeKiss ],
  [ UNIQUE_ID.CARLIN_WHITE_RAVEN_TOMB_DOOR, whiteRavenTomb ],
  [ UNIQUE_ID.ANKRAHMUN_MAGIC_HAT_DOOR, magicHat ],
  [ UNIQUE_ID.ANKRAHMUN_TOMBS_MUSIC_DOOR, tombsMusicDoor ],
  [ UNIQUE_ID.DJINN_WAR_EFREET_DOOR, djinnEfreet ],
  [ UNIQUE_ID.DJINN_WAR_MARID_DOOR, djinnMarid ],
  [ UNIQUE_ID.DJINN_WAR_GABEL_CHAMBER_DOOR, djinnGabelChamber ],
  [ UNIQUE_ID.DJINN_WAR_MALOR_CHAMBER_DOOR, djinnMalorChamber ],
  [ UNIQUE_ID.EDRON_ANNIHILATOR_DOOR, annihilator ]
]);
