import { join } from 'path';
import { mkdir, readdir, readFile, rm, writeFile } from 'fs/promises';

import { KiteTypes } from '../';
import fileDirExists from '../utils/fileDirExists';

import Collection from './collection';
import Debugger, { __debuggerTrace } from './misc/debugger';
import copyRecursive from '../utils/copyRecursive';
import Analytics from './misc/analytics';

export default class Database {
  public collections: Collection[] = [];
  public isLoaded = false;

  public __backups: KiteTypes.Database.BackupMeta[] = [];

  public analytics: Analytics = new Analytics(this.options.root);

  constructor(public readonly options: KiteTypes.Database.Options) {
    // default options
    this.options = options;
    if (!this.options.debugging) {
      this.options.debugging = {
        logs: false,
        warnings: true,
        errors: true,
      };
    }

    // autoBackup
    if (this.options.backup?.autoBackupInterval) {
      setInterval(async () => {
        await this.backup(true);
      }, this.options.backup.autoBackupInterval);
    }

    // fatal listener
    process.on('uncaughtException', async (error) => {
      if (this.options.backup?.dump) {
        await this.backup(false, { context: 'KiteDB.UNKNOWN', error });
      } else {
        Debugger.fatal('KiteDB.UNKNOWN', error, 'PROCESS EXITING');
        process.exit(1);
      }
    });
  }

  public async load(): Promise<boolean> {
    Debugger.log(this.options, 'Database.load', 'Started loading Database.');
    const start = Date.now();

    // check if database already loaded once
    if (this.isLoaded) {
      return false; // return false as a database cannot be loaded more than once
    }

    // check if root exists
    if (!(await fileDirExists(this.options.root))) {
      await mkdir(this.options.root); // create root
      Debugger.warn(
        this.options,
        'Database.load',
        'Root did not exists, created directory.'
      );
    }

    // -- load --

    // load collections
    const names = (await readdir(this.options.root, { withFileTypes: true }))
      .filter((dirent) => dirent.isDirectory())
      .map((dirent) => dirent.name);

    // load collections from root
    for await (const name of names) {
      await this.collection(name, true);

      Debugger.log(
        this.options,
        'Database.load',
        `Loaded Collection "${name}" to Database.`
      );
    }

    // load documents in those collections
    for await (const collection of this.collections) {
      await collection.load();

      Debugger.log(
        this.options,
        'Database.load',
        `Loaded Collection "${collection.name}"'s Documents to Database.`
      );

      // load shards in those documents
      for await (const document of collection.documents) {
        await document.load();

        Debugger.log(
          this.options,
          'Database.load',
          `Loaded Collection "${collection.name}"'s Document "${document.name}"'s Shards to Database.`
        );
      }
    }

    // add backup meta data
    const backupRoot = this.options.backup?.root;
    if (backupRoot) {
      // if backupRootExists
      if (!(await fileDirExists(backupRoot))) {
        await mkdir(backupRoot);
      }

      const backups = await readdir(backupRoot);
      for await (const backup of backups) {
        const path = join(backupRoot, `${backup}/backupMeta.json`);
        const meta: KiteTypes.Database.BackupMeta = JSON.parse(
          await readFile(path, 'utf-8')
        );
        this.__backups.push(meta);
      }

      Debugger.log(
        this.options,
        'Database.load',
        'Loaded all backup meta data to Database, all backups are available for restore.'
      );
    }

    this.isLoaded = true;

    const end = (Date.now() - start) / 1000;
    Debugger.log(
      this.options,
      'Database.load',
      'Database loading complete.',
      `Time took: ${end}s.`
    );

    return this.isLoaded;
  }

  public async backup(
    __auto?: boolean,
    __dump?: {
      context: string;
      error: unknown;
    },
    __priorRestore?: boolean
  ): Promise<boolean> {
    if (!this.isLoaded) {
      Debugger.error(
        this.options,
        'Database.backup',
        'Cannot backup Database, Database.load must be called before'
      );
      return false; // return if database isn't loaded, it must be loaded to backup
    }

    // check for config
    if (!this.options.backup?.root) {
      Debugger.error(
        this.options,
        'Database.backup',
        'Cannot backup Database, no backup directory was passed into Database.options.backup'
      );
      return false;
    }

    const backupRoot = this.options.backup.root; // backup directory

    // if backupRootExists
    if (!(await fileDirExists(backupRoot))) {
      await mkdir(backupRoot);
    }

    const dateMS = Date.now();

    if (__dump) {
      Debugger.fatal(__dump.context, __dump.error);
    }

    const dir = __priorRestore
      ? join(backupRoot, `/PRIOR-RESTORE-${dateMS}/`) // if it is a prior restore backup
      : join(backupRoot, `/backup-${dateMS}/`); // normal path for normal backup

    await copyRecursive(this.options.root, dir); // copy into backup directory

    // create backup meta data
    const backupMeta: KiteTypes.Database.BackupMeta = {
      autoBackup: __auto || false,
      date: Date().toLocaleString(),
      dateMS,
      dir,
      dump: __dump ? true : false,
    };

    await writeFile(
      join(dir, '/backupMeta.json'),
      JSON.stringify(backupMeta, null, 2)
    );

    this.__backups.push(backupMeta);

    Debugger.log(
      this.options,
      'Database.backup',
      `Database was successfully backed up into ${dir}.`
    );

    // create dump log file if is dump
    if (__dump) {
      await writeFile(
        join(dir, '/DEBUGGER_TRACE_DUMP.json'),
        JSON.stringify(__debuggerTrace, null, 2)
      );
    }

    // check if max backups was reached
    if (this.options.backup.maxBackups) {
      if (this.__backups.length > this.options.backup.maxBackups) {
        // get the oldest backup
        const oldestBackup = this.__backups.sort((a, b) => {
          return a.dateMS - b.dateMS;
        })[0];
        const oldestBackupIndex = this.__backups.indexOf(oldestBackup);

        // remove from array
        this.__backups.splice(oldestBackupIndex, 1);

        // delete dir
        await rm(oldestBackup.dir, { recursive: true, force: true });
      }
    }

    if (__dump) {
      process.exit(1);
    }

    return true;
  }

  public async restore(
    backupPriorRestore: boolean,
    backup?: string
  ): Promise<boolean> {
    if (!this.options.backup?.root) {
      return false;
    }

    // get most recent backup
    const recentBackup = this.__backups.sort((a, b) => {
      return b.dateMS - a.dateMS;
    })[0];

    const backupPath = backup ? backup : recentBackup.dir;

    Debugger.log(
      this.options,
      'Database.restore',
      `Started restoring from ${backupPath}`
    );

    // create copy of db just in case user wants to redo the restore
    if (backupPriorRestore) {
      Debugger.log(
        this.options,
        'Database.restore',
        `Backing up prior restore`
      );
      await this.backup(false, undefined, true);
    }

    // delete db
    await rm(this.options.root, { recursive: true, force: true });
    Debugger.log(this.options, 'Database.restore', `Deleted Database root`);

    // mkdir root
    if (!(await fileDirExists(this.options.root))) {
      await mkdir(this.options.root);
      Debugger.log(this.options, 'Database.restore', `Created Database root`);
    }

    // copy contents of selected backup or most recent backup into new db folder
    await copyRecursive(backupPath, this.options.root); // copy into backup directory
    Debugger.log(
      this.options,
      'Database.restore',
      `Copied contents from backup into root`
    );

    // create restoreMeta
    const restoreMeta: KiteTypes.Database.RestoreMeta = {
      date: Date().toLocaleString(),
      dateMS: Date.now(),
      restoreDir: backupPath,
    };
    await writeFile(
      join(this.options.root, '/restoreMeta.json'),
      JSON.stringify(restoreMeta)
    );

    Debugger.log(this.options, 'Database.restore', `Created restoreMeta.json`);

    Debugger.log(
      this.options,
      'Database.restore',
      `Finished restoring backup ${backupPath}`
    );

    return true;
  }

  public async collection(name: string, __isLoad = false): Promise<Collection> {
    const path = join(this.options.root, `${name}/`);

    // first: create directory if does not exist
    if (!(await fileDirExists(path))) {
      await mkdir(path);
    }

    const collection = new Collection(
      name,
      path,
      this.options,
      this.options.cache
    );

    this.collections.push(collection);

    if (!__isLoad) {
      Debugger.log(
        this.options,
        'Database.collection',
        `Created and Added Collection "${name}" to Database.`
      );
    }

    return collection;
  }

  public async getCollection(name: string): Promise<Collection | null> {
    return (this.collections.find((collection) => collection.name === name) ||
      null) as Collection | null;
  }

  public async getCollectionIndex(name: string): Promise<number | null> {
    const i = this.collections.findIndex(
      (collection) => collection.name === name
    );
    const index = i !== -1 ? i : null;
    return index;
  }

  public async removeCollection(name: string): Promise<boolean> {
    const collectionPath = (await this.getCollection(name))?.path;
    const collectionIndex = await this.getCollectionIndex(name);

    if (!collectionIndex || !collectionPath) {
      return false;
    }

    this.collections.splice(collectionIndex, 1);

    // delete directory
    await rm(collectionPath, { recursive: true, force: true });

    Debugger.log(
      this.options,
      'Database.removeCollection',
      `Removed Collection "${name}" from Database.`
    );

    return true;
  }

  public async removeCollections(names: string[]): Promise<boolean[]> {
    const res: boolean[] = [];

    for await (const name of names) {
      const success = await this.removeCollection(name);
      res.push(success);
    }

    return res;
  }
}
