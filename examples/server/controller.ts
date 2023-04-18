import KiteDB from '../../dist';

interface Schema {
  username: string;
  displayName: string;
}

interface MyStressSchema {
  x: number;
  y: number;
}

// apiKey and url w port set on ./server.ts
const controller = new KiteDB.Controller('apiKey123', 'http://localhost:8081');

(async () => {
  await controller.database.load();

  await controller.database.collection('myCollection');

  const users = (
    await controller.collection.document<Schema>('myCollection', 'users')
  ).value;

  console.log(users);

  await controller.collection.document<MyStressSchema>(
    'myCollection',
    'stress'
  );

  /* THIS FAILS: USE CONTROLLER TO MAKE API REQUEST TO CALL THIS ON THE SERVER */
  // await users.add('awesomePanda123', {
  //   username: 'awesomePanda123',
  //   displayName: 'cool dude panda',
  // });

  // mass add prep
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

  // add many
  console.time('Timer');
  await controller.document.addMany<MyStressSchema>(
    'myCollection',
    'stress',
    dataSet
  );
  console.timeEnd('Timer');
})();
