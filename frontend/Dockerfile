FROM node:24-alpine AS builder
WORKDIR /app

COPY frontend/package.json frontend/yarn.lock ./
RUN yarn install --frozen-lockfile

COPY frontend/ ./
ARG VITE_BASE_URL=/api/v1/
ENV VITE_BASE_URL=$VITE_BASE_URL
RUN yarn build

FROM caddy:2-alpine
COPY --from=builder /app/src/dist /srv
COPY Caddyfile /etc/caddy/Caddyfile