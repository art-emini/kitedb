import { KiteTypes } from '..';
import Writer from './func/writer';

export default class Shard<t> {
  public readonly writer: Writer<t>;
  public capped: boolean;

  constructor(
    public readonly num: number,
    public readonly path: string,
    public readonly databaseOptions: KiteTypes.Database.Options,
    public readonly cacheOptions: KiteTypes.CacheManager.Options
  ) {
    this.writer = new Writer(this.path, databaseOptions, this.cacheOptions);
    this.capped = false;
  }
}
