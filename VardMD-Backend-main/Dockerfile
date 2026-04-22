FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma
COPY tsconfig*.json ./

RUN npm install && npx prisma generate

COPY src ./src

EXPOSE 5001

CMD ["npx", "ts-node", "--transpile-only", "src/server.ts"]
