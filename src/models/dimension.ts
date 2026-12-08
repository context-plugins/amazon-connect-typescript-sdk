import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  calculatedAttributeDimensionSchema,
  type CalculatedAttributeDimension,
} from "./calculated-attribute-dimension.js";
import { profileAttributesSchema, type ProfileAttributes } from "./profile-attributes.js";

/** Exactly one member is set. */
export type Dimension = {
  profileAttributes?: ProfileAttributes;
  /** Object that holds the calculated attributes to segment on. */
  calculatedAttributes?: Record<string, CalculatedAttributeDimension>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionSchema: Schema<Dimension> = s.object<Dimension>(
  {
    profileAttributes: s.optional(s.lazy(() => profileAttributesSchema)),
    calculatedAttributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => calculatedAttributeDimensionSchema),
      ),
    ),
    _keysMap: {
      profileAttributes: "ProfileAttributes",
      calculatedAttributes: "CalculatedAttributes",
    },
  },
  { additionalProperties: s.json() },
);
