import { join } from 'path';
import { mkdir, readdir, rm } from 'fs/promises';

import { KiteTypes } from '..';
import Document from './document';
import fileDirExists from '../utils/fileDirExists';
import Debugger from './misc/debugger';

export default class Collection {
  public documents: Document<unknown>[] = [];

  constructor(
    public readonly name: string,
    public readonly path: string,
    public readonly databaseOptions: KiteTypes.Database.Options,
    public readonly cacheOptions: KiteTypes.CacheManager.Options
  ) {}

  // creates documents from already existing directories in this collection, called in Database.collection()
  public async load() {
    const dirs = (await readdir(this.path, { withFileTypes: true }))
      .filter((dirent) => dirent.isDirectory())
      .map((dirent) => dirent.name);

    for await (const dir of dirs) {
      await this.document(dir);
    }
  }

  public async document<t>(name: string): Promise<Document<t>> {
    const path = join(this.path, `${name}/`);

    // first: create dir if does not exist
    if (!(await fileDirExists(path))) {
      await mkdir(path);
    }

    const doc = new Document<t>(
      name,
      path,
      this.databaseOptions,
      this.cacheOptions
    );

    // check if has shards
    if (doc.shards.length === 0) {
      await doc.shard();
    }

    this.documents.push(doc as Document<unknown>);

    Debugger.log(
      this.databaseOptions,
      'Collection.document',
      `Created and Added Document "${name}" to Collection "${this.name}".`
    );

    return doc;
  }

  public async getDocument<t>(name: string): Promise<Document<t> | null> {
    return (this.documents.find((doc) => doc.name === name) ||
      null) as Document<t> | null;
  }

  public async getDocumentIndex(name: string): Promise<number | null> {
    const i = this.documents.findIndex((document) => document.name === name);
    const index = i !== -1 ? i : null;
    return index;
  }

  public async removeDocument(name: string): Promise<boolean> {
    const documentPath = (await this.getDocument(name))?.path;
    const documentIndex = await this.getDocumentIndex(name);

    if (!documentIndex || !documentPath) {
      return false;
    }

    this.documents.splice(documentIndex, 1);

    // delete directory
    await rm(documentPath, { recursive: true, force: true });

    Debugger.log(
      this.databaseOptions,
      'Collection.removeDocument',
      `Removed Document "${name}" from Collection "${this.name}".`
    );

    return true;
  }

  public async removeDocuments(names: string[]): Promise<boolean[]> {
    const res: boolean[] = [];

    for await (const name of names) {
      const success = await this.removeDocument(name);
      res.push(success);
    }

    return res;
  }
}
