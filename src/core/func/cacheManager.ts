import { KiteTypes } from '../..';

export default class CacheManager<t> {
  public cache: Record<string, KiteTypes.CacheManager.CacheTable<t>> = {};

  constructor(public readonly options: KiteTypes.CacheManager.Options) {}

  public get(key: string) {
    return this.cache[key] || null;
  }

  public put(key: string, value: t) {
    if (this.get(key) === null) {
      this.cache[key] = {
        key,
        value,
        added: Date.now(),
        accessed: undefined,
        changed: undefined,
        expires: Date.now() + this.options.expiresAfterMS,
      };
    }
  }

  public delete(key: string) {
    if (this.get(key)) {
      delete this.cache[key];
    }
  }

  public modify(key: string, newValue: t) {
    const item = this.get(key);

    if (item) {
      this.cache[key].value = newValue;
      this.cache[key].changed = Date.now();
    }
  }

  public check(key: string) {
    const item = this.get(key);

    if (item) {
      const expires = item.expires;

      // time now is past or equal to expiration date
      if (Date.now() >= expires) {
        this.delete(key);
      } else {
        return;
      }
    }
  }
}
