# Variables
ARG VERSION=24-alpine
ARG DIR=app

# BUILDER STAGE
FROM node:${VERSION} AS builder
ARG DIR
WORKDIR /${DIR}

COPY . .
RUN npm install
RUN npm run build.docker.main

# RUNNER STAGE
FROM node:${VERSION} AS runner
ARG DIR
WORKDIR /${DIR}
# ENV PORT ${EXPOSE_PORT}

COPY --from=builder ${DIR}/apps/main-client/.next/standalone .
COPY --from=builder ${DIR}/apps/main-client/public apps/main-client/public
COPY --from=builder ${DIR}/apps/main-client/.next/static dist/main-client/.next/static

EXPOSE $EXPOSE_PORT
ENTRYPOINT ["node", "apps/main-client/server.js"]
