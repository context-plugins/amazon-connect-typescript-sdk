import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachedFilesConfigurationSchema,
  type AttachedFilesConfiguration,
} from "./attached-files-configuration.js";

export type DescribeAttachedFilesConfigurationResponse = {
  attachedFilesConfiguration: AttachedFilesConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAttachedFilesConfigurationResponseSchema: Schema<DescribeAttachedFilesConfigurationResponse> =
  s.object<DescribeAttachedFilesConfigurationResponse>(
    {
      attachedFilesConfiguration: attachedFilesConfigurationSchema,
      _keysMap: {
        attachedFilesConfiguration: "AttachedFilesConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
