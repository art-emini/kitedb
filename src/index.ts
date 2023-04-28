import Collection from './core/collection';
import Database from './core/database';
import Document from './core/document';
import Writer from './core/func/writer';
import Debugger from './core/misc/debugger';
import Shard from './core/shard';

export namespace KiteTypes {
  export namespace Database {
    export interface HiddenProps {
      __immutable?: boolean;
      __addedDate?: number;
      __modifiedDate?: number;
    }

    export interface SchemaItem<t> extends HiddenProps {
      key: string;
      value: t;
    }

    export type Schema<t> = Record<string, SchemaItem<t>>;

    export interface Options {
      root: string;

      cache: KiteTypes.CacheManager.Options;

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
        maxBackups?: number;
        autoBackupInterval?: number;
        dump?: boolean;
      };

      hiddenProps?: {
        enableImmutable?: boolean;
        enableAddedDate?: boolean;
        enableModifiedDate?: boolean;
      };
    }

    export interface BackupMeta {
      autoBackup: boolean;
      date: string;
      dateMS: number;
      dir: string;
      dump: boolean;
    }

    export interface RestoreMeta {
      date: string;
      dateMS: number;
      restoreDir: string;
    }
  }

  export namespace CacheManager {
    export interface CacheTable<t> {
      key: string;
      value: t;

      shardNum: number;
      shardPath: string;

      hiddenProps: KiteTypes.Database.HiddenProps;

      added: number;
      accessed: number | undefined;
      modified: number | undefined;
      expires: number;
    }

    export interface Options {
      expiresAfterMS: number;
      checkInterval?: number;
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
