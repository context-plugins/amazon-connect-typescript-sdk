import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateContactFlowVersionResponse = {
  /** The Amazon Resource Name (ARN) of the flow. */
  contactFlowArn?: string;
  /** The identifier of the flow version. */
  version?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContactFlowVersionResponseSchema: Schema<CreateContactFlowVersionResponse> =
  s.object<CreateContactFlowVersionResponse>(
    {
      contactFlowArn: s.optional(s.string()),
      version: s.optional(s.int()),
      _keysMap: {
        contactFlowArn: "ContactFlowArn",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
