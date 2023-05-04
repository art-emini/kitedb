import { serialize, deserialize } from 'v8';
import { writeFile, readFile, stat } from 'fs/promises';
import { KiteTypes } from '../..';
import { watchFile } from 'fs';

export default class Writer<t> {
  public data: KiteTypes.Database.Schema<t> = {};
  public size: number;
  public sizeMB: number;

  constructor(
    public readonly path: string,
    public readonly databaseOptions: KiteTypes.Database.Options
  ) {
    this.size = 0; // default, size set on read & write
    this.sizeMB = 0; // default, size set on read & write

    watchFile(this.path, async () => {
      await this.read();
    });
  }

  public async write() {
    const encoded = serialize(this.data);
    await writeFile(this.path, encoded);

    // update size
    await this.updateSize();
  }

  public async read(): Promise<KiteTypes.Database.Schema<t>> {
    // read
    const encoded = await readFile(this.path);
    this.data = deserialize(encoded);

    // update size
    await this.updateSize();

    return this.data;
  }

  public async hasKey(key: string): Promise<boolean> {
    await this.read();
    return this.data[key] ? true : false;
  }

  public async hasValue(dataValue: t): Promise<boolean> {
    await this.read();
    return Object.values(this.data).find((v) => v === dataValue) ? true : false;
  }

  public async hiddenProps(
    key: string
  ): Promise<KiteTypes.Database.HiddenProps | null> {
    if (await this.hasKey(key)) {
      const immutable = this.data[key].__immutable;
      const addedDate = this.data[key].__addedDate;
      const modifiedDate = this.data[key].__modifiedDate;

      return {
        __immutable: immutable,
        __addedDate: addedDate,
        __modifiedDate: modifiedDate,
      };
    } else {
      return null;
    }
  }

  public async updateSize() {
    const stats = await stat(this.path);
    this.size = stats.size;
    this.sizeMB = stats.size / (1024 * 1024);
  }
}
