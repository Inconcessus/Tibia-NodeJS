# dev.sh
#!/bin/sh
trap 'kill 0' EXIT
node world-api.js & node --env-file .env.gameserver.sample engine.js & node --env-file .env.login.sample login.js & node build.mjs & docker compose up & wait
