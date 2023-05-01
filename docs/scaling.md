# KiteDB Documentation // Scaling

Welcome to the KiteDB Documentation Scaling Page!

| [Home](index.md) |
[Getting Started](gettingStarted.md) |
[Simple Examples](../examples/index.md) |
[API](api.md) |

## Why

Why scale? Scaling can significantly increase the performance and i/o of any NodeJS app when dealing with heavy workloads.

## How to

Scaling in KiteDB can be done in the following ways:

- Auto-Sharding
  - Auto-Sharding is built into KiteDB and can horizontally scale the Database.
- Instances & Multithreading
  - KiteDB supports using [PM2](https://pm2.keymetrics.io/) to evenly distribute the workload onto multiple processes.

## [Basic Example](../examples/express/index.ts)
