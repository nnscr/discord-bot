FROM oven/bun:1.2
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY tsconfig.json ./
COPY src/ ./src/
COPY ai/ ./ai/
RUN mkdir -p /app/var

CMD ["bun", "run", "start"]
