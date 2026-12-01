# KONEX (nfc-lead-capture) production image, used by Dokploy for staging + production.

# ---- build: install all deps and compile client (Vite) + server (esbuild) ----
FROM node:20-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# ---- runtime ----
FROM node:20-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=5000
# The server bundle keeps some packages external, so ship node_modules with it.
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/package.json ./package.json
EXPOSE 5000
USER node
CMD ["node", "dist/index.cjs"]
