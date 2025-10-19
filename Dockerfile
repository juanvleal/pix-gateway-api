FROM node:20-alpine

WORKDIR /app

COPY package.json ./

RUN yarn install

COPY . .

CMD ["sh", "-c", "yarn build && npx typeorm migration:run -d dist/db/data-source.js && yarn start:dev"]