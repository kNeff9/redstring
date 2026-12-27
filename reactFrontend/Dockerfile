# Build the site
FROM node:20-slim AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Serve the built files, and pass /api on to the backend
FROM caddy:2

COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
