# ---- 构建阶段：编译前端 ----
FROM node:24-alpine AS build
WORKDIR /app
COPY web/package.json web/package-lock.json ./web/
RUN cd web && npm ci
COPY web ./web
RUN cd web && npm run build

# ---- 运行阶段：后端 + 前端静态产物 ----
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY server/package.json server/package-lock.json ./server/
RUN cd server && npm ci --omit=dev
COPY server ./server
COPY --from=build /app/web/dist ./web/dist

EXPOSE 3000
CMD ["node", "server/src/index.js"]
