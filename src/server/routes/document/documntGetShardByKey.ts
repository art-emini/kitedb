import { Express } from 'express';

import Database from '../../../core/database';

export default function documentGetShardByKeyRoute(app: Express, db: Database) {
  app.post('/api/document/getShardByKey', async (req, res) => {
    // apiKeyMiddleware checks for req.body.apiKey

    if (!req.body.key || typeof req.body.key !== 'string') {
      return res
        .status(400)
        .json({ status: 400, message: 'Bad Request.' })
        .end();
    }
    if (
      !req.body.collectionName ||
      typeof req.body.collectionName !== 'string'
    ) {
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

    // get collection
    const collection = await db.getCollection(req.body.collectionName);
    if (!collection) {
      return res.status(404).json({
        status: 404,
        message:
          'Failed to get shard by key from unknown document from unknown collection.',
        value: null,
      });
    }

    // get document
    const document = await collection.getDocument(req.body.documentName);
    if (!document) {
      return res.status(404).json({
        status: 404,
        message:
          'Failed to get shard by key from unknown document from collection.',
        value: null,
      });
    }

    // get shard by key in document
    const success = await document.getShardByKey(req.body.key);

    if (success) {
      res
        .status(204)
        .json({
          status: 204,
          message: 'Retrieved shard by key from document.',
          value: success,
        })
        .end();
    } else {
      return res
        .status(520)
        .json({
          status: 520,
          message: 'Failed to retrieve shard by key from document.',
          value: null,
        })
        .end();
    }
  });
}
