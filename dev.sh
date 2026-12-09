# dev.sh
#!/bin/sh
trap 'kill 0' EXIT
node world-api.js & node --env-file .env.gameserver engine.js & node --env-file .env.login login.js & node build.mjs & docker compose up & wait
