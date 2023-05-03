# KiteDB Documentation // API

Welcome to the KiteDB Documentation API Page!

| [Home](./index.md) |
[Getting Started](gettingStarted.md) |
[Simple Examples](examples.md) |
[Scaling](scaling.md) |

## Table of Contents

- [KiteDB Documentation // API](#kitedb-documentation--api)
  - [Table of Contents](#table-of-contents)
  - [What is a Document-Oriented Database](#what-is-a-document-oriented-database)
  - [KiteDB Structure](#kitedb-structure)
  - [Scaling](#scaling)
  - [Main Exports](#main-exports)
    - [KiteDB](#kitedb)
    - [KiteTypes](#kitetypes)
  - [Database](#database)
    - [Database Constructor](#database-constructor)
    - [Database Properties](#database-properties)
      - [Database options](#database-options)
      - [Database collections](#database-collections)
      - [Database isLoaded](#database-isloaded)
      - [Database \_\_backups](#database-__backups)
      - [Database analytics](#database-analytics)
    - [Database Methods](#database-methods)
      - [Database load](#database-load)
      - [Database backup](#database-backup)
      - [Database restore](#database-restore)
      - [Database collection](#database-collection)
      - [Database getCollection](#database-getcollection)
      - [Database getCollectionIndex](#database-getcollectionindex)
      - [Database removeCollection](#database-removecollection)
      - [Database removeCollections](#database-removecollections)
  - [Collection](#collection)
    - [Collection Constructor](#collection-constructor)
    - [Collection Properties](#collection-properties)
      - [Collection name](#collection-name)
      - [Collection path](#collection-path)
      - [Collection databaseOptions](#collection-databaseoptions)
      - [Collection cacheOptions](#collection-cacheoptions)
      - [Collection documents](#collection-documents)
    - [Collection Methods](#collection-methods)
      - [Collection load](#collection-load)
      - [Collection document](#collection-document)
      - [Collection getDocument](#collection-getdocument)
      - [Collection getCollectionIndex](#collection-getcollectionindex)
      - [Collection removeDocument](#collection-removedocument)
      - [Collection removeDocuments](#collection-removedocuments)
  - [Document](#document)
    - [Document Constructor](#document-constructor)
    - [Document Properties](#document-properties)
      - [Document name](#document-name)
      - [Document path](#document-path)
      - [Document databaseOptions](#document-databaseoptions)
      - [Document cacheOptions](#document-cacheoptions)
      - [Document shards](#document-shards)
      - [Document cache](#document-cache)
      - [Document indexer](#document-indexer)
    - [Document Methods](#document-methods)
      - [Document load](#document-load)
      - [Document autoShard](#document-autoshard)
      - [Document shard](#document-shard)
      - [Document getShardByNum](#document-getshardbynum)
      - [Document getShardByKey](#document-getshardbykey)
      - [Document getSmallestShard](#document-getsmallestshard)
      - [Document getBiggestShard](#document-getbiggestshard)
      - [Document getShardsAscendingSize](#document-getshardsascendingsize)
      - [Document add](#document-add)
      - [Document addMany](#document-addmany)
      - [Document remove](#document-remove)
      - [Document removeMany](#document-removemany)
      - [Document modify](#document-modify)
      - [Document modifyMany](#document-modifymany)
      - [Document modifyProp](#document-modifyprop)
      - [Document modifyProps](#document-modifyprops)
      - [Document rename](#document-rename)
      - [Document modifyAndRename](#document-modifyandrename)
      - [Document keyExists](#document-keyexists)
      - [Document searchExact](#document-searchexact)
      - [Document searchExactMany](#document-searchexactmany)
      - [Document searchFaceted](#document-searchfaceted)
      - [Document searchSatisfies](#document-searchsatisfies)
      - [Document searchKeywords](#document-searchkeywords)
      - [Document searchPattern](#document-searchpattern)
      - [Document searchIndex](#document-searchindex)
      - [Document sort](#document-sort)
      - [Document makeImmutable](#document-makeimmutable)
      - [Document makeMutable](#document-makemutable)
      - [Document hiddenProps](#document-hiddenprops)
      - [Document addIndex](#document-addindex)
      - [Document removeIndex](#document-removeindex)
      - [Document each](#document-each)
  - [Shard](#shard)
    - [Shard Constructor](#shard-constructor)
    - [Shard Properties](#shard-properties)
      - [Shard num](#shard-num)
      - [Shard path](#shard-path)
      - [Shard databaseOptions](#shard-databaseoptions)
      - [Shard writer](#shard-writer)
      - [Shard capped](#shard-capped)
  - [Writer](#writer)
    - [Writer Constructor](#writer-constructor)
    - [Writer Properties](#writer-properties)
      - [Writer path](#writer-path)
      - [Writer databaseOptions](#writer-databaseoptions)
      - [Writer data](#writer-data)
      - [Writer size](#writer-size)
      - [Writer sizeMB](#writer-sizemb)
    - [Writer Methods](#writer-methods)
      - [Writer write](#writer-write)
      - [Writer read](#writer-read)
      - [Writer hasKey](#writer-haskey)
      - [Writer hasValue](#writer-hasvalue)
      - [Writer hiddenProps](#writer-hiddenprops)
      - [Writer updateSize](#writer-updatesize)
  - [CacheManager](#cachemanager)
    - [CacheManager Constructor](#cachemanager-constructor)
    - [CacheManager Properties](#cachemanager-properties)
      - [CacheManager documentPath](#cachemanager-documentpath)
      - [CacheManager databaseOptions](#cachemanager-databaseoptions)
      - [CacheManager options](#cachemanager-options)
      - [CacheManager table](#cachemanager-table)
      - [CacheManager expiryClock](#cachemanager-expiryclock)
    - [CacheManager Methods](#cachemanager-methods)
      - [CacheManager get](#cachemanager-get)
      - [CacheManager has](#cachemanager-has)
      - [CacheManager put](#cachemanager-put)
      - [CacheManager delete](#cachemanager-delete)
      - [CacheManager modify](#cachemanager-modify)
      - [CacheManager modifyProp](#cachemanager-modifyprop)
      - [CacheManager rename](#cachemanager-rename)
      - [CacheManager check](#cachemanager-check)
      - [CacheManager each](#cachemanager-each)
  - [Indexer](#indexer)
    - [Indexer Properties](#indexer-properties)
      - [Indexer index](#indexer-index)
    - [Indexer Methods](#indexer-methods)
      - [Indexer add](#indexer-add)
      - [Indexer remove](#indexer-remove)
      - [Indexer modify](#indexer-modify)
      - [Index modifyProp](#index-modifyprop)
      - [Indexer has](#indexer-has)
      - [Indexer get](#indexer-get)
      - [Indexer getByKey](#indexer-getbykey)
      - [Indexer getIndexByKey](#indexer-getindexbykey)
  - [Analytics](#analytics)
    - [Analytics Constructor](#analytics-constructor)
    - [Analytics Properties](#analytics-properties)
      - [Analytics root](#analytics-root)
    - [Analytics Methods](#analytics-methods)
      - [Analytics cpuUsage](#analytics-cpuusage)
      - [Analytics cpuCount](#analytics-cpucount)
      - [Analytics memTotal](#analytics-memtotal)
      - [Analytics memUsage](#analytics-memusage)
      - [Analytics memFree](#analytics-memfree)
      - [Analytics netstat](#analytics-netstat)
      - [Analytics os](#analytics-os)
      - [Analytics uptime](#analytics-uptime)
      - [Analytics rootSize](#analytics-rootsize)

## What is a Document-Oriented Database

A document-oriented database is a database that stores information in documents.

## KiteDB Structure

The structure of a KiteDB Database is as follows:

- Database Root/
  - Collection/
    - Document/
      - shard-0.kite
      - shard-1.kite
      - shard-*.kite
      - ...
    - ...
  - Collection/
    - Document/
      - ...
    - ...

Collections & Documents are both folders & data is stored in a Document's Shards.

## [Scaling](scaling.md)

## Main Exports

### KiteDB

The default export.

```ts

{
  Database: Database,
  Core: {
    Collection: Collection,
    Document: Document,
    Shard: Shard,
  },
  Func: {
    Writer: Writer,
    CacheManager: CacheManager,
  },
  Misc: {
    Debugger: Debugger,
    Analytics: Analytics,
  },
}

```

### KiteTypes

Types used by KiteDB.

```ts

export namespace KiteTypes {
  // main types
  export namespace Database {
    export interface HiddenProps {
      __immutable?: boolean;
      __addedDate?: number;
      __modifiedDate?: number;
    }

    // how data is structured in a Schema
    export interface SchemaItem<t> extends HiddenProps {
      key: string;
      value: t;
    }

    // Writer<t>.data extends Schema<t>
    export type Schema<t> = Record<string, SchemaItem<t>>;

    // Database config options
    export interface Options {
      root: string; // path to where data should be stored

      cache: KiteTypes.CacheManager.Options; // CacheManager config options

      autoSharding?: {
        enabled: boolean; // enable/disable auto sharding
        maxShardSizeMB?: number; // max shard file size in megabytes, creates new shard when reached
        maxShardSize?: number; // max shard file size in bytes, creates new shard when reached
      };

      debugging?: {
        logs: boolean; // enable/disable KiteDB.Misc.Debugger logs
        warnings: boolean; // enable/disable KiteDB.Misc.Debugger warnings
        errors: boolean; // enable/disable KiteDB.Misc.Debugger errors
        maxTrace?: number; // max logs/warnings/errors saved in the __debuggerTrace array, default: 1000
      };

      backup?: {
        root: string; // where to store Database backups
        maxBackups?: number; // max amount of backups to be stored, if passed oldest backup is deleted
        autoBackupInterval?: number; // how often, in milliseconds, to backup the Database 
        dump?: boolean; // enable/disable backing Database when a fatal error occurs causing a dumping of logs + backup
      };

      hiddenProps?: {
        enableImmutable?: boolean; // enable/disable making data item immutable or mutable
        enableAddedDate?: boolean; // enable/disable storing when data item was added
        enableModifiedDate?: boolean; // enable/disable storing when data item was last modified
      };
    }

    // this is what is dumped into a json file in a backup
    export interface BackupMeta {
      autoBackup: boolean; // if it was an auto backup
      date: string; // date of backup
      dateMS: number; // data of backup in milliseconds
      dir: string; // path to this backup folder
      dump: boolean; // if it was a dump
    }

    // this is what is in a json file in the Database root if the Database was restored from a backup
    export interface RestoreMeta {
      date: string; // date of restore
      dateMS: number; // date of restore in milliseconds
      restoreDir: string; // path of backup in which was restored from
    }
  }

  // CacheManager types
  export namespace CacheManager {
    // each item in a the CacheTable
    export interface CacheTableItem<t> {
      key: string; // key in a shard
      value: t; // value in a shard

      shardNum: number; // shard num of in which it is located
      shardPath: string; // shard file path of which it is located

      hiddenProps: KiteTypes.Database.HiddenProps; // any hidden props it might have

      added: number; // when the cache was added to the CacheManager.cache, in milliseconds
      accessed: number | undefined; // last time cache was accessed, if ever accessed, in milliseconds
      modified: number | undefined; // last time cache was modified, if ever modified, in milliseconds
      expires: number; // when the cache is automatically removed from the CacheManager.cache,  in milliseconds
    }

    export interface Options {
      expiresAfterMS: number; // how long after the cache being added to the CacheManager.table will expire, in milliseconds
      checkInterval?: number; // how often to check the expiry of cache items, in milliseconds
    }
  }
}

```

## Database

The Database class.

### Database Constructor

Creates a new Database instance.

```ts

constructor(
  public readonly options: KiteTypes.Database.Options // Database config
)

```

### Database Properties

#### Database options

The option config object.

```ts

public readonly options: KiteTypes.Database.Options;

```

#### Database collections

Array of all added/loaded Collections that exist.

```ts

public collections: Collection[];

```

#### Database isLoaded

Determines if Database.load has been called, defaults to false.

```ts

public isLoaded: boolean = false;

```

#### Database __backups

Array of KiteTypes.Database.BackupMeta[], information about backups that exist.

```ts

public __backups: KiteTypes.Database.BackupMeta[];

```

#### Database analytics

An Analytics instance.

```ts

public analytics: Analytics;

```

### Database Methods

#### Database load

This method must be called before anything else. This calls for the loading of all collections and its documents and its shards.

```ts


public async load(): Promise<boolean> // returns a success boolean

```

#### Database backup

This method creates a backup of the entire Database root, if Database.options.backup.root is passed.

```ts

public async backup(
  __auto?: boolean, // do not pass manually, is set true when the Database automatically backups up
  // do not pass manually, object about the context and error of a fatal error causing a dump, is passed if Database.backup.dump is true and a fatal error occurred
  __dump?: { 
    context: string; // context of the dump, where the fatal error occurred
    error: unknown; // the fatal error message that caused the dump
  },
  __priorRestore?: boolean // do not pass manually, is set to true when Database.restore(backupPriorRestore === true)
): Promise<boolean> // returns a success boolean

```

#### Database restore

This method restores the Database to the latest backup or a specific backup.

```ts

public async restore(
  backupPriorRestore: boolean, // determines if the Database should be backed up before restore
  backup?: string // optional, a path to a specific backup to restore from
): Promise<boolean> // returns a success boolean

```

#### Database collection

This method creates/adds a Collection to the Database.
Creates a directory in the Database root, if does not already exist or is not ran from Database.load.

```ts

public async collection(
  name: string, // name of the Collection
  __isLoad = false // do not set manually, is true when called by Database.load
): Promise<Collection> // returns a Collection instance

```

#### Database getCollection

This method retrieves a Collection instance or null based on a passed Collection name.

```ts

public async getCollection(
  name: string // name of the Collection to find and get
): Promise<Collection | null> // returns a Collection instance or null if does not exist

```

#### Database getCollectionIndex

This method retrieves the index of a Collection in Database.collections array or null based on a passed Collection name.

```ts

public async getCollectionIndex(
  name: string // name of the Collection to find its index
): Promise<number | null> // returns the index of a Collection in Database.collections array or null if does not exist

```

#### Database removeCollection

This method removes/deletes a Collection from Database.collections & its directory & contents from Database.root.

```ts

public async removeCollection(
  name: string // find & get Collection by name and remove/delete it
): Promise<boolean> // returns a success boolean

```

#### Database removeCollections

This method removes/deletes many Collections from Database.collections & its directory & contents from Database.root.

```ts

public async removeCollections(
  names: string[] // find & get Collections by name and remove/delete them
): Promise<boolean[]> // returns a success boolean array

```

## Collection

The Collection class. Represents a Collection folder on disk, holds Documents.

### Collection Constructor

Creates a new Collection instance.

```ts

constructor(
  public readonly name: string, // name of Collection
  public readonly path: string, // path of Collection folder in Database root
  public readonly databaseOptions: KiteTypes.Database.Options, // Database.options
  public readonly cacheOptions: KiteTypes.CacheManager.Options // CacheManager option config object which is passed down to created/added Documents
)

```

### Collection Properties

#### Collection name

The Collection name.

```ts

public readonly name: string;

```

#### Collection path

The path to the folder in the Database root.

```ts

public readonly path: string;

```

#### Collection databaseOptions

The Database option config object.

```ts

public databaseOptions: KiteTypes.Database.Options;

```

#### Collection cacheOptions

The CacheManager option config object, passed to created Documents.

```ts

public readonly cacheOptions: KiteTypes.CacheManager.Options

```

#### Collection documents

Array of all added/loaded Documents in the Collection that exist.

```ts

public documents: Document<unknown>[];

```

### Collection Methods

#### Collection load

This method is called by Database.load, loads Documents from disk into the Collection.

```ts


public async load(): Promise<void>;

```

#### Collection document

This method creates/adds a Document to the Collection.
Creates a directory in the Collection path, if does not already exist.

```ts

public async document<t>( // takes a schema to follow for the Document
  name: string, // name of the Document
): Promise<Document<t>> // returns a Document instance

```

#### Collection getDocument

This method retrieves a Document instance or null based on a passed Document name.

```ts

public async getDocument<t>(
  name: string // name of the Document to find and get
): Promise<Document | null> // returns a Document instance or null if does not exist

```

#### Collection getCollectionIndex

This method retrieves the index of a Document in Collection.documents array or null based on a passed Document name.

```ts

public async getDocumentIndex(
  name: string // name of the Document to find its index
): Promise<number | null> // returns the index of a Document in Collection.documents array or null if does not exist

```

#### Collection removeDocument

This method removes/deletes a Document from Collection.documents & its directory & contents from Collection.path.

```ts

public async removeDocument(
  name: string // find & get Document by name and remove/delete it
): Promise<boolean> // returns a success boolean

```

#### Collection removeDocuments

This method removes/deletes many Documents from Collection.documents & its directory & contents from Collection.path.

```ts

public async removeDocument(
  names: string[] // find & get Documents by name and remove/delete them
): Promise<boolean[]> // returns a success boolean array

```

## Document

The Document class. Represents a Document folder in a Collection folder on disk.

### Document Constructor

Creates a new Document instance. Class takes a generic for the schema.

```ts

constructor(
  public readonly name: string, // name of Document
  public readonly path: string, // path of Document folder in Collection path
  public readonly databaseOptions: KiteTypes.Database.Options, // Database.options
  public readonly cacheOptions: KiteTypes.CacheManager.Options // CacheManager option config object
)

```

### Document Properties

#### Document name

The Document name.

```ts

public readonly name: string;

```

#### Document path

The path to the folder in the Collection path.

```ts

public readonly path: string;

```

#### Document databaseOptions

The Database option config object.

```ts

public databaseOptions: KiteTypes.Database.Options;

```

#### Document cacheOptions

The CacheManager option config object.

```ts

public readonly cacheOptions: KiteTypes.CacheManager.Options

```

#### Document shards

Array of all added/loaded Shards in the Document that exist.

```ts

public shards: Shard<t>[];

```

#### Document cache

A CacheManager instance for caching.

```ts

public cache: CacheManager<t>;

```

#### Document indexer

An Indexer instance for indexing.

```ts

public indexer: Indexer<t>;

```

### Document Methods

#### Document load

This method is called by Database.load, loads Shards from disk into the Document.

```ts


public async load(): Promise<void>;

```

#### Document autoShard

This method checks all each Shard in Document.shards to check if their size exceeds Database.config.autoSharding.maxShardSize(MB).
If a Shard does exceed its max size, then the shard is capped and another Shard is created.
If a Shard is already capped then becomes less than the max size, the Shard.capped property becomes false.
Only called if Database.config.autoSharding.enabled is truthy.

```ts

public async autoShard(): Promise<void>;

```

#### Document shard

This method creates another Shard instance and Shard file to the Document.path folder, if it does not already exist.

```ts

public async shard(
  preexistingName?: string, // do not pass manually, this is passed on Database.load
  __isLoad = false, // do not pass manually, this is passed on Database.load
  __auto = false // do not pass manually, this is passed on Document.autoShard
): Promise<Shard<t>> // returns a Shard instance

```

#### Document getShardByNum

This method finds and gets a Shard by its Shard.num property.

```ts

public async getShardByNum(
  num: number // Shard.num
): Promise<Shard<t> | null>; // returns a Shard or null if not found

```

#### Document getShardByKey

This method finds and gets a Shard by searching in Shard.writer.data property for a data key.

```ts

public async getShardByKey(
  dataKey: string // data key
): Promise<Shard<t> | null>; // returns a Shard or null if not found

```

#### Document getSmallestShard

This method returns the Shard with the smallest file size.

```ts

public async getSmallestShard(): Promise<Shard<t>>; // returns smallest Shard by file size

```

#### Document getBiggestShard

This method returns the Shard with the biggest file size.

```ts

public async getBiggestShard(): Promise<Shard<t>>; // returns biggest Shard by file size

```

#### Document getShardsAscendingSize

This method returns the Document.shards property but sorted in an ascending order by the Shard file size.

```ts

public async getShardsAscendingSize(): Promise<Shard<t>[]>; // returns  Shard array by ascending file size

```

#### Document add

This method adds a key-value pair to the smallest Shard, if key does not already exist.

```ts

public async add(
  key: string, // key
  value: t // value
): Promise<boolean> // returns a success boolean

```

#### Document addMany

This method adds an array of key-value pairs to the smallest Shard, if key does not already exist.

```ts

public async addMany(
  items: { key: string; value: t }[] // array of key-value pairs to add
): Promise<{ key: string; success: boolean }[]> // returns an array of objects containing the key and a success boolean

```

#### Document remove

This method remove a key-value pair, by key, from the Shard its located in, if key does exist.

```ts

public async remove(
  key: string // key of key-value pair to find and remove
): Promise<boolean> // returns a success boolean

```

#### Document removeMany

This method remove a key-value pair, by key, from the Shard its located in, if key does exist.

```ts

public async removeMany(
  keys: string[] // array of keys of key-value pairs to find and remove
): Promise<{ key: string; success: boolean }[]> // returns an array of objects containing the key and a success boolean

```

#### Document modify

This method finds a key-value pair, by key, and changes its value.

```ts

public async modify(
  key: string, // key
  newValue: t // new value to set
): Promise<boolean> // returns a success boolean

```

#### Document modifyMany

This method finds an array of key-value pair, by keys, and changes their values.

```ts

public async modifyMany(
  items: { key: string; newValue: t }[] // array of objects containing the key & the new value to set
): Promise<{ key: string; success: boolean }[]> // returns an array of objects containing the key and a success boolean

```

#### Document modifyProp

This method finds a key-value pair, by key, and changes a property.

```ts

public async modifyProp<m extends keyof t>(
  key: string, // key
  propKey: m, // property key
  propValue: t[m] // new value for property to be set
): Promise<boolean> // returns a success boolean

```

#### Document modifyProps

This method finds a key-value pair, by key, and changes an array of properties.

```ts

public async modifyProps(
  key: string, // key
  props: [keyof t, t[keyof t]][] // array of arrays which at indexes have: 0: propertyKey, 1: new propertyValue
): Promise<{ propKey: keyof t; success: boolean }[]> // returns an array of objects that include the propKey & a success boolean

```

#### Document rename

This method renames a key to a new key.

```ts

public async rename(
  oldKey: string, // key to find
  newKey: string // new key
): Promise<boolean> // returns a success boolean

```

#### Document modifyAndRename

This calls Document.modify then Document.rename.

```ts

public async modifyAndRename(
  oldKey: string, // key to find
  newKey: string, // new key
  newValue: t // new value to set
): Promise<[resModify: boolean, resRename: boolean]> // returns a success array in which [0] is the result boolean of the modification, and [1] is the result of the renaming

```

#### Document keyExists

This method checks if a key exists in any of the Document's Shards.

```ts

public async keyExists(
  key: string // key to check
): Promise<boolean> // returns a success boolean

```

#### Document searchExact

This method searches & gets a value by the exact key.

```ts

public async searchExact(
  key: string // exact key to search for
): Promise<t | false> // returns value or false if it could not be found

```

#### Document searchExactMany

This method searches & gets values by an array of exact keys.

```ts

public async searchExactMany(
  keys: string[] // exact keys to search for
): Promise<({ key: string; value: t } | false)[]> // returns an array of key-value pairs & false

```

#### Document searchFaceted

This method searches for value properties and returns those data values.

```ts

public async searchFaceted<m extends keyof t>(
  propKey: m, // property to search for
  value: t[m] // what the value of that property must be
): Promise<t[]> // returns an array of data values

```

#### Document searchSatisfies

This method searches based on a passed satisfier boolean function.

```ts

public async searchSatisfies(
  satisfier: ( // satisfier function
    item: { // each item in the Document
      key: string; // key of item
      value: t; // value of item
      hiddenProps: KiteTypes.Database.HiddenProps; // hiddenProps of item
    }
  ) => Promise<boolean> // satisfier must return an Promise that returns a boolean
): Promise<t[]> // returns an array of data values that satisfy the satisfier

```

#### Document searchKeywords

This method searches for values based on keys that include an array of keywords.

```ts

public async searchKeywords(
  keywords: string[], // keywords to search by
  mustHaveAll?: boolean, // determines if the key must include all passed keywords
  matchCase = false // determines if letter case matters, defaults to false
): Promise<t[]> // returns an array of data values

```

#### Document searchPattern

This method searches for values by keys that match a regex pattern

```ts

public async searchPattern(
  regex: RegExp // a RegExp instance to test against
): Promise<t[]> // returns an array of data values

```

#### Document searchIndex

This method searches the Indexer.index by exact index.

```ts

public async searchIndex(
  index: string // index to search by
): Promise<t | null> // returns data value or null if not found in index

```

#### Document sort

This method gets all data stored in all shards and sorts them based on a passed sorter function.

```ts

public async sort(
  sorter: (a: t, b: t) => number // sorter function
): Promise<t[]> // returns a sorted array of all data stored

```

#### Document makeImmutable

This method makes a key-value pair immutable. Only if Database.options.hiddenProps.enableImmutable is truthy.

```ts

public async makeImmutable(
  key: string // key to search for an make immutable
): Promise<boolean> // returns a success boolean

```

#### Document makeMutable

This method makes a key-value pair mutable. Only if Database.options.hiddenProps.enableImmutable is truthy.

```ts

public async makeMutable(
  key: string // key to search for an make immutable
): Promise<boolean> // returns a success boolean

```

#### Document hiddenProps

This method returns the hiddenProps of an item by key.

```ts

public async hiddenProps(
  key: string // key to search for and get its hiddenProps
): Promise<KiteTypes.Database.HiddenProps | null> // returns hiddenProps if key found or null if key doesn't exist

```

#### Document addIndex

This method uses searchExact to get the data value of a key and uses hiddenProps to get the hiddenProps then adds all of it to Indexer.index.

```ts

public async addIndex(
  index: string, // index to store as
  key: string // key to search for to get its value & hidden props
): Promise<boolean> // returns a success boolean

```

#### Document removeIndex

This method calls Indexer.remove which searches for an index and removes it from Indexer.index.

```ts

public async removeIndex(
  index: string // index as stored
): Promise<boolean> // returns a success boolean

```

#### Document each

This method loops thru every piece of data in every Shard, but first checks if it is cached.

```ts

public async each(
  cb: ( // callback to call for each piece of data
    item: { // data item
      key: string; // key of item
      value: t; // value of item
      hiddenProps: KiteTypes.Database.HiddenProps; // hiddenProps of item
    },
    shard: { // in what Shard is the item located in
      num: number; // Shard.num
      path: string; // Shard.path
    }
  ) => Promise<unknown> // callback must be async
): Promise<void>;

```

## Shard

The Shard class. Represents a file shard of a Document.

### Shard Constructor

Creates a new Shard instance. Class takes a generic for the schema.

```ts

constructor(
  public readonly num: number, // index of Shard in its Document.shards
  public readonly path: string, // path of Shard file
  public readonly databaseOptions: KiteTypes.Database.Options, // Database.options
)

```

### Shard Properties

#### Shard num

This property is the index of the Shard in its Document.shards array.

```ts

public readonly num: number;

```

#### Shard path

This property is the file path of which the Shard's data is stored.

```ts

public readonly path: string;

```

#### Shard databaseOptions

The Database option config object.

```ts

public readonly databaseOptions: KiteTypes.Database.Options;

```

#### Shard writer

This property is the core functionality of the Shard. This is an instance of the Writer class.

```ts

public readonly writer: Writer<t>;

```

#### Shard capped

This property determines wether or not the Shard has reached its max size as configured in Database.options.autoSharding.maxShardSize(MB). Do not set manually, it is automatically set by Document.autoShard.

## Writer

The Writer class. Serializes & Writes, Reads & Deserializes data.

### Writer Constructor

Creates a new Writer instance. Class takes a generic for the schema.

```ts

constructor(
  public readonly path: string, // file path
  public readonly databaseOptions: KiteTypes.Database.Options // Database.options
)

```

### Writer Properties

#### Writer path

This is the path to the file which is a Shard of a Document. Data is stored in this file.

```ts

public readonly path: string;

```

#### Writer databaseOptions

The Database option config object.

```ts

public readonly databaseOptions: KiteTypes.Database.Options;

```

#### Writer data

This property contains the contents of the file where data is stored.

```ts

public data: KiteTypes.Database.Schema<t>;

```

#### Writer size

The size of the file, in bytes. Updated on every read and write by Writer.updateSize.

```ts

public size: number;

```

#### Writer sizeMB

The size of the file, in megabytes. Updated on every read and write by Writer.updateSize.

```ts

public sizeMB: number;

```

### Writer Methods

#### Writer write

This method encodes/serializes the Writer.data property using the v8 serialize method, then it writes the encoded/serialized data to the file. This method then calls Writer.updateSize.

```ts

public async write(): Promise<void>;

```

#### Writer read

This method first reads the file then decodes/deserializes it using the v8 deserialize method, then it sets the Writer.data to the decoded data.This method then calls Writer.updateSize.

```ts

public async read(): Promise<void>;

```

#### Writer hasKey

This method checks if Writer.data includes a key. This method calls Writer.read.

```ts

public async hasKey(
  key: string // key to check
): Promise<boolean> // returns a success boolean

```

#### Writer hasValue

This method checks if Writer.data includes a data value. This method calls Writer.read.

```ts

public async hasValue(
  dataValue: t // data value to check
): Promise<boolean> // returns a success boolean

```

#### Writer hiddenProps

This method returns the hiddenProps of an item by key.

```ts

public async hiddenProps(
  key: string // key to search for and get its hiddenProps
): Promise<KiteTypes.Database.HiddenProps | null> // returns hiddenProps if key found or null if key doesn't exist

```

#### Writer updateSize

This method updates the Writer.size & Writer.sizeMB properties.

```ts

public async updateSize(): Promise<void>;

```

## CacheManager

The CacheManager class. Controls cache for a document. Automatically syncs cache with additions, modifications, removals, etc.

### CacheManager Constructor

Creates a new CacheManager instance. Class takes a generic for the schema.

```ts

constructor(
  public readonly documentPath: string, // Document.path
  public readonly databaseOptions: KiteTypes.Database.Options, // Database.options
  public readonly options: KiteTypes.CacheManager.Options // CacheManager options config object
)

```

### CacheManager Properties

#### CacheManager documentPath

This property is a reference to its Document's path property.

```ts

public readonly documentPath: string;

```

#### CacheManager databaseOptions

The Database option config object.

```ts

public readonly databaseOptions: KiteTypes.Database.Options;

```

#### CacheManager options

The config options object. Configuration.

```ts

public readonly options: KiteTypes.CacheManager.Options;

```

#### CacheManager table

The cache table, holds all cache entries.

```ts

public table: Record<string, KiteTypes.CacheManager.CacheTableItem<t>>;

```

#### CacheManager expiryClock

This property is a reference to the setInterval which called CacheManager.check every minute or by passed options.

```ts

public expiryClock: unknown | number;

```

### CacheManager Methods

#### CacheManager get

This method returns an entry based on key, if exists.

```ts

public get(key: string): KiteTypes.CacheManager.CacheTableItem<t> | null;

```

#### CacheManager has

This method returns a boolean based on if entry exists by key.

```ts

public has(key: string): boolean;

```

#### CacheManager put

This method adds an entry to the CacheManager.table.

```ts

public put(
  key: string, // key
  value: t, // value
  hiddenProps: KiteTypes.Database.HiddenProps, // hidden props
  shard: Shard<t> // where item exists
): void;

```

#### CacheManager delete

This method checks if the table has an entry based on a key, then deletes that entry, if exists.

```ts

public delete(
  key: string // key to search and delete entry by
): void;

```

#### CacheManager modify

This method gets an entry by key then changes its value.

```ts

public modify(
  key: string,  // key
  newValue: t // new value to set
): void;

```

#### CacheManager modifyProp

This method gets an entry by key then changes a property value.

```ts

public modifyProp<m extends keyof t>(
  key: string, // key
  propKey: m, // prop key
  propValue: t[m] // new prop value
): void;

```

#### CacheManager rename

This method renames a key to a new key.

```ts

public rename(
  oldKey: string, // key to find entry by
  newKey: string // new key to rename by
): boolean; // returns a success boolean

```

#### CacheManager check

This method checks an entry by key if its expiry time has already passed and if so, the entry gets deleted. This method gets called automatically by the CacheManager.expiryClock.

```ts

public check(
  key: string // key to check
): boolean; // return a boolean based on if item was deleted or not

```

#### CacheManager each

This method loops thru each entry and runs a callback.

```ts

public each(
  cb: ( // callback to call on each entry
    cached: KiteTypes.CacheManager.CacheTableItem<t>, // entry
    key: string // entry key
  ) => unknown // callback can return anything
): void;

```

## Indexer

The Indexer class. Controls an index for a document. Automatically syncs an index with additions, modifications, removals, etc.

### Indexer Properties

#### Indexer index

The index, an object that stores indexes.

```ts

public index: Record<
  string,
  { key: string; value: t; hiddenProps: KiteTypes.Database.HiddenProps }
>;

```

### Indexer Methods

#### Indexer add

This method adds a key-value pair to the index table.

```ts

public add(
  index: string, // index to store as
  key: string, // key of data
  value: t, // value of data
): boolean // returns a success boolean

```

#### Indexer remove

This method removes an entry from the index table.

```ts

public remove(
  index: string // index as stored 
): boolean // returns a success boolean

```

#### Indexer modify

This method modifies an entry in the index table.

```ts

public modify(
  index: string, // index as stored
  newItem: { // new item
    key: string; // data key
    value: t; // data value
  }
): boolean; // returns a success boolean

```

#### Index modifyProp

This method modifies an entry's property in the index table.

```ts

public modifyProp<m extends keyof t>(
  index: string, // index as stored
  propKey: keyof m, // prop key 
  propValue: t[m] // new prop value
): boolean // returns a success boolean

```

#### Indexer has

This method checks if an entry by key exists in the index table.

```ts

public has(
  index: string
): boolean // returns boolean wether or not entry is in the index table

```

#### Indexer get

This method gets an entry from an index table, if exists.

```ts

public get(
  index: string
): { // returns object or null if does not exist in index table
  key: string; // key of data
  value: t; // value of data
} | null

```

#### Indexer getByKey

This method gets a key-value pair by the data key. Uses Indexer.getIndexByKey to find the index.

```ts

public getByKey(
  key: string // data key
): { key: string; value: t } | null

```

#### Indexer getIndexByKey

This method gets the index string by the data key.

```ts

public getIndexByKey(
  key: string // data key
): string | null  // returns index string or null if not found

```

## Analytics

The Analytics class. Analytics uses the library `node-os-utils`.

### Analytics Constructor

Creates a new Analytics instance.

```ts

constructor(
  public root: string // Database.options.root
)

```

### Analytics Properties

#### Analytics root

This property is a reference to Database.options.root.

```ts

public root: string;

```

### Analytics Methods

#### Analytics cpuUsage

This method returns the system cpu usage.

```ts

 public async cpuUsage(): Promise<number>;

```

#### Analytics cpuCount

This method returns the system cpu count.

```ts

public async cpuCount(): Promise<number>;

```

#### Analytics memTotal

This method returns the system total amount of memory.

```ts

public async memTotal(): Promise<number>;

```

#### Analytics memUsage

This method returns the system amount of memory being used.

```ts

public async memUsage(): Promise<number>

```

#### Analytics memFree

This method returns the system amount of memory free.

```ts

public async memFree(): Promise<number>

```

#### Analytics netstat

This method returns the stats of the system's network.

```ts

public async netstat(): Promise<string | osu.NetStatMetrics>;

```

#### Analytics os

This method returns the system's operating system.

```ts

public async os(): Promise<string>;

```

#### Analytics uptime

This method returns the system's uptime.

```ts

public async uptime(): Promise<number>;

```

#### Analytics rootSize

This method returns the size of the Database.root (size of the Database) in bytes.

```ts

public async rootSize(): Promise<number>;

```
