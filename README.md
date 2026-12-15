# Demo

For a demo see https://inconcessus.nl.

# Requirements

- NodeJS & npm (login server and game server)
- Docker (for nginx webserver and reverse proxy)

# Setup

- Run `npm install` to install the `bcryptjs`, `esbuild`, and `ws` dependencies.
- Copy the sample `.env` files to `.env.gameserver` and `.env.login` and modify the default NULL keys to something secret. Otherwise the servers will refuse to start. It is critical that these keys are never made public; otherwise login tokens may be forged.
- Run `sh.dev` to start a development server and connect to e.g., `http://inconcessus.localhost` (defined as `BASE_DOMAIN` in `docker-compose.yml`).

# Architecture

## Login Server

The login server manages accounts and character creation. During login, a token is signed using a secret key shared between the login and the respectively gameserver (in `.env`). This server maintains a separate database. It reads information from `realms.json` to decide which realms to present.

## Gameserver

The gameserver takes the sigend token from the login server, and the character information, and maintains character details in a separate gameserver realm database.

## World API

Server that collects world status information and provides this externally through an HTTP API. The gameservers always push information to the world API.

## Webserver

The webserver acts as a reverse proxy for the login and gameservers. The static files in the `client/` are served from it too and contain all necessary files to run the HTML5 client. On the website, information returned from the world APIs and login server are presented (e.g., characters, who-is-online). It is recommended that TLS resolution (HTTPS) is done on the webserver side, and all internal traffic to the gameserver and login server is run over HTTP. All traffic goes through the webserver.

## Client

The client is built on HTML5 canvas with JS, CSS, and HTML. All required resources (.js and .css) are bundles to single distribution files `client/dist/` using the `build.mjs` script.
