import axios from 'axios';

import { KiteTypes } from '..';

import Collection from '../core/collection';
import Document from '../core/document';
import Shard from '../core/shard';

export default class Controller {
  constructor(private readonly apiKey: string, public url: string) {
    // remove trailing
    if (this.url.slice(-1) === '/') {
      this.url = this.url.replace('/', '');
    }
  }

  public readonly database = {
    collection: async (
      name: string
    ): Promise<KiteTypes.Controller.APIReturn<Collection>> => {
      return await (
        await axios.post(`${this.url}/api/database/collection`, {
          apiKey: this.apiKey,
          name,
        })
      ).data;
    },
    getCollection: async (
      name: string
    ): Promise<KiteTypes.Controller.APIReturn<Collection | null>> => {
      return await (
        await axios.post(`${this.url}/api/database/getCollection`, {
          apiKey: this.apiKey,
          name,
        })
      ).data;
    },
    getCollectionIndex: async (
      name: string
    ): Promise<KiteTypes.Controller.APIReturn<number | null>> => {
      return await (
        await axios.post(`${this.url}/api/database/getCollectionIndex`, {
          apiKey: this.apiKey,
          name,
        })
      ).data;
    },
    load: async (): Promise<KiteTypes.Controller.APIReturn<null>> => {
      return await (
        await axios.post(`${this.url}/api/database/load`, {
          apiKey: this.apiKey,
        })
      ).data;
    },
    removeCollection: async (
      name: string
    ): Promise<KiteTypes.Controller.APIReturn<boolean>> => {
      return await (
        await axios.post(`${this.url}/api/database/removeCollection`, {
          apiKey: this.apiKey,
          name,
        })
      ).data;
    },
    removeCollections: async (
      names: string[]
    ): Promise<KiteTypes.Controller.APIReturn<boolean[]>> => {
      return await (
        await axios.post(`${this.url}/api/database/removeCollections`, {
          apiKey: this.apiKey,
          names,
        })
      ).data;
    },
  };

  public readonly collection = {
    document: async <t>(
      name: string,
      documentName: string
    ): Promise<KiteTypes.Controller.APIReturn<Document<t>>> => {
      return await (
        await axios.post(`${this.url}/api/collection/document`, {
          apiKey: this.apiKey,
          name,
          documentName,
        })
      ).data;
    },
    getDocument: async <t>(
      name: string,
      documentName: string
    ): Promise<KiteTypes.Controller.APIReturn<Document<t>>> => {
      return await (
        await axios.post(`${this.url}/api/collection/getDocument`, {
          apiKey: this.apiKey,
          name,
          documentName,
        })
      ).data;
    },
    getDocumentIndex: async (
      name: string,
      documentName: string
    ): Promise<KiteTypes.Controller.APIReturn<number | null>> => {
      return await (
        await axios.post(`${this.url}/api/collection/getDocumentIndex`, {
          apiKey: this.apiKey,
          name,
          documentName,
        })
      ).data;
    },
    load: async (
      name: string
    ): Promise<KiteTypes.Controller.APIReturn<null>> => {
      return await (
        await axios.post(`${this.url}/api/collection/load`, {
          apiKey: this.apiKey,
          name,
        })
      ).data;
    },
    removeDocument: async (
      name: string,
      documentName: string
    ): Promise<KiteTypes.Controller.APIReturn<boolean>> => {
      return await (
        await axios.post(`${this.url}/api/collection/removeDocument`, {
          apiKey: this.apiKey,
          name,
          documentName,
        })
      ).data;
    },
    removeDocuments: async (
      name: string[],
      documentNames: string[]
    ): Promise<KiteTypes.Controller.APIReturn<boolean[]>> => {
      return await (
        await axios.post(`${this.url}/api/collection/removeDocuments`, {
          apiKey: this.apiKey,
          name,
          documentNames,
        })
      ).data;
    },
  };

  public readonly document = {
    add: async <t>(
      collectionName: string,
      documentName: string,
      key: string,
      value: t
    ): Promise<KiteTypes.Controller.APIReturn<boolean>> => {
      return await (
        await axios.post(`${this.url}/api/document/add`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
          key,
          value,
        })
      ).data;
    },
    addMany: async <t>(
      collectionName: string,
      documentName: string,
      items: { key: string; value: t }[]
    ): Promise<
      KiteTypes.Controller.APIReturn<{ key: string; success: boolean }[] | null>
    > => {
      return await (
        await axios.post(`${this.url}/api/document/addMany`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
          items,
        })
      ).data;
    },
    find: async <t>(
      collectionName: string,
      documentName: string,
      key: string
    ): Promise<KiteTypes.Controller.APIReturn<t | null>> => {
      return await (
        await axios.post(`${this.url}/api/document/find`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
          key,
        })
      ).data;
    },
    findMany: async <t>(
      collectionName: string,
      documentName: string,
      keys: string
    ): Promise<
      KiteTypes.Controller.APIReturn<(false | { key: string; value: t })[]>
    > => {
      return await (
        await axios.post(`${this.url}/api/document/findMany`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
          keys,
        })
      ).data;
    },
    getBiggestShard: async <t>(
      collectionName: string,
      documentName: string
    ): Promise<KiteTypes.Controller.APIReturn<Shard<t> | null>> => {
      return await (
        await axios.post(`${this.url}/api/document/getBiggestShard`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
        })
      ).data;
    },
    getShardByNum: async <t>(
      collectionName: string,
      documentName: string,
      num: number
    ): Promise<KiteTypes.Controller.APIReturn<Shard<t> | null>> => {
      return await (
        await axios.post(`${this.url}/api/document/getShardByNum`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
          num,
        })
      ).data;
    },
    getShardsAscendingSize: async <t>(
      collectionName: string,
      documentName: string
    ): Promise<KiteTypes.Controller.APIReturn<Shard<t>[] | null>> => {
      return await (
        await axios.post(`${this.url}/api/document/getShardsAscendingSize`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
        })
      ).data;
    },
    getSmallestShard: async <t>(
      collectionName: string,
      documentName: string
    ): Promise<KiteTypes.Controller.APIReturn<Shard<t> | null>> => {
      return await (
        await axios.post(`${this.url}/api/document/getSmallestShard`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
        })
      ).data;
    },
    keyExists: async (
      collectionName: string,
      documentName: string,
      key: string
    ) => {
      return await (
        await axios.post(`${this.url}/api/document/keyExists`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
          key,
        })
      ).data;
    },
    load: async (collectionName: string, documentName: string) => {
      return await (
        await axios.post(`${this.url}/api/document/load`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
        })
      ).data;
    },
    modify: async <t>(
      collectionName: string,
      documentName: string,
      key: string,
      newValue: t
    ) => {
      return await (
        await axios.post(`${this.url}/api/document/modify`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
          key,
          newValue,
        })
      ).data;
    },
    modifyMany: async <t>(
      collectionName: string,
      documentName: string,
      items: { key: string; newValue: t }[]
    ) => {
      return await (
        await axios.post(`${this.url}/api/document/modifyMany`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
          items,
        })
      ).data;
    },
    remove: async (
      collectionName: string,
      documentName: string,
      key: string
    ) => {
      return await (
        await axios.post(`${this.url}/api/document/remove`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
          key,
        })
      ).data;
    },
    removeMany: async (
      collectionName: string,
      documentName: string,
      keys: string[]
    ) => {
      return await (
        await axios.post(`${this.url}/api/document/removeMany`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
          keys,
        })
      ).data;
    },
    rename: async (
      collectionName: string,
      documentName: string,
      oldKey: string,
      newKey: string
    ) => {
      return await (
        await axios.post(`${this.url}/api/document/rename`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
          oldKey,
          newKey,
        })
      ).data;
    },
    shard: async (collectionName: string, documentName: string) => {
      return await (
        await axios.post(`${this.url}/api/document/shard`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
        })
      ).data;
    },
    getShardByKey: async (
      collectionName: string,
      documentName: string,
      key: string
    ) => {
      return await (
        await axios.post(`${this.url}/api/document/getShardByNum`, {
          apiKey: this.apiKey,
          collectionName,
          documentName,
          key,
        })
      ).data;
    },
  };
}
