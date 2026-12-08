import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { segmentAttributeValueSchema, type SegmentAttributeValue } from "./segment-attribute-value.js";

export type ContactSearchSummarySegmentAttributeValue = {
  /** The value of a segment attribute represented as a string. */
  valueString?: string;
  /** The key and value of a segment attribute. */
  valueMap?: Record<string, SegmentAttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSearchSummarySegmentAttributeValueSchema: Schema<ContactSearchSummarySegmentAttributeValue> =
  s.object<ContactSearchSummarySegmentAttributeValue>(
    {
      valueString: s.optional(s.string()),
      valueMap: s.optional(
        s.record(
          s.string(),
          s.lazy(() => segmentAttributeValueSchema),
        ),
      ),
      _keysMap: {
        valueString: "ValueString",
        valueMap: "ValueMap",
      },
    },
    { additionalProperties: s.json() },
  );
