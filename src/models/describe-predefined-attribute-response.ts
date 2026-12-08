import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { predefinedAttributeSchema, type PredefinedAttribute } from "./predefined-attribute.js";

export type DescribePredefinedAttributeResponse = {
  predefinedAttribute?: PredefinedAttribute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePredefinedAttributeResponseSchema: Schema<DescribePredefinedAttributeResponse> =
  s.object<DescribePredefinedAttributeResponse>(
    {
      predefinedAttribute: s.optional(s.lazy(() => predefinedAttributeSchema)),
      _keysMap: {
        predefinedAttribute: "PredefinedAttribute",
      },
    },
    { additionalProperties: s.json() },
  );
