# Runs the LessPerToken MCP server over stdio. No dependencies to install.
FROM node:22-alpine
WORKDIR /app
COPY package.json index.js lib.js ./
USER node
ENTRYPOINT ["node", "index.js"]
