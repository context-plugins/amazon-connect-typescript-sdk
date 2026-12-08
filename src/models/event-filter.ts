import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventFilter = {
  /** The source of the events. */
  source: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventFilterSchema: Schema<EventFilter> = s.object<EventFilter>(
  {
    source: s.string(),
    _keysMap: {
      source: "Source",
    },
  },
  { additionalProperties: s.json() },
);
