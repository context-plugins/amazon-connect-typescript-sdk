import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowsNameRequest = {
  /** The name of the flow. */
  name?: string;
  /** The description of the flow. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowsNameRequestSchema: Schema<ContactFlowsNameRequest> =
  s.object<ContactFlowsNameRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
