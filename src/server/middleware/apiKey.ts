import { Express } from 'express';

export default function apiKeyMiddleware(app: Express, apiKey: string) {
  app.use('/api/*', (req, res, next) => {
    if (!req.body.apiKey) {
      res.status(401).json({ status: 401, message: 'Unauthorized.' }).end();
    } else if (req.body.apiKey !== apiKey) {
      res.status(401).json({ status: 401, message: 'Unauthorized.' }).end();
    }

    return next();
  });
}
