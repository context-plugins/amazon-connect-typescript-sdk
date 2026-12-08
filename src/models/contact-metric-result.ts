import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactMetricValueSchema, type ContactMetricValue } from "./contact-metric-value.js";
import { nameContactMetricResultSchema, type NameContactMetricResult } from "./name-contact-metric-result.js";

export type ContactMetricResult = {
  /**
   * The name of the metric that was retrieved. This corresponds to the metric name specified in the
   * request, such as POSITION_IN_QUEUE or ESTIMATED_WAIT_TIME.
   */
  name: NameContactMetricResult;
  /** Exactly one member is set. */
  value: ContactMetricValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactMetricResultSchema: Schema<ContactMetricResult> = s.object<ContactMetricResult>(
  {
    name: nameContactMetricResultSchema,
    value: contactMetricValueSchema,
    _keysMap: {
      name: "Name",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
