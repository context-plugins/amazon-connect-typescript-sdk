import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateQueueResponse = {
  /** The Amazon Resource Name (ARN) of the queue. */
  queueArn?: string;
  /** The identifier for the queue. */
  queueId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createQueueResponseSchema: Schema<CreateQueueResponse> = s.object<CreateQueueResponse>(
  {
    queueArn: s.optional(s.string()),
    queueId: s.optional(s.string()),
    _keysMap: {
      queueArn: "QueueArn",
      queueId: "QueueId",
    },
  },
  { additionalProperties: s.json() },
);
