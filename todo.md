# TODO

## Core

- [ ] Readme
- [ ] Docs

---------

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
  - [x] modifyAndRename
- [x] Debugger

---------

- [x] Safety Dump & Backup System
  - [x] Add an onerror listener in the constructor of a KiteDB Database
    - [x] When triggered, dump data into a passed backup directory in config
  - [x] Add config
    - [x] backup config
      - [x] directory
      - [x] autoBackupInterval
      - [x] maxBackups
      - [x] dump
  - [x] Add backup method to database which clones the entire database into another directory
    - [x] Add maxBackups
  - [x] Add restore method which restores the backup onto the database

---------

- [ ] Improve searching
  - [ ] Add support for sorting like date, relevance, or custom sorter
- [x] Smart Caching System
  - [x] For each read, first check if it is in the cache, if not make a read call
  - [x] For each addition of data, add its key, value, and expires to the cache
  - [x] Add a checker which checks if the expires date is met or passed
- [ ] Improve security
  - [ ] User Authorization
    - [ ] Add built-in support for user authentication
    - [ ] Role based access control based on user roles
      - [ ] Roles define what collections & documents can be accessed thru that role
  - [ ] Input Validation
