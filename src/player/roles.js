/*
 * The character roles: regular players have none and staff roles unlock e.g., chat
 * commands. The login database is authoritative: the role is carried to the game
 * server in the signed login token
 */
const ROLES = {
  "NONE": 0,
  "TUTOR": 1,
  "SENIOR_TUTOR": 2,
  "GAMEMASTER": 3,
  "GOD": 4
};

export { ROLES };
