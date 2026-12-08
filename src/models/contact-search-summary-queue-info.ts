import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactSearchSummaryQueueInfo = {
  /** The unique identifier for the queue. */
  id?: string;
  /** The timestamp when the contact was added to the queue. */
  enqueueTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSearchSummaryQueueInfoSchema: Schema<ContactSearchSummaryQueueInfo> =
  s.object<ContactSearchSummaryQueueInfo>(
    {
      id: s.optional(s.string()),
      enqueueTimestamp: s.optional(s.dateTime()),
      _keysMap: {
        id: "Id",
        enqueueTimestamp: "EnqueueTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
