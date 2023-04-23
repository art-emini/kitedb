import Collection from './core/collection';
import Database from './core/database';
import Document from './core/document';
import Writer from './core/func/writer';
import Debugger from './core/misc/debugger';
import Shard from './core/shard';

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

      backup?: {
        root: string;
        autoBackupInterval?: number;
      };
    }

    export interface BackupMeta {
      autoBackup: boolean;
      num: number;
      date: string;
      dateMS: number;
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
};

export default KiteDB;
