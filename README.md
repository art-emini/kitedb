# ![KiteDB](global/kitedb.png)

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
  - Scalable with [PM2](https://pm2.keymetrics.io/) & [Express](https://expressjs.com/)
  - Scalable with File Sharding
- V8 Serialization/Deserialization
  - Uses the fast NodeJS V8 serialize and deserialize tools
- Smart & Auto Caching System
  - Caches recently accessed/modified data
  - Checks cache before reading a Shard
  - Expiry Date
    - Configurable time
    - Automatically removes old data from cache
- Safe
  - Backup and Restore
    - Backup entire Database
    - Restore specific / latest Backup
    - Many backups supported
    - Auto-remove old backups
  - Auto-backup
    - Interval Backups
    - Safety Dump Backups
  - Dumps
    - Catches Fatal Errors & Creates a Backup
    - Dumps the Debugger log into a file
- Powerful Efficient Methods
  - Cache first, then reads
  - Searching
    - Faceted - by property values
    - Satisfies - by satisfier boolean function
    - Keywords - by included keywords
    - Pattern - by regex
    - Exact - by exact key
- Special Properties
  - Each piece of data can have special properties
    - __immutable defines if that piece of data is immutable
    - __addedDate defines when that piece of data was added
    - __modifiedDate defines when that piece of data was last modified
  - These properties can also be disabled
- Typescript Schema
  - Define a Schema for a Document to follow
- Debugger
  - Colorful-logging Tool
  - Configurable
- Fully Asynchronous
- Small Package Size
- Fully Typed

## [Docs](docs/documentation.md)

## Examples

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

*[Full Terms](LICENSE)*

## Logo

All assets used in logo are attributed as followed:

- [*JetBrains Nerd Font*](https://www.jetbrains.com/lp/mono/)
- [*NicePNG Red Kite*](https://www.nicepng.com/downpng/u2q8w7o0a9i1w7w7_red-kite/)

## Author

Bleart Emini (ksplatdev)
