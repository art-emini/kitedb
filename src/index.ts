import Database from './core/database';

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
}

const KiteDB = {
  Database: Database,
};

export default KiteDB;
