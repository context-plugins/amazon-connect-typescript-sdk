import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendEventResponse = {
  /** The ID of the response. */
  id?: string;
  /**
   * The time when the event was sent. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ.
   * For example, 2019-11-08T02:41:28.172Z.
   */
  absoluteTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendEventResponseSchema: Schema<SendEventResponse> = s.object<SendEventResponse>(
  {
    id: s.optional(s.string()),
    absoluteTime: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      absoluteTime: "AbsoluteTime",
    },
  },
  { additionalProperties: s.json() },
);
