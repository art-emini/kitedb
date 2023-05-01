# KiteDB Documentation // API

Welcome to the KiteDB Documentation API Page!

| [Home](./index.md) |
[Getting Started](gettingStarted.md) |
[Simple Examples](../examples/index.md) |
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
    - [Document Methods](#document-methods)
  - [Shard](#shard)
  - [Writer](#writer)
  - [CacheManager](#cachemanager)
  - [Analytics](#analytics)
  - [Debugger](#debugger)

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

### Document Methods

## Shard

## Writer

## CacheManager

## Analytics

## Debugger
