# KiteDB Documentation // Getting Started

Welcome to the KiteDB Documentation Getting Started Page!

| [Home](index.md) |
[Simple Examples](../examples/index.md) |
[API](api.md) |
[Scaling](scaling.md) |

## Getting Started

In this tutorial, you will:

- Import KiteDB & Types
- Create a database & configure it
- Load the database
- Add collections to the database
- Add documents to collections
  - Create a typescript schema
- Data Operations
  - Add, search, modify, and remove data from a document
- Misc
  - Scaling the database with an Express Server & PM2 CLI Tool

Prerequisites:

- `tsc` or `ts-node`
- Knowledge of Typescript
- Knowledge of NodeJS
- Installation of KiteDB

We will be creating a Database for storing data about users & pets.
This is not a real-life example but just a sample project to help you learn about KiteDB.

### Importing KiteDB & Types

```ts
// npm install kitedb or yarn add kitedb
import KiteDB, { KiteTypes } from 'kitedb';

```

### Creating Database & Configuration

```ts
// ...

const config: KiteTypes.Database.Options = {
  root: join(__dirname, './db/'), // database data root folder

  cache: {
    expiresAfterMS: 10 * 60000, // how long for cache to expire, 10 mins
  },

  autoSharding: {
    enabled: true, // enable/disable autoSharding
    maxShardSize: 25000, // max shard size
  },

  debugging: {
    logs: true, // enable/disable KiteDB.Misc.Debugger logs
    warnings: true, // enable/disable KiteDB.Misc.Debugger warnings
    errors: true, // enable/disable KiteDB.Misc.Debugger errors
  },

  backup: {
    root: join(__dirname, './backups/'), // where to store database backups
    autoBackupInterval: 1 * 60 * 60 * 1000, // how often to backup database, every one hour
    maxBackups: 3, // max backups, oldest backups are deleted when limit is passed
  },

  hiddenProps: {
    enableImmutable: true, // enable/disable making data item immutable or mutable
    enableAddedDate: true, // enable/disable storing when data item was added
    enableModifiedDate: true, // enable/disable storing when data item was last modified
  },
}

const db = new KiteDB.Database(config);

```

### Loading the Database

Loading the Database from disk is simple to do and a crucial & required step before anything else.

```ts
// ...

(async () => {
  // all methods are asynchronous, fort the sake of this example everything will happen in an anonymous async function
  await db.load(); // loads all collections, documents, and shards from disc


})();

```

### Creating/Adding Collections

```ts
// ...

const userCollection = await db.collection('users'); // creates a new folder in root, if does not exists, this stores documents
const postCollection = await db.collection('posts');
```

### Creating/Adding Documents

```ts
// ...

// create a schema for the user document to follow
interface UserSchema {
  username: string;
  password: string;
  age: number;
  favoritePet: string;
}

// pet schema
interface PetSchema {
  owner: string;
  name: string;
  type: 'cat' | 'dog';
}

// in reality a document is a folder on the disk that has shards which is the documents contents split into many files

// create a document in the user collection called users & make it follow the UserSchema
const users = await userCollection.document<UserSchema>('users'); 

// create a document that stores pets in the user collection
const pets = await userCollection.document<PetSchema>('pets');

```

### Data Operations

```ts
// ...

// to add a user
await user.add('someRandomGibberishUserIDHere', {
  username: 'Bob',
  password: 'hashedEncryptedPasswordHere',
  age: 23,
  favoritePet: 'Holly',
});

// add a pet
await pets.add('someRandomGibberishPetIDHere', {
  owner: 'Bob',
  name: 'Holly',
  type: 'dog',
});

// get a user by exact key
const userByExactKey = await users.searchExact('someRandomGibberishUserIDHere'); // gets Bob by the key

// gets array of all users that are 23 years old 
const userByAgeProp = await users.searchFaceted('age', 23);

// gets array of all users above or equal to age of 18
const usersByAgeSatisfier = await users.searchSatisfies(
  async (item) => {
    return item.value.age >= 18; // older or equal to 50
  }
);

// more search methods, look at api docs

// modify Bob's age, found Bob by key already so use it
await users.modify('someRandomGibberishUserIDHere', {...userByExactKey, age: 24});

// remove bob
await users.remove('someRandomGibberishUserIDHere');

```

### Misc

You can expand these basics into any uses such as making an Express API to create users & pets & scaling the server with [PM2](https://pm2.keymetrics.io/).
Check out the [scaling docs](scaling.md) for more info.

For a basic scalable Express server using PM2, look at [this example](../examples/express/index.ts).
This example shows *super* basic user authentication using Express & PM2 for scaling.
