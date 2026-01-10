FROM node:20-bullseye-slim
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund
COPY src ./src
ENV NODE_ENV=production
EXPOSE 3001
CMD ["node", "src/app.js"]
