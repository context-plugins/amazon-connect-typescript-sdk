import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateContactFlowModuleVersionResponse = {
  /** The Amazon Resource Name (ARN) of the flow module. */
  contactFlowModuleArn?: string;
  /** The version of the flow module. */
  version?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContactFlowModuleVersionResponseSchema: Schema<CreateContactFlowModuleVersionResponse> =
  s.object<CreateContactFlowModuleVersionResponse>(
    {
      contactFlowModuleArn: s.optional(s.string()),
      version: s.optional(s.int()),
      _keysMap: {
        contactFlowModuleArn: "ContactFlowModuleArn",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
