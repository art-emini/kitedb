export default class Indexer<t> {
  public index: Record<string, { key: string; value: t }> = {};

  public add(index: string, key: string, value: t): boolean {
    if (!this.has(index)) {
      this.index[index] = {
        key,
        value,
      };
      return true;
    } else {
      return false;
    }
  }

  public remove(index: string): boolean {
    if (this.has(index)) {
      delete this.index[index];
      return true;
    } else {
      return false;
    }
  }

  public modify(
    index: string,
    newItem: {
      key: string;
      value: t;
    }
  ): boolean {
    if (this.has(index)) {
      this.index[index] = newItem;
      return true;
    } else {
      return false;
    }
  }

  public modifyProp<m extends keyof t>(
    index: string,
    propKey: m,
    propValue: t[m]
  ): boolean {
    if (this.has(index)) {
      this.index[index].value[propKey] = propValue;
      return true;
    } else {
      return false;
    }
  }

  public has(index: string): boolean {
    return this.index[index] ? true : false;
  }

  public get(index: string): {
    key: string;
    value: t;
  } | null {
    return this.index[index] ? this.index[index] : null;
  }

  public getByKey(key: string): { key: string; value: t } | null {
    const index = this.getIndexByKey(key);
    if (index) {
      return this.index[index];
    } else {
      return null;
    }
  }

  public getIndexByKey(key: string): string | null {
    const item = Object.values(this.index).find((v) => v.key === key);
    const s = Object.keys(this.index).find((key) => this.index[key] === item);

    return s || null;
  }
}
