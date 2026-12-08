import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartPosition = {
  /** The ID of the message or event where to start. */
  id?: string;
  /**
   * The time in ISO format where to start. It's specified in ISO 8601 format:
   * yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.
   */
  absoluteTime?: string;
  /** The start position of the most recent message where you want to start. */
  mostRecent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startPositionSchema: Schema<StartPosition> = s.object<StartPosition>(
  {
    id: s.optional(s.string()),
    absoluteTime: s.optional(s.string()),
    mostRecent: s.optional(s.int()),
    _keysMap: {
      id: "Id",
      absoluteTime: "AbsoluteTime",
      mostRecent: "MostRecent",
    },
  },
  { additionalProperties: s.json() },
);
