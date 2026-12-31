FROM public.ecr.aws/docker/library/node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx
COPY . .
USER node
EXPOSE 3000
CMD ["node", "server.js"]