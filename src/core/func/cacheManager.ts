import { KiteTypes } from '../..';
import Debugger from '../misc/debugger';
import Shard from '../shard';

export default class CacheManager<t> {
  public table: Record<string, KiteTypes.CacheManager.CacheTableItem<t>> = {};

  public expiryClock: unknown | number;

  constructor(
    public readonly documentPath: string,
    public readonly databaseOptions: KiteTypes.Database.Options,
    public readonly options: KiteTypes.CacheManager.Options
  ) {
    this.expiryClock = setInterval(async () => {
      Debugger.log(
        this.databaseOptions,
        'Document.CacheManager.expiryClock',
        'Checking expiry dates in cache.'
      );
      for (const key in this.table) {
        this.check(key);
      }
    }, this.options.checkInterval || 1 * 60000); // 1 * 60000 = 1 min
  }

  public get(key: string) {
    const cached = this.table[key];

    if (cached) {
      cached.accessed = Date.now();
    }

    return cached ? cached : null;
  }

  public has(key: string) {
    const cached = this.table[key] || null;

    if (cached) {
      cached.accessed = Date.now();
    }

    return cached ? true : false;
  }

  public put(
    key: string,
    value: t,
    hiddenProps: KiteTypes.Database.HiddenProps,
    shard: Shard<t>
  ) {
    if (!this.has(key)) {
      this.table[key] = {
        key,
        value,

        shardNum: shard.num,
        shardPath: shard.path,

        hiddenProps: hiddenProps,

        added: Date.now(),
        accessed: undefined,
        modified: undefined,
        expires: Date.now() + this.options.expiresAfterMS,
      };
    }
  }

  public delete(key: string) {
    if (this.has(key)) {
      delete this.table[key];
    }
  }

  public modify(key: string, newValue: t) {
    const item = this.get(key);

    if (item) {
      this.table[key].value = newValue;
      this.table[key].modified = Date.now();
    }
  }

  public modifyProp<m extends keyof t>(
    key: string,
    propKey: m,
    propValue: t[m]
  ) {
    const item = this.get(key);

    if (item) {
      this.table[key].value[propKey] = propValue;
      this.table[key].modified = Date.now();
    }
  }

  public rename(oldKey: string, newKey: string) {
    if (this.get(oldKey)) {
      delete Object.assign(this.table, {
        [newKey]: this.table[oldKey],
      })[oldKey];
      this.table[newKey].modified = Date.now();
      return true;
    } else {
      return false;
    }
  }

  public check(key: string) {
    const item = this.get(key);

    if (item) {
      const expires = item.expires;

      // time now is past or equal to expiration date
      if (Date.now() >= expires) {
        this.delete(key);
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }

  public each(
    cb: (
      cached: KiteTypes.CacheManager.CacheTableItem<t>,
      key: string
    ) => unknown
  ) {
    for (const key in this.table) {
      if (Object.prototype.hasOwnProperty.call(this.table, key)) {
        const cached = this.table[key];
        cb(cached, key);
      }
    }
  }
}
