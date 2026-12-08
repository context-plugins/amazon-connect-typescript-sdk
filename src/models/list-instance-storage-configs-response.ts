import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStorageConfigSchema, type InstanceStorageConfig } from "./instance-storage-config.js";

export type ListInstanceStorageConfigsResponse = {
  /** A valid storage type. */
  storageConfigs?: InstanceStorageConfig[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstanceStorageConfigsResponseSchema: Schema<ListInstanceStorageConfigsResponse> =
  s.object<ListInstanceStorageConfigsResponse>(
    {
      storageConfigs: s.optional(s.array(s.lazy(() => instanceStorageConfigSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        storageConfigs: "StorageConfigs",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
