/* 

This shows an example of the use of KiteDB.Server class which is an api used to access all KiteDB Database, Collection, and Document methods in a Database.
Use KiteDB.Controller which exposes methods to make requests to a KiteDB Server

*/

import { join } from 'path';

import KiteDB from '../../dist';

new KiteDB.Server(
  {
    apiKey: 'apiKey123',
    port: 8081,
    middleware: {
      cors: true,
      helmet: true,
      morgan: 'dev',
      json: { limit: '50mb' }, // absurd limit set here for dev purposes, for info look at http://expressjs.com/en/api.html#express.json
    },
  },
  {
    root: join(__dirname, './db/'),
    autoSharding: {
      enabled: true,
      maxShardSize: 25000,
    },
  }
);
