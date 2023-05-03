import { join } from 'path';
import { writeFile, readdir } from 'fs/promises';
import { serialize } from 'v8';

import { KiteTypes } from '..';
import Shard from './shard';
import fileDirExists from '../utils/fileDirExists';
import Debugger from './misc/debugger';
import CacheManager from './func/cacheManager';
import Indexer from './func/indexer';

export default class Document<t> {
  public shards: Shard<t>[] = [];

  public cache: CacheManager<t>;
  public indexer: Indexer<t> = new Indexer();

  constructor(
    public readonly name: string,
    public readonly path: string,
    public readonly databaseOptions: KiteTypes.Database.Options,
    public readonly cacheOptions: KiteTypes.CacheManager.Options
  ) {
    this.cache = new CacheManager(
      this.path,
      this.databaseOptions,
      this.cacheOptions
    );
  }

  // creates shards from already existing .kite files apart of the document, called in Database.load
  public async load() {
    const files = await readdir(this.path);

    for await (const file of files) {
      await this.shard(file, true);
    }
  }

  public async autoShard() {
    if (!this.databaseOptions?.autoSharding?.enabled) {
      return;
    }

    if (this.databaseOptions.autoSharding.maxShardSize) {
      for await (const shard of this.shards) {
        if (shard.capped) {
          continue;
        }

        if (
          shard.writer.size >= this.databaseOptions.autoSharding.maxShardSize
        ) {
          shard.capped = true;
          this.shard(undefined, undefined, true);
        } else {
          shard.capped = false;
        }
      }
    }

    if (this.databaseOptions.autoSharding.maxShardSizeMB) {
      for await (const shard of this.shards) {
        if (shard.capped) {
          continue;
        }

        if (
          shard.writer.sizeMB >=
          this.databaseOptions.autoSharding.maxShardSizeMB
        ) {
          shard.capped = true;
          this.shard(undefined, undefined, true);
        } else {
          shard.capped = false;
        }
      }
    }
  }

  public async shard(
    preexistingName?: string,
    __isLoad = false,
    __auto = false
  ): Promise<Shard<t>> {
    const num = this.shards.length;
    const path = join(this.path, preexistingName || `shard-${num}.kite`);

    // first: create file if does not already exist
    if (!(await fileDirExists(path)) && !__isLoad) {
      await writeFile(path, serialize({})); // write blank serialized data
    }

    const shard = new Shard<t>(num, path, this.databaseOptions);
    this.shards.push(shard);

    if (!__auto) {
      Debugger.log(
        this.databaseOptions,
        'Document.shard',
        `Created and Added Shard "${num}" to Document "${this.name}".`
      );
    } else if (__auto) {
      Debugger.log(
        this.databaseOptions,
        'Document.autoShard -> shard',
        `Auto Created and Added Shard "${num}" to Document "${this.name}".`
      );
    }

    return shard;
  }

  public async getShardByNum(num: number): Promise<Shard<t> | null> {
    return this.shards.find((shard) => shard.num === num) || null;
  }

  public async getShardByKey(dataKey: string): Promise<Shard<t> | null> {
    // first check if key is in cache
    const cached = this.cache.get(dataKey);
    if (cached) {
      // grabs shard from known key, a lot faster
      return await this.getShardByNum(cached.shardNum);
    }

    // reads every single shard for key
    for await (const shard of this.shards) {
      if (await shard.writer.hasKey(dataKey)) {
        return shard;
      } else {
        continue;
      }
    }

    return null;
  }

  public async getSmallestShard(): Promise<Shard<t>> {
    const sortedShards = await this.getShardsAscendingSize();

    const smallestShard = sortedShards[0];
    return smallestShard;
  }

  public async getBiggestShard(): Promise<Shard<t>> {
    const sortedShards = await this.getShardsAscendingSize();

    const biggestShard = sortedShards[sortedShards.length - 1]; // last shard
    return biggestShard;
  }

  public async getShardsAscendingSize(): Promise<Shard<t>[]> {
    const sortedShards = this.shards.sort((a, b) => {
      const aSize = a.writer.size;
      const bSize = b.writer.size;

      return aSize - bSize;
    });

    return sortedShards;
  }

  // main methods

  public async add(key: string, value: t): Promise<boolean> {
    // autoShard
    await this.autoShard();

    // first check if key exists in any shard
    const exists = await this.getShardByKey(key); // checks if it is in cache first then if not it calls Shard.writer.read

    if (exists) {
      Debugger.error(
        this.databaseOptions,
        'Document.add',
        `Cannot add to Document "${this.name}" with key "${key}" as it already exists.`
      );

      return false; // if it exists already return false as it fails
    }
    // ... does not exist in any shard

    // get smallest shard
    const shard = await this.getSmallestShard();

    // add to smallest shard
    shard.writer.data[key] = {
      key,
      value,
    };

    // add addedDate hidden prop if enabled
    if (this.databaseOptions.hiddenProps?.enableAddedDate) {
      shard.writer.data[key].__addedDate = Date.now();
    }

    // write shard
    await shard.writer.write();

    Debugger.log(
      this.databaseOptions,
      'Document.add',
      `Added data to Document "${this.name}"'s Shard "${shard.num}".`
    );

    // cache
    this.cache.put(
      key,
      value,
      {
        __immutable: shard.writer.data[key].__immutable,
        __addedDate: shard.writer.data[key].__addedDate,
        __modifiedDate: shard.writer.data[key].__modifiedDate,
      },
      shard
    );

    return true;
  }

  public async addMany(
    items: { key: string; value: t }[]
  ): Promise<{ key: string; success: boolean }[]> {
    const results: { key: string; success: boolean }[] = [];

    for await (const item of items) {
      const success = await this.add(item.key, item.value);
      results.push({ key: item.key, success });
    }

    Debugger.log(
      this.databaseOptions,
      'Document.addMany',
      `Added many data to Document "${this.name}".`
    );

    return results;
  }

  public async remove(key: string): Promise<boolean> {
    // autoShard
    await this.autoShard();

    // first check if key exists in any shard
    const shard = await this.getShardByKey(key); // checks if it is in cache first then if not it calls Shard.writer.read

    if (!shard) {
      Debugger.error(
        this.databaseOptions,
        'Document.remove',
        `Cannot locate item to remove item in Document "${this.name}" with key "${key}".`
      );

      return false; // if it does not exist return false as it fails
    }
    // ... exists in shard

    // check if is immutable
    if (
      this.databaseOptions.hiddenProps?.enableImmutable &&
      shard.writer.data[key].__immutable
    ) {
      Debugger.error(
        this.databaseOptions,
        'Document.remove',
        `Failed to remove immutable item.`
      );
      return false;
    }

    // remove from found shard
    delete shard.writer.data[key];

    // write shard
    await shard.writer.write();

    Debugger.log(
      this.databaseOptions,
      'Document.remove',
      `Removed data from Document "${this.name}"'s Shard "${shard.num}".`
    );

    // cache
    this.cache.delete(key);

    return true;
  }

  public async removeMany(
    keys: string[]
  ): Promise<{ key: string; success: boolean }[]> {
    const results: { key: string; success: boolean }[] = [];

    for await (const key of keys) {
      const success = await this.remove(key);
      results.push({ key: key, success });
    }

    Debugger.log(
      this.databaseOptions,
      'Document.removeMany',
      `Removed many data from Document "${this.name}".`
    );

    return results;
  }

  public async modify(key: string, newValue: t): Promise<boolean> {
    // autoShard
    await this.autoShard();

    // first check if key exists in any shard
    const shard = await this.getShardByKey(key); // checks if it is in cache first then if not it calls Shard.writer.read

    if (!shard) {
      Debugger.error(
        this.databaseOptions,
        'Document.modify',
        `Cannot locate item to modify item in Document "${this.name}" with key "${key}".`
      );

      return false; // if it does not exist return false as it fails
    }
    // ... exists in shard

    // check if is immutable
    if (
      this.databaseOptions.hiddenProps?.enableImmutable &&
      shard.writer.data[key].__immutable
    ) {
      Debugger.error(
        this.databaseOptions,
        'Document.modify',
        `Failed to modify immutable item.`
      );
      return false;
    }

    // modify to shard
    shard.writer.data[key].value = newValue;

    // add modifiedDate hidden prop if enabled
    if (this.databaseOptions.hiddenProps?.enableModifiedDate) {
      shard.writer.data[key].__modifiedDate = Date.now();
    }

    // write shard
    await shard.writer.write();

    Debugger.log(
      this.databaseOptions,
      'Document.modify',
      `Modified data in Document "${this.name}"'s Shard "${shard.num}".`
    );

    // cache
    this.cache.modify(key, newValue);

    // index
    const index = this.indexer.getIndexByKey(key);
    if (index) {
      this.indexer.modify(index, {
        key,
        value: newValue,
      });
    }

    return true;
  }

  public async modifyMany(
    items: { key: string; newValue: t }[]
  ): Promise<{ key: string; success: boolean }[]> {
    const results: { key: string; success: boolean }[] = [];

    for await (const item of items) {
      const success = await this.modify(item.key, item.newValue);
      results.push({ key: item.key, success });
    }

    return results;
  }

  public async modifyProp<m extends keyof t>(
    key: string,
    propKey: m,
    propValue: t[m]
  ): Promise<boolean> {
    // autoShard
    await this.autoShard();

    // first check if key exists in any shard
    const shard = await this.getShardByKey(key); // checks if it is in cache first then if not it calls Shard.writer.read

    if (!shard) {
      Debugger.error(
        this.databaseOptions,
        'Document.modifyProp',
        `Cannot locate item to modify prop in Document "${this.name}" with key "${key}".`
      );

      return false; // if it does not exist return false as it fails
    }
    // ... exists in shard

    // check if is immutable
    if (
      this.databaseOptions.hiddenProps?.enableImmutable &&
      shard.writer.data[key].__immutable
    ) {
      Debugger.error(
        this.databaseOptions,
        'Document.modifyProp',
        `Failed to modify prop of immutable item.`
      );
      return false;
    }

    // modify to shard
    shard.writer.data[key].value[propKey] = propValue;

    // add modifiedDate hidden prop if enabled
    if (this.databaseOptions.hiddenProps?.enableModifiedDate) {
      shard.writer.data[key].__modifiedDate = Date.now();
    }

    // write shard
    await shard.writer.write();

    Debugger.log(
      this.databaseOptions,
      'Document.modifyProp',
      `Modified property of item in Document "${this.name}"'s Shard "${shard.num}".`
    );

    // cache
    this.cache.modifyProp(key, propKey, propValue);

    // index
    const index = this.indexer.getIndexByKey(key);
    if (index) {
      this.indexer.modifyProp(index, propKey, propValue);
    }

    return true;
  }

  public async modifyProps(
    key: string,
    props: [keyof t, t[keyof t]][]
  ): Promise<{ propKey: keyof t; success: boolean }[]> {
    const res: { propKey: keyof t; success: boolean }[] = [];

    for await (const prop of props) {
      const propKey = prop[0];
      const propValue = prop[1];
      const success = await this.modifyProp(key, propKey, propValue);
      res.push({
        propKey,
        success,
      });
    }

    return res;
  }

  public async rename(oldKey: string, newKey: string): Promise<boolean> {
    // autoShard
    await this.autoShard();

    // first check if key exists in any shard
    const shard = await this.getShardByKey(oldKey); // checks if it is in cache first then if not it calls Shard.writer.read

    if (!shard) {
      Debugger.error(
        this.databaseOptions,
        'Document.rename',
        `Cannot locate key to rename key in Document "${this.name}" with key "${oldKey}".`
      );

      return false; // if it does not exist return false as it fails
    }
    // ... exists in  shard

    // check if is immutable
    if (
      this.databaseOptions.hiddenProps?.enableImmutable &&
      shard.writer.data[oldKey].__immutable
    ) {
      Debugger.error(
        this.databaseOptions,
        'Document.rename',
        `Failed to rename immutable item.`
      );
      return false;
    }

    // rename to shard
    shard.writer.data[oldKey].key = newKey;
    delete Object.assign(shard.writer.data, {
      [newKey]: shard.writer.data[oldKey],
    })[oldKey];

    // add modifiedDate hidden prop if enabled
    if (this.databaseOptions.hiddenProps?.enableModifiedDate) {
      shard.writer.data[newKey].__modifiedDate = Date.now();
    }

    // write shard
    await shard.writer.write();

    Debugger.log(
      this.databaseOptions,
      'Document.rename',
      `Renamed key in Document "${this.name}"'s Shard "${shard.num}".`
    );

    // cache
    this.cache.rename(oldKey, newKey);

    // index
    const index = this.indexer.getIndexByKey(oldKey);
    if (index) {
      this.indexer.index[index].key = newKey;
    }

    return true;
  }

  public async modifyAndRename(
    oldKey: string,
    newKey: string,
    newValue: t
  ): Promise<[resModify: boolean, resRename: boolean]> {
    const resModify = await this.modify(oldKey, newValue);
    const resRename = await this.rename(oldKey, newKey);

    return [resModify, resRename];
  }

  public async keyExists(key: string): Promise<boolean> {
    // first check if key exists in any shard
    const shard = await this.getShardByKey(key); // checks if it is in cache first then if not it calls Shard.writer.read

    if (!shard) {
      return false; // if it does not exist return false as it fails
    }
    // ... exists in shard

    Debugger.log(
      this.databaseOptions,
      'Document.keyExists',
      `Key "${key}" exists in Document "${this.name}"'s Shard "${shard.num}".`
    );

    return true;
  }

  public async searchExact(key: string): Promise<t | false> {
    // first check if key exists in any shard
    const shard = await this.getShardByKey(key); /// checks if it is in cache first then if not it calls Shard.writer.read

    if (!shard) {
      Debugger.error(
        this.databaseOptions,
        'Document.searchExact',
        `Cannot search exact key in Document "${this.name}" with key "${key}".`
      );

      return false; // if it does not exist return false as it fails
    }
    // ... exists in shard

    const item: t | false =
      this.cache.get(key)?.value || shard.writer.data[key].value || false; // try cache, then try shard, then false

    Debugger.log(
      this.databaseOptions,
      'Document.searchExact',
      `Found exact item in Document "${this.name}"'s Shard "${shard.num}".`
    );

    return item;
  }

  public async searchExactMany(
    keys: string[]
  ): Promise<({ key: string; value: t } | false)[]> {
    const results: ({ key: string; value: t } | false)[] = [];

    for await (const key of keys) {
      const success: false | t = await this.searchExact(key);
      if (success) {
        results.push({ key: key, value: success });
      } else {
        results.push(false);
      }
    }

    Debugger.log(
      this.databaseOptions,
      'Document.searchExactMany',
      `Found many items in Document "${this.name}".`
    );

    return results;
  }

  public async searchFaceted<m extends keyof t>(
    propKey: m,
    value: t[m]
  ): Promise<t[]> {
    const res: t[] = [];

    await this.each(async (item) => {
      if (item.value[propKey] === value) {
        res.push(item.value);
      }
    });

    return res;
  }

  public async searchSatisfies(
    satisfier: (item: {
      key: string;
      value: t;
      hiddenProps: KiteTypes.Database.HiddenProps;
    }) => Promise<boolean>
  ): Promise<t[]> {
    const res: t[] = [];

    await this.each(async (item) => {
      if (await satisfier(item)) {
        res.push(item.value);
      }
    });

    return res;
  }

  public async searchKeywords(
    keywords: string[],
    mustHaveAll?: boolean,
    matchCase = false
  ): Promise<t[]> {
    return await this.searchSatisfies(async (item) => {
      if (mustHaveAll) {
        if (matchCase) {
          return keywords.every((keyword) => item.key.includes(keyword));
        } else {
          return keywords.every((keyword) =>
            item.key.toLowerCase().includes(keyword)
          );
        }
      }

      for await (const keyword of keywords) {
        if (matchCase) {
          return item.key.includes(keyword);
        } else {
          return item.key.toLowerCase().includes(keyword);
        }
      }

      return false;
    });
  }

  public async searchPattern(regex: RegExp): Promise<t[]> {
    return await this.searchSatisfies(async (item) => {
      return regex.test(item.key);
    });
  }

  public async searchIndex(index: string): Promise<t | null> {
    return (await this.indexer.get(index))?.value || null;
  }

  public async sort(sorter: (a: t, b: t) => number): Promise<t[]> {
    const all: t[] = [];
    let res: t[] = [];

    await this.each(async (item) => {
      all.push(item.value);
    });

    res = all.sort(sorter);

    return res;
  }

  public async makeImmutable(key: string): Promise<boolean> {
    if (!this.databaseOptions.hiddenProps?.enableImmutable) {
      Debugger.error(
        this.databaseOptions,
        'Document.makeImmutable',
        `Cannot make key immutable, Database.options.hiddenProps.enableImmutable is not truthy.`
      );
      return false;
    }

    // first check if key exists in any shard
    const shard = await this.getShardByKey(key); /// checks if it is in cache first then if not it calls Shard.writer.read

    if (!shard) {
      Debugger.error(
        this.databaseOptions,
        'Document.makeImmutable',
        `Cannot make key immutable, cannot search key in Document "${this.name}" with key "${key}".`
      );

      return false; // if it does not exist return false as it fails
    }
    // ... exists in shard

    // make immutable
    shard.writer.data[key].__immutable = true;

    await shard.writer.write();

    return true;
  }

  public async makeMutable(key: string): Promise<boolean> {
    if (!this.databaseOptions.hiddenProps?.enableImmutable) {
      Debugger.error(
        this.databaseOptions,
        'Document.makeMutable',
        `Cannot make key mutable, Database.options.hiddenProps.enableImmutable is not truthy.`
      );
      return false;
    }

    // first check if key exists in any shard
    const shard = await this.getShardByKey(key); /// checks if it is in cache first then if not it calls Shard.writer.read

    if (!shard) {
      Debugger.error(
        this.databaseOptions,
        'Document.makeMutable',
        `Cannot make key mutable, cannot locate key in Document "${this.name}" with key "${key}".`
      );

      return false; // if it does not exist return false as it fails
    }
    // ... exists in shard

    // make immutable
    shard.writer.data[key].__immutable = false;

    await shard.writer.write();

    return true;
  }

  public async hiddenProps(
    key: string
  ): Promise<KiteTypes.Database.HiddenProps | null> {
    // first check if key exists in any shard
    const shard = await this.getShardByKey(key); /// checks if it is in cache first then if not it calls Shard.writer.read

    if (!shard) {
      Debugger.error(
        this.databaseOptions,
        'Document.hiddenProps',
        `Cannot get hiddenProps of key, cannot search key in Document "${this.name}" with key "${key}".`
      );

      return null; // if it does not exist return null as it fails
    }

    return await shard.writer.hiddenProps(key);
  }

  // end main methods

  // add to index
  public async addIndex(index: string, key: string): Promise<boolean> {
    const item = await this.searchExact(key);

    if (item) {
      await this.indexer.add(index, key, item);
      Debugger.log(
        this.databaseOptions,
        'Document.addIndex',
        'Added item to Indexer.index.'
      );
      return true;
    } else {
      Debugger.error(
        this.databaseOptions,
        'Document.addIndex',
        'Cannot add item to Indexer.index, no item with that key exists.'
      );
      return false;
    }
  }

  // remove from index
  public async removeIndex(index: string): Promise<boolean> {
    const result = await this.indexer.remove(index);

    if (result) {
      Debugger.log(
        this.databaseOptions,
        'Document.removeIndex',
        'Removed item from Indexer.index.'
      );
    } else {
      Debugger.error(
        this.databaseOptions,
        'Document.removeIndex',
        'Cannot remove item from Indexer.index, no item with that key exists.'
      );
    }

    return result;
  }

  // loops thru every piece of data in every shard and if exists in cache it will get it from cache
  public async each(
    cb: (
      item: {
        key: string;
        value: t;
        hiddenProps: KiteTypes.Database.HiddenProps;
      },
      shard: {
        num: number;
        path: string;
      }
    ) => Promise<unknown>
  ) {
    // first loop cache
    for (const key in this.cache.table) {
      if (Object.prototype.hasOwnProperty.call(this.cache.table, key)) {
        const cache = this.cache.table[key];
        await cb(
          { key, value: cache.value, hiddenProps: cache.hiddenProps },
          {
            num: cache.shardNum,
            path: cache.shardPath,
          }
        );

        continue;
      }
    }

    for await (const shard of this.shards) {
      for (const key in shard.writer.data) {
        // check key in cache
        if (this.cache.has(key)) {
          // continue as it was already called

          continue;
        }

        if (Object.prototype.hasOwnProperty.call(shard.writer.data, key)) {
          const value = shard.writer.data[key].value;
          const hiddenProps: KiteTypes.Database.HiddenProps =
            shard.writer.data[key];
          await cb(
            { key, value, hiddenProps },
            {
              num: shard.num,
              path: shard.path,
            }
          );
        }
      }
    }
  }
}
