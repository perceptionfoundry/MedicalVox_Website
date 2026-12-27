# The website: build, then a small image with only the server, the pages and two packages. Runs without root.
FROM node:26.14.0-alpine@sha256:454d0b047f8c94058fee4e5c4c05c6ff84eb61989321c334cbb6f343f295a9eb AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY . .
ARG SITE_MODE=staging SITE_ORIGIN=http://127.0.0.1:4320 PORTAL_URL=
RUN npm run check

FROM node:26.14.0-alpine@sha256:454d0b047f8c94058fee4e5c4c05c6ff84eb61989321c334cbb6f343f295a9eb AS packages
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --omit=dev

FROM node:26.14.0-alpine@sha256:454d0b047f8c94058fee4e5c4c05c6ff84eb61989321c334cbb6f343f295a9eb
WORKDIR /site
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8080
COPY --from=packages /site/package.json ./
COPY --from=packages /site/node_modules ./node_modules
COPY --from=build /site/server ./server
COPY --from=build /site/dist ./dist
USER node
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -q -O /dev/null http://127.0.0.1:8080/en/ || exit 1
CMD ["node", "server/index.mjs"]
