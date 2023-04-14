import KiteDB from '../../dist';

interface Schema {
  username: string;
  displayName: string;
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

  /* THIS FAILS: USE CONTROLLER TO MAKE API REQUEST TO CALL THIS ON THE SERVER */
  // await users.add('awesomePanda123', {
  //   username: 'awesomePanda123',
  //   displayName: 'cool dude panda',
  // });
})();
