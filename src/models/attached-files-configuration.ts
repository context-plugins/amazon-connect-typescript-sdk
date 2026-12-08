import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentScopeSchema, type AttachmentScope } from "./attachment-scope.js";
import { extensionConfigurationSchema, type ExtensionConfiguration } from "./extension-configuration.js";

export type AttachedFilesConfiguration = {
  /** The identifier of the Connect Customer instance. */
  instanceId: string;
  /** The scope of the attachment. Valid values are EMAIL, CHAT, CASE, and TASK. */
  attachmentScope: AttachmentScope;
  /** The maximum size limit for attached files in bytes. */
  maximumSizeLimitInBytes?: number;
  extensionConfiguration?: ExtensionConfiguration;
  /** The timestamp when the configuration was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachedFilesConfigurationSchema: Schema<AttachedFilesConfiguration> =
  s.object<AttachedFilesConfiguration>(
    {
      instanceId: s.string(),
      attachmentScope: attachmentScopeSchema,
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
