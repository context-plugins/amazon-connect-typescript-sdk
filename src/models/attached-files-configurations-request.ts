import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { extensionConfigurationSchema, type ExtensionConfiguration } from "./extension-configuration.js";

export type AttachedFilesConfigurationsRequest = {
  /**
   * The maximum size limit for attached files in bytes. The minimum value is 1 and the maximum
   * value is 104857600 (100 MB).
   */
  maximumSizeLimitInBytes?: number;
  extensionConfiguration?: ExtensionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachedFilesConfigurationsRequestSchema: Schema<AttachedFilesConfigurationsRequest> =
  s.object<AttachedFilesConfigurationsRequest>(
    {
      maximumSizeLimitInBytes: s.optional(s.int()),
      extensionConfiguration: s.optional(s.lazy(() => extensionConfigurationSchema)),
      _keysMap: {
        maximumSizeLimitInBytes: "MaximumSizeLimitInBytes",
        extensionConfiguration: "ExtensionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
