import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueuesMaxContactsRequest = {
  /** The maximum number of contacts that can be in the queue before it is considered full. */
  maxContacts?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesMaxContactsRequestSchema: Schema<QueuesMaxContactsRequest> =
  s.object<QueuesMaxContactsRequest>(
    {
      maxContacts: s.optional(s.int()),
      _keysMap: {
        maxContacts: "MaxContacts",
      },
    },
    { additionalProperties: s.json() },
  );
