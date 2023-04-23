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
  - [ ] findValue Search - by its value
  - [ ] findFuzzy Search - similar to query
  - [ ] findFaceted Search - by SchemaItem properties
  - [ ] findKeyword Search - by any key that includes keywords
  - [ ] findPattern Search - by regex or a pattern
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
    - [ ] Check if value matches a schema
    - [ ] Check if Collection & Document names already exist
    - [ ] Check if data has __immutable property or etc
  - [ ] Make all items extend a SchemaItem interface
    - [ ] Add config to toggle adding this properties to data or not as it could increase the size of the data
    - [ ] Add __immutable to disable changes or deletions of some data
    - [ ] Add __addedDate to see when data was first added
    - [ ] Add __accessedDate to see when data was last accessed
    - [ ] Add __modifiedDate to see when data was last modified
- [ ] Add Analytics
  - [ ] Resources being used
  - [ ] Storage Size
  - [ ] Response time
  - [ ] etc
- [ ] Performance
  - [ ] Switch to msgpack for serialization and deserialization
