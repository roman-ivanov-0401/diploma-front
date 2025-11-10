ARG VERSION=24-alpine
ARG DIR=app

FROM node:${VERSION} AS builder
ARG DIR
WORKDIR /${DIR}

COPY . .
RUN npm install
RUN npm run build.docker.admin

FROM node:${VERSION} AS runner
ARG DIR
WORKDIR /${DIR}

ENV PORT $EXPOSE_PORT

COPY --from=builder ${DIR}/apps/admin-client/.next/standalone .
COPY --from=builder ${DIR}/apps/admin-client/public apps/admin-client/public
COPY --from=builder ${DIR}/apps/admin-client/.next/static apps/admin-client/.next/static

EXPOSE $EXPOSE_PORT
ENTRYPOINT ["node", "apps/admin-client/server.js"]



