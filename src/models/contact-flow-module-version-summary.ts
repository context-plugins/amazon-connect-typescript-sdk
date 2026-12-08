import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowModuleVersionSummary = {
  /** The Amazon Resource Name (ARN) of the flow module version. */
  arn?: string;
  /** The description of the flow module version. */
  versionDescription?: string;
  /** The version of the flow module. */
  version?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowModuleVersionSummarySchema: Schema<ContactFlowModuleVersionSummary> =
  s.object<ContactFlowModuleVersionSummary>(
    {
      arn: s.optional(s.string()),
      versionDescription: s.optional(s.string()),
      version: s.optional(s.int()),
      _keysMap: {
        arn: "Arn",
        versionDescription: "VersionDescription",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
