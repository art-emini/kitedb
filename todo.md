# TODO

## Core

- [x] Debugger
- [x] Stress Tests
- [x] Make sure config is working
- [ ] Readme
- [ ] Docs
- [x] Add Database Methods
  - [x] getCollection
  - [x] getCollectionIndex
  - [x] removeCollection
  - [x] removeCollections
- [x] Add Collection Methods
  - [x] getDocumentIndex  
  - [x] removeDocument
  - [x] removeDocuments
- [x] Add Document Methods
  - [x] modify
  - [x] modifyMany
  - [x] rename
  - [x] each
  - [ ] move
  - [ ] modifyAndRename

- [x] Basic Express Server for easy scaling *([improvements planned](#future))*
  - [x] Secure
    - [x] Secret API KEY required for routes
  - [x] Router
    - [x] Async
    - [x] Routes for *all* methods
      - [x] Database Routes
      - [x] Collection Routes
      - [x] Document Routes
    - [x] Basic req Body validity
  - [x] Middleware
    - [x] Helmet
    - [x] CORS
    - [x] Morgan
  - [x] Options
    - [x] Configure Middleware & Router
  - [x] Debugging
    - [x] Morgan Middleware
- [x] Controller
  - [x] API KEY
  - [x] Talks to the KiteDB.Server
    - [x] Has all routes easily accessible
      - [x] Database Routes
      - [x] Collection Routes
      - [x] Document Routes
    - [x] Use of Axios

## Future

- [ ] Improve on the KiteDB.Controller system
  - [ ] Create new folder called Controller
  - [ ] Create KiteDB.MasterController which has an array of all new KiteDB.DatabaseController
  - [ ] Create KiteDB.DatabaseController
    - [ ] Manages an instance of a KiteDB Database that is located on a KiteDB.Server
    - [ ] Has array of all new KiteDB.CollectionController
  - [ ] Create KiteDB.CollectionController
    - [ ] Manages an instance of a KiteDB Collection that is located on a KiteDB.Server
    - [ ] Has array of all new KiteDB.DocumentController
  - [ ] Create KiteDB.DocumentController
    - [ ] Manages an instance of a KiteDB Document that is located on a KiteDB.Server
  - [ ] Create KiteDB.ShardController
    - [ ] Manages an instance of a KiteDB Shard that is located on a KiteDB.Server
  - [ ] Create KiteDB.WriterController
    - [ ] Manages an instance of a KiteDB Writer that is located on a KiteDB.Server

- [ ] Safety Dump & Backup System
  - [ ] Add an onerror listener in the constructor of a KiteDB Database
    - [ ] When triggered, dump data into a passed dumpDir in config
  - [ ] Add backup method to database which clones the entire database into another directory
