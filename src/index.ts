import { HelmetOptions } from 'helmet';
import { CorsOptions } from 'cors';

import Collection from './core/collection';
import Database from './core/database';
import Document from './core/document';
import Writer from './core/func/writer';
import Debugger from './core/misc/debugger';
import Shard from './core/shard';
import Controller from './server/controller';
import Server from './server/server';

export namespace KiteTypes {
  export namespace Database {
    export interface Schema<t> {
      [key: string]: t;
    }
    export interface Options {
      root: string;

      autoSharding?: {
        enabled: boolean;
        maxShardSizeMB?: number;
        maxShardSize?: number;
      };

      debugging?: {
        logs: boolean;
        warnings: boolean;
        errors: boolean;
      };
    }
  }

  export namespace Server {
    export interface Options {
      apiKey: string;
      port: number;

      middleware: {
        helmet: HelmetOptions | boolean;
        cors: CorsOptions | boolean;
        morgan:
          | 'combined'
          | 'common'
          | 'dev'
          | 'short'
          | 'tiny'
          | string
          | boolean;
        json?: {
          limit: string | number;
        };
      };
      static?: {
        json: unknown;
      };
    }
  }

  export namespace Controller {
    export interface APIReturn<t> {
      status: number;
      message: string;
      value: t;
    }
  }
}

const KiteDB = {
  Database: Database,
  Core: {
    Collection: Collection,
    Document: Document,
    Shard: Shard,
  },
  Func: {
    Writer: Writer,
  },
  Misc: {
    Debugger: Debugger,
  },

  Controller: Controller,
  Server: Server,
};

export default KiteDB;
