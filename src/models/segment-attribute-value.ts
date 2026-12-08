import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SegmentAttributeValue = {
  /** The value of a segment attribute. */
  valueString?: string;
  /** The value of a segment attribute. */
  valueMap?: Record<string, SegmentAttributeValue>;
  /** The value of a segment attribute. */
  valueInteger?: number;
  /**
   * The value of a segment attribute. This is only supported for system-defined attributes, not for
   * user-defined attributes.
   */
  valueList?: SegmentAttributeValue[];
  /**
   * The value of a segment attribute that has to be a valid ARN. This is only supported for
   * system-defined attributes, not for user-defined attributes.
   */
  valueArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentAttributeValueSchema: Schema<SegmentAttributeValue> = s.object<SegmentAttributeValue>(
  {
    valueString: s.optional(s.string()),
    valueMap: s.optional(
      s.record(
        s.string(),
        s.lazy(() => segmentAttributeValueSchema),
      ),
    ),
    valueInteger: s.optional(s.int()),
    valueList: s.optional(s.array(s.lazy(() => segmentAttributeValueSchema))),
    valueArn: s.optional(s.string()),
    _keysMap: {
      valueString: "ValueString",
      valueMap: "ValueMap",
      valueInteger: "ValueInteger",
      valueList: "ValueList",
      valueArn: "ValueArn",
    },
  },
  { additionalProperties: s.json() },
);
