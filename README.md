# KiteDB

***NOT COMPLETE DO NOT USE IN PROD OR DEV***

A fast, small, simple, scalable document-oriented database for NodeJS.

## Features

- Fast & Efficient
- Simple to Use
  - Quick Setup
- Document-Oriented
  - Collection/
    - Document/
      - shard-0.kite
      - shard-1.kite
      - ...
- File Sharding
  - Documents Split into Shards
  - Auto/Smart Sharding based on Shard Size
    - Size limit per Shard
- Scalable
  - Horizontally Scalable with [PM2](https://pm2.keymetrics.io/) & [Express](https://expressjs.com/)
    - & Horizontally Scalable with File Sharding
- KiteDB.Server
  - [*Examples*](#examples)
  - An [Express](https://expressjs.com/) Scalable Server that exposes all KiteDB Database, Collection, Document, and Shard methods
    - Raw Access to methods
  - Talk to the hosted KiteDB.Server via KiteDB.Controller
    - Uses Axios
    - Async
- Hosting
  - [*Examples*](#examples)
  - Able to Host Manually on any HTTP(S) Server
  - Host a Raw, Scalable, KiteDB.Server Automatically on a Separate Server
    - Communicate via KiteDB.Controller
  - Host your own Server
    - Communicate thru your own API
- V8 Serialization/Deserialization
  - Uses the fast NodeJS V8 serialize and deserialize tools
- Debugger
  - Colorful-logging Tool
  - Configurable
- Powerful Efficient Methods
- Fully Asynchronous
- Small Package Size
- Fully Typed

## [Docs](docs/documentation.md)

## Examples

- [KiteDB Server](examples/server/index.ts)
  - Start KiteDB.Server with `npm run test:server` / `yarn test:server` / `pm2 start examples/server/index.ts -i max`
    - PM2 must have typescript integration installed globally
  - Run test KiteDB.Controller with `npm run test:server-controller` / `yarn test:server-controller` / `ts-node examples/server/controller.ts`
- [Simple Scalable PM2 Express Server User Auth](examples/express/index.ts)
  - Start with `npm run test:express` / `yarn test:express` / `pm2 start examples/express/index.ts -i max`
    - PM2 must have typescript integration installed globally
- [Basic Database & Stress Test](examples/basic/index.ts)
  - Start with `npm run test:basic` / `yarn test:basic` / `ts-node examples/basic/index.ts`

## Download

### NPM/Yarn

`npm install kitedb` or `yarn add kitedb`

## License

MIT License

Copyright (c) 2023 Bleart Emini

*[full terms](LICENSE)*

## Author

Bleart Emini (ksplatdev)
