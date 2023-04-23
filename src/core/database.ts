import { join } from 'path';
import { mkdir, readdir, readFile, rm, writeFile } from 'fs/promises';

import { KiteTypes } from '../';
import fileDirExists from '../utils/fileDirExists';

import Collection from './collection';
import Debugger from './misc/debugger';
import copyRecursive from '../utils/copyRecursive';

export default class Database {
  public collections: Collection[] = [];
  public isLoaded = false;

  public __backups: KiteTypes.Database.BackupMeta[] = [];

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
    process.on('uncaughtException', (err) => {
      if (this.options.backup?.dump) {
        this.backup(false, { context: 'KiteDB.UNKNOWN', error: err });
      } else {
        Debugger.fatal('KiteDB.UNKNOWN', err, 'PROCESS EXITING');
      }
      process.exit(1);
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
    }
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

    const dir = join(backupRoot, `/backup-${dateMS}/`);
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

    return true;
  }

  public async collection(name: string, __isLoad = false): Promise<Collection> {
    const path = join(this.options.root, `${name}/`);

    // first: create directory if does not exist
    if (!(await fileDirExists(path))) {
      await mkdir(path);
    }

    const collection = new Collection(name, path, this.options);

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
