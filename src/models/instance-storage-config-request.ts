import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStorageConfigSchema, type InstanceStorageConfig } from "./instance-storage-config.js";
import {
  resourceTypeAmazonConnectServiceStorageConfigApiSchema,
  type ResourceTypeAmazonConnectServiceStorageConfigApi,
} from "./resource-type-amazon-connect-service-storage-config-api.js";

export type InstanceStorageConfigRequest = {
  /**
   * A valid resource type. To enable streaming for real-time analysis of contacts, use the
   * following types: For chat contacts, use REAL_TIME_CONTACT_ANALYSIS_CHAT_SEGMENTS. For voice
   * contacts, use REAL_TIME_CONTACT_ANALYSIS_VOICE_SEGMENTS. REAL_TIME_CONTACT_ANALYSIS_SEGMENTS is
   * deprecated, but it is still supported and will apply only to VOICE channel contacts. Use
   * REAL_TIME_CONTACT_ANALYSIS_VOICE_SEGMENTS for voice contacts moving forward. If you have
   * previously associated a stream with REAL_TIME_CONTACT_ANALYSIS_SEGMENTS, no action is needed to
   * update the stream to REAL_TIME_CONTACT_ANALYSIS_VOI
   */
  resourceType: ResourceTypeAmazonConnectServiceStorageConfigApi;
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

export const instanceStorageConfigRequestSchema: Schema<InstanceStorageConfigRequest> =
  s.object<InstanceStorageConfigRequest>(
    {
      resourceType: resourceTypeAmazonConnectServiceStorageConfigApiSchema,
      storageConfig: instanceStorageConfigSchema,
      clientToken: s.optional(s.string()),
      _keysMap: {
        resourceType: "ResourceType",
        storageConfig: "StorageConfig",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
