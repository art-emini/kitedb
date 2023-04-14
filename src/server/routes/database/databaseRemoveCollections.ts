import { Express } from 'express';

import Database from '../../../core/database';

export default function databaseRemoveCollectionsRoute(
  app: Express,
  db: Database
) {
  app.post('/api/database/removeCollections', async (req, res) => {
    // apiKeyMiddleware checks for req.body.apiKey

    if (!req.body.names || !Array.isArray(req.body.names)) {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }

    const success = await db.removeCollections(req.body.names);

    if (!success.includes(false)) {
      return res
        .status(204)
        .json({
          status: 204,
          message: 'Collections removed successfully.',
          value: success,
        })
        .end();
    } else if (success.includes(true)) {
      return res
        .status(204)
        .json({
          status: 204,
          message: 'Some collections removed successfully.',
          value: success,
        })
        .end();
    } else {
      return res
        .status(404)
        .json({
          status: 404,
          message: 'Failed to remove any collections.',
          value: success,
        })
        .end();
    }
  });
}
