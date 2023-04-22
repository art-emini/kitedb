# TODO

## Core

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
- [x] Debugger

- [ ] Safety Dump & Backup System
  - [ ] Add an onerror listener in the constructor of a KiteDB Database
    - [ ] When triggered, dump data into a passed dumpDir in config
  - [ ] Add backup method to database which clones the entire database into another directory
