import { Express } from 'express';

import Database from '../../../core/database';
import Collection from '../../../core/collection';

export default function collectionGetDocumentRoute(app: Express, db: Database) {
  app.post('/api/collection/getDocument', async (req, res) => {
    // apiKeyMiddleware checks for req.body.apiKey

    if (!req.body.name || typeof req.body.name !== 'string') {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }
    if (!req.body.documentName || typeof req.body.documentName !== 'string') {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }

    const collection = (await db.getCollection(
      req.body.name as string
    )) as Collection | null;

    if (!collection) {
      return res.status(404).json({
        status: 404,
        message: 'Failed to retrieve document from unknown collection.',
        value: null,
      });
    }

    const success = await collection.getDocument(req.body.documentName);

    if (success) {
      return res
        .status(200)
        .json({
          status: 200,
          message: 'Retrieved document.',
          value: success,
        })
        .end();
    } else {
      return res
        .status(520)
        .json({
          status: 520,
          message: 'Failed to retrieve document.',
          value: null,
        })
        .end();
    }
  });
}
