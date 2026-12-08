import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type DescribeInstanceAttributeResponse = {
  attribute?: Attribute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceAttributeResponseSchema: Schema<DescribeInstanceAttributeResponse> =
  s.object<DescribeInstanceAttributeResponse>(
    {
      attribute: s.optional(s.lazy(() => attributeSchema)),
      _keysMap: {
        attribute: "Attribute",
      },
    },
    { additionalProperties: s.json() },
  );
