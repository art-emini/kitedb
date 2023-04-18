import { Express } from 'express';

import Database from '../../core/database';

// routes
// database routes
import databaseCollectionRoute from './database/databaseCollection';
import databaseGetCollectionRoute from './database/databaseGetCollection';
import databaseGetCollectionIndexRoute from './database/databaseGetCollectionIndex';
import databaseLoadRoute from './database/databaseLoad';
import databaseRemoveCollectionRoute from './database/databaseRemoveCollection';
import databaseRemoveCollectionsRoute from './database/databaseRemoveCollections';
// collection routes
import collectionDocumentRoute from './collection/collectionDocument';
import collectionGetDocumentRoute from './collection/collectionGetDocument';
import collectionGetDocumentIndexRoute from './collection/collectionGetDocumentIndex';
import collectionLoadRoute from './collection/collectionLoad';
import collectionRemoveDocumentRoute from './collection/collectionRemoveDocument';
import collectionRemoveDocumentsRoute from './collection/collectionRemoveDocuments';
// document routes
import documentAddRoute from './document/documentAdd';
import documentAddManyRoute from './document/documentAddMany';
import documentFindRoute from './document/documentFind';
import documentFindManyRoute from './document/documentFindMany';
import documentGetBiggestShardRoute from './document/documentGetBiggestShard';
import documentGetShardByNumRoute from './document/documentGetShardByNum';
import documentGetShardsAscendingSizeRoute from './document/documentGetShardsAscendingSize';
import documentGetSmallestShardRoute from './document/documentGetSmallestShard';
import documentKeyExistsRoute from './document/documentKeyExists';
import documentLoadRoute from './document/documentLoad';
import documentModifyRoute from './document/documentModify';
import documentModifyManyRoute from './document/documentModifyMany';
import documentRemoveRoute from './document/documentRemove';
import documentRemoveManyRoute from './document/documentRemoveMany';
import documentRenameRoute from './document/documentRename';
import documentShardRoute from './document/documentShard';
import documentGetShardByKeyRoute from './document/documntGetShardByKey';

export default function router(app: Express, db: Database) {
  // database routes
  databaseCollectionRoute(app, db);
  databaseGetCollectionRoute(app, db);
  databaseGetCollectionIndexRoute(app, db);
  databaseLoadRoute(app, db);
  databaseRemoveCollectionRoute(app, db);
  databaseRemoveCollectionsRoute(app, db);

  // collection routes
  collectionDocumentRoute(app, db);
  collectionGetDocumentRoute(app, db);
  collectionGetDocumentIndexRoute(app, db);
  collectionLoadRoute(app, db);
  collectionRemoveDocumentRoute(app, db);
  collectionRemoveDocumentsRoute(app, db);

  // document routes
  documentAddRoute(app, db);
  documentAddManyRoute(app, db);
  documentFindRoute(app, db);
  documentFindManyRoute(app, db);
  documentGetBiggestShardRoute(app, db);
  documentGetShardByNumRoute(app, db);
  documentGetShardsAscendingSizeRoute(app, db);
  documentGetSmallestShardRoute(app, db);
  documentKeyExistsRoute(app, db);
  documentLoadRoute(app, db);
  documentModifyRoute(app, db);
  documentModifyManyRoute(app, db);
  documentRemoveRoute(app, db);
  documentRemoveManyRoute(app, db);
  documentRenameRoute(app, db);
  documentShardRoute(app, db);
  documentGetShardByKeyRoute(app, db);
}
