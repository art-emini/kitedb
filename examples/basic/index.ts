/* 

Super simple basic db

(not scalable, in order to scale, run KiteDB on a server and scale the server, for more info read the KiteDB Documentation or look at the express example)

*/

import { join } from 'path';

import KiteDB from '../../dist';

interface MySchema {
  username: string;
  password: string;
}
interface MyOtherSchema {
  name: string;
  age: number;
}
interface MyStressSchema {
  x: number;
  y: number;
}

const myDB = new KiteDB.Database({
  root: join(__dirname, './myDB/'),

  cache: {
    expiresAfterMS: 10 * 60000, // 10 mins
  },

  autoSharding: {
    enabled: true,
    maxShardSize: 25000,
  },

  debugging: {
    logs: true,
    warnings: true,
    errors: true,
  },

  backup: {
    root: join(__dirname, './myBackups/'),
    // autoBackupInterval: 1 * 60 * 60 * 1000, // every one hour
    maxBackups: 3,
    dump: true,
  },

  hiddenProps: {
    enableImmutable: true,
    enableAddedDate: true,
    enableModifiedDate: true,
  },
});

(async () => {
  // always load db
  await myDB.load();

  const myCollection = await myDB.collection('myCollection');
  const myDocument = await myCollection.document<MySchema>('myDocument');

  const myOtherCollection = await myDB.collection('myOtherCollection');
  const myOtherDocument = await myOtherCollection.document<MyOtherSchema>(
    'myOtherCollection'
  );

  console.time('normal timer');

  await myDocument.add('bob', {
    username: 'bob',
    password: 'password123',
  });
  await myOtherDocument.addMany([
    { key: 'john', value: { name: 'john', age: 55 } },
    { key: 'joe', value: { name: 'joe', age: 35 } },
    { key: 'joesph', value: { name: 'joesph', age: 37 } },
    { key: 'dave', value: { name: 'dave', age: 27 } },
    { key: 'david', value: { name: 'david', age: 29 } },
    { key: 'kyle', value: { name: 'kyle', age: 22 } },
    { key: 'mike', value: { name: 'mike', age: 31 } },
    { key: 'jeffery', value: { name: 'jeffery', age: 58 } },
    { key: 'jady', value: { name: 'jady', age: 63 } },
  ]);

  console.log(
    await myOtherDocument.searchExactMany(['joe', 'dave', 'luke', 'mike'])
  );

  console.log(
    await myOtherDocument.sort((a, b) => {
      return a.age - b.age;
    })
  );

  // await myOtherDocument.makeImmutable('john');
  // console.log('HIDDEN PROPS:', await myOtherDocument.hiddenProps('john'));

  await myOtherDocument.addIndex('coolPerson', 'john');

  console.log('JOHN', await myOtherDocument.searchIndex('coolPerson'));
  await myOtherDocument.modifyProp('john', 'age', 65);
  console.log('JOHN', await myOtherDocument.searchIndex('coolPerson')); // test sync of index

  // await myOtherDocument.makeMutable('john');

  await myOtherDocument.rename('john', 'john doe');
  console.log(await myOtherDocument.searchExactMany(['john', 'john doe'])); // expect error for finding john as john is renamed to john doe

  await myOtherDocument.each(async (item, shard) => {
    console.log(`shard-${shard.num}.kite`, item);
  });

  const facetedSearchTest = await myOtherDocument.searchFaceted('age', 31); // age is 31
  console.log('faceted search test: ', facetedSearchTest);

  const findSatisfiesTest = await myOtherDocument.searchSatisfies(
    async (item) => {
      return item.value.age >= 50; // older or equal to 50
    }
  );
  console.log('satisfies search test: ', findSatisfiesTest);

  const findKeywordsTest = await myOtherDocument.searchKeywords(
    ['j', 'y'],
    true
  ); // boolean states that key must include all keywords
  console.log('keywords search test: ', findKeywordsTest);

  const findPattenTest = await myOtherDocument.searchPattern(RegExp(/^j/)); // starts with j
  console.log('pattern search test: ', findPattenTest);

  console.timeEnd('normal timer');

  // STRESS TEST
  const stressCollection = await myDB.collection('stressCollection');
  const stressDocument = await stressCollection.document<MyStressSchema>(
    'stressTest'
  );

  const dataSet: { key: string; value: MyStressSchema }[] = Array.from(
    { length: 1000 },
    () => {
      const key = (Math.random() * (999999 - 111) + 111).toString();
      const value = {
        x: Math.random() * (999999 - 1) + 1,
        y: Math.random() * (999999 - 1) + 1,
      };
      return {
        key,
        value,
      };
    }
  );

  console.time('STRESS TEST TIMER');

  await stressDocument.addMany(dataSet);

  console.timeEnd('STRESS TEST TIMER');

  console.log('backup test');
  const res = await myDB.backup();
  console.log('backup: ', res, myDB.__backups);

  // cause dump
  // await myDB.backup(false, { context: 'TEST', error: 'TEST DUMP' });

  // restore
  // console.log('restore test');
  // const restoreSuccess = await myDB.restore(true); // restores most recent backup unless a path is passed
  // console.log('restore: ', restoreSuccess);

  // analytics
  console.log('CPU USAGE: ', await myDB.analytics.cpuUsage());
  console.log('MEM USAGE: ', await myDB.analytics.memUsage());
  console.log('ROOT SIZE: ', await myDB.analytics.rootSize());
})();
