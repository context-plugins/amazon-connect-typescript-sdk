import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStorageConfigSchema, type InstanceStorageConfig } from "./instance-storage-config.js";

export type InstanceStorageConfigRequestUpdateInstanceStorageConfig = {
  storageConfig: InstanceStorageConfig;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStorageConfigRequestUpdateInstanceStorageConfigSchema: Schema<InstanceStorageConfigRequestUpdateInstanceStorageConfig> =
  s.object<InstanceStorageConfigRequestUpdateInstanceStorageConfig>(
    {
      storageConfig: instanceStorageConfigSchema,
      clientToken: s.optional(s.string()),
      _keysMap: {
        storageConfig: "StorageConfig",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
