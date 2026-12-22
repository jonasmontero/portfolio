# Two stages: build with the dev dependencies, run with production ones only.

FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Baked into the static HTML. In Coolify, mark it as a Build Variable.
ARG PUBLIC_CONTACT_EMAIL
ENV PUBLIC_CONTACT_EMAIL=$PUBLIC_CONTACT_EMAIL
RUN npm run build

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist ./dist
USER node
EXPOSE 4321
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://127.0.0.1:4321/ >/dev/null || exit 1
CMD ["node", "./dist/server/entry.mjs"]
