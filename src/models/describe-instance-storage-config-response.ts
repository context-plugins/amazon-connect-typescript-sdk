import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStorageConfigSchema, type InstanceStorageConfig } from "./instance-storage-config.js";

export type DescribeInstanceStorageConfigResponse = {
  storageConfig?: InstanceStorageConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceStorageConfigResponseSchema: Schema<DescribeInstanceStorageConfigResponse> =
  s.object<DescribeInstanceStorageConfigResponse>(
    {
      storageConfig: s.optional(s.lazy(() => instanceStorageConfigSchema)),
      _keysMap: {
        storageConfig: "StorageConfig",
      },
    },
    { additionalProperties: s.json() },
  );
