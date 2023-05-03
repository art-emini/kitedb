/* 

Super simple ExpressJS server with basic user auth using Crypto.

*this example is not secure, please make sure when you do user auth all req.body is validated before*

SCALABLE WITH PM2 https://pm2.keymetrics.io/

*/

import KiteDB from '../../dist';
import express from 'express';
import { join } from 'path';
import crypto from 'crypto';

interface Schema {
  username: string;
  password: string;
}

const db = new KiteDB.Database({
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
    root: join(__dirname, './myBackup/'),
    autoBackupInterval: 30 * 1000, // every 30 seconds, backup
    dump: true,
  },
});

(async () => {
  // always load db
  await db.load();

  const users = await db.collection('users');
  const credentials = await users.document<Schema>('credentials');

  const app = express();
  app.use(express.json());

  const hashPassword = (password: string) => {
    return crypto.createHash('sha256').update(password).digest('hex');
  };
  const compareHashPassword = (password: string, hashedPassword: string) => {
    if (hashPassword(password) === hashedPassword) {
      return true;
    }
    return false;
  };

  app.post('/signup', async (req, res) => {
    const body: Schema = req.body;

    const userExists = await credentials.keyExists(body.username);
    if (userExists) {
      return res
        .status(409)
        .json({ status: 409, message: 'User already exists.' })
        .end();
    }

    const hashed = hashPassword(body.password);

    await credentials.add(body.username, {
      username: body.username,
      password: hashed,
    });

    res.status(201).json({ status: 201, message: 'User created.' }).end();
  });

  app.post('/login', async (req, res) => {
    const body: Schema = req.body;

    const user = await credentials.searchExact(body.username);

    if (user) {
      const success = compareHashPassword(body.password, user.password);

      if (success) {
        res.status(200).json({ status: 200, message: 'Logged in.' }).end();
      } else {
        return res
          .status(403)
          .json({ status: 403, message: 'Forbidden.' })
          .end();
      }
    } else {
      return res.status(403).json({ status: 403, message: 'Forbidden.' }).end();
    }
  });

  app.listen(8080, () => {
    console.log('server on :8080');
  });
})();
