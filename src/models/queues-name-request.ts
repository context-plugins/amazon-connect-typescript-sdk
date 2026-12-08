import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueuesNameRequest = {
  /** The name of the queue. */
  name?: string;
  /** The description of the queue. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesNameRequestSchema: Schema<QueuesNameRequest> = s.object<QueuesNameRequest>(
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
