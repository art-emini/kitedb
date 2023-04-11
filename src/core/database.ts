import { join } from 'path';
import { mkdir, readdir, rm } from 'fs/promises';

import { KiteTypes } from '../';
import fileDirExists from '../utils/fileDirExists';

import Collection from './collection';
import Debugger from './misc/debugger';

export default class Database {
  public collections: Collection[] = [];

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
  }

  public async load() {
    // load collections
    const dirs = (await readdir(this.options.root, { withFileTypes: true }))
      .filter((dirent) => dirent.isDirectory())
      .map((dirent) => dirent.name);

    // load collections from root
    for await (const dir of dirs) {
      await this.collection(dir, true);
      if (this.options.debugging?.logs) {
        Debugger.log(
          'Database.load',
          `Loaded Collection "${dir}" to Database.`
        );
      }
    }

    // load documents in those collections
    for await (const collection of this.collections) {
      await collection.load();
      if (this.options.debugging?.logs) {
        Debugger.log(
          'Database.load',
          `Loaded Collection "${collection.name}"'s Documents to Database.`
        );
      }

      // load shards in those documents
      for await (const document of collection.documents) {
        await document.load();
        if (this.options.debugging?.logs) {
          Debugger.log(
            'Database.load',
            `Loaded Collection "${collection.name}"'s Document "${document.name}"'s Shards to Database.`
          );
        }
      }
    }
  }

  public async collection(name: string, __isLoad = false): Promise<Collection> {
    const path = join(this.options.root, `${name}/`);

    // first: create directory if does not exist
    if (!(await fileDirExists(path))) {
      await mkdir(path);
    }

    const collection = new Collection(name, path, this.options);

    this.collections.push(collection);

    if (!__isLoad && this.options.debugging?.logs) {
      Debugger.log(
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

    if (this.options.debugging?.logs) {
      Debugger.log(
        'Database.removeCollection',
        `Removed Collection "${name}" from Database.`
      );
    }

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
