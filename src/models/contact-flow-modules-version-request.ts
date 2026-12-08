import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowModulesVersionRequest = {
  /** The description of the flow module version. */
  description?: string;
  /** Indicates the checksum value of the flow module content. */
  flowModuleContentSha256?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowModulesVersionRequestSchema: Schema<ContactFlowModulesVersionRequest> =
  s.object<ContactFlowModulesVersionRequest>(
    {
      description: s.optional(s.string()),
      flowModuleContentSha256: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        flowModuleContentSha256: "FlowModuleContentSha256",
      },
    },
    { additionalProperties: s.json() },
  );
