import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QuickConnectsNameRequest = {
  /** The name of the quick connect. */
  name?: string;
  /** The description of the quick connect. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quickConnectsNameRequestSchema: Schema<QuickConnectsNameRequest> =
  s.object<QuickConnectsNameRequest>(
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
