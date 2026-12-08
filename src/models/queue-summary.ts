import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queueTypeSchema, type QueueType } from "./queue-type.js";

export type QueueSummary = {
  /** The identifier of the queue. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the queue. */
  arn?: string;
  /** The name of the queue. */
  name?: string;
  /** The type of queue. */
  queueType?: QueueType;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueSummarySchema: Schema<QueueSummary> = s.object<QueueSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    queueType: s.optional(s.lazy(() => queueTypeSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
      queueType: "QueueType",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
