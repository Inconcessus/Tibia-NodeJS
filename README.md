# Requirements

- NodeJS & npm (login server and game server)
- Docker (for nginx webserver and reverse proxy)

# Setup

Copy the sample `.env` files to `.env.gameserver` and `.env.login` and modify the default NULL keys. Otherwise the servers will refuse to start.

# Development Server

Run `sh.dev` to start a development server and connect to `http://inconcessus.localhost:8080` (defined as `BASE_DOMAIN` in `docker-compose.yml`).

# Architecture

## Login Server

The login server manages accounts and character creation. During login, a token is signed using a secret key shared between the login and the respectively gameserver (in `.env`). This server has a separate database.

## Gameserver

The gameserver takes the sigend token from the login server, and the character information, and maintains character details in a separate gameserver realm database.

## World API

Server that collects world status information and provides this externally through an HTTP API. The gameservers always push information to the world API.

## Website

The website displays information returned from the world APIs and login server.
