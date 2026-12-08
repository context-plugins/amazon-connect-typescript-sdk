import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateEventStreamResponse = {
  /** A unique identifier for the event stream. */
  eventStreamArn: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEventStreamResponseSchema: Schema<CreateEventStreamResponse> =
  s.object<CreateEventStreamResponse>(
    {
      eventStreamArn: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        eventStreamArn: "EventStreamArn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
