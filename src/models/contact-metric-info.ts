import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";

export type ContactMetricInfo = {
  /**
   * The name of the metric to retrieve. Supported values are POSITION_IN_QUEUE (returns the
   * contact's current position in the queue) and ESTIMATED_WAIT_TIME (returns the predicted wait
   * time in seconds).
   */
  name: Name;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactMetricInfoSchema: Schema<ContactMetricInfo> = s.object<ContactMetricInfo>(
  {
    name: nameSchema,
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
