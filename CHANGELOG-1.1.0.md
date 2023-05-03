# KiteDB // Changelog v1.1.0

## Added

### Core

- Added Indexing
  - Created new Index class
  - Easy way to store quick access data

### Database

- Added KiteDB.Database.Options.debugger.maxTrace - limits amount of messages stored in __debuggerTrace array.

### Document

#### Properties

- Added Document.indexer

#### Methods

- Added Document.modifyProp method
- Added Document.modifyProps method
- Added Document.sort method
- Added Document.hiddenProps method
- Added use of new Indexer
  - Added searchIndex method
  - Added addIndex method
  - Added removeIndex method

### Writer

- Added Writer.hiddenProps

### CacheManager

- Added CacheManager.modifyProp

## Changed

### Document & CacheManager

- Improved typing for searchFaceted
