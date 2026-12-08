import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachmentScopeUpdateAttachedFilesConfigurationResponseSchema,
  type AttachmentScopeUpdateAttachedFilesConfigurationResponse,
} from "./attachment-scope-update-attached-files-configuration-response.js";
import { extensionConfigurationSchema, type ExtensionConfiguration } from "./extension-configuration.js";

export type UpdateAttachedFilesConfigurationResponse = {
  /** The identifier of the Connect Customer instance. */
  instanceId: string;
  /** The scope of the attachment. */
  attachmentScope: AttachmentScopeUpdateAttachedFilesConfigurationResponse;
  /** The maximum size limit for attached files in bytes. */
  maximumSizeLimitInBytes?: number;
  extensionConfiguration?: ExtensionConfiguration;
  /** The timestamp when the configuration was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAttachedFilesConfigurationResponseSchema: Schema<UpdateAttachedFilesConfigurationResponse> =
  s.object<UpdateAttachedFilesConfigurationResponse>(
    {
      instanceId: s.string(),
      attachmentScope: attachmentScopeUpdateAttachedFilesConfigurationResponseSchema,
      maximumSizeLimitInBytes: s.optional(s.int()),
      extensionConfiguration: s.optional(s.lazy(() => extensionConfigurationSchema)),
      lastModifiedTime: s.optional(s.dateTime()),
      _keysMap: {
        instanceId: "InstanceId",
        attachmentScope: "AttachmentScope",
        maximumSizeLimitInBytes: "MaximumSizeLimitInBytes",
        extensionConfiguration: "ExtensionConfiguration",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
