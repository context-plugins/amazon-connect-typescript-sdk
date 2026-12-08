import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  appIntegrationsScheduleConfigurationSchema,
  type AppIntegrationsScheduleConfiguration,
} from "./app-integrations-schedule-configuration.js";
import { fileConfigurationSchema, type FileConfiguration } from "./file-configuration.js";

export type CreateDataIntegrationResponse = {
  /** The Amazon Resource Name (ARN) */
  arn?: string;
  /** A unique identifier. */
  id?: string;
  /** The name of the DataIntegration. */
  name?: string;
  /** A description of the DataIntegration. */
  description?: string;
  /** The KMS key ARN for the DataIntegration. */
  kmsKey?: string;
  /** The URI of the data source. */
  sourceUri?: string;
  scheduleConfiguration?: AppIntegrationsScheduleConfiguration;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  fileConfiguration?: FileConfiguration;
  /** The configuration for what data should be pulled from the source. */
  objectConfiguration?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataIntegrationResponseSchema: Schema<CreateDataIntegrationResponse> =
  s.object<CreateDataIntegrationResponse>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      kmsKey: s.optional(s.string()),
      sourceUri: s.optional(s.string()),
      scheduleConfiguration: s.optional(s.lazy(() => appIntegrationsScheduleConfigurationSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
      fileConfiguration: s.optional(s.lazy(() => fileConfigurationSchema)),
      objectConfiguration: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        arn: "Arn",
        id: "Id",
        name: "Name",
        description: "Description",
        kmsKey: "KmsKey",
        sourceUri: "SourceURI",
        scheduleConfiguration: "ScheduleConfiguration",
        tags: "Tags",
        clientToken: "ClientToken",
        fileConfiguration: "FileConfiguration",
        objectConfiguration: "ObjectConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
