import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuccessfulProfileOutboundRequest = {
  clientToken?: string;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successfulProfileOutboundRequestSchema: Schema<SuccessfulProfileOutboundRequest> =
  s.object<SuccessfulProfileOutboundRequest>(
    {
      clientToken: s.optional(s.string()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
