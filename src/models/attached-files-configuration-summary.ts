import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentScopeSchema, type AttachmentScope } from "./attachment-scope.js";
import { extensionConfigurationSchema, type ExtensionConfiguration } from "./extension-configuration.js";

export type AttachedFilesConfigurationSummary = {
  /** The identifier of the Connect Customer instance. */
  instanceId: string;
  /** The scope of the attachment. Valid values are EMAIL, CHAT, CASE, and TASK. */
  attachmentScope: AttachmentScope;
  maximumSizeLimitInBytes?: number;
  extensionConfiguration?: ExtensionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachedFilesConfigurationSummarySchema: Schema<AttachedFilesConfigurationSummary> =
  s.object<AttachedFilesConfigurationSummary>(
    {
      instanceId: s.string(),
      attachmentScope: attachmentScopeSchema,
      maximumSizeLimitInBytes: s.optional(s.int()),
      extensionConfiguration: s.optional(s.lazy(() => extensionConfigurationSchema)),
      _keysMap: {
        instanceId: "InstanceId",
        attachmentScope: "AttachmentScope",
        maximumSizeLimitInBytes: "MaximumSizeLimitInBytes",
        extensionConfiguration: "ExtensionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
