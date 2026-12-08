import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileDimensionSchema, type ProfileDimension } from "./profile-dimension.js";

export type AddressDimension = {
  city?: ProfileDimension;
  country?: ProfileDimension;
  county?: ProfileDimension;
  postalCode?: ProfileDimension;
  province?: ProfileDimension;
  state?: ProfileDimension;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressDimensionSchema: Schema<AddressDimension> = s.object<AddressDimension>(
  {
    city: s.optional(s.lazy(() => profileDimensionSchema)),
    country: s.optional(s.lazy(() => profileDimensionSchema)),
    county: s.optional(s.lazy(() => profileDimensionSchema)),
    postalCode: s.optional(s.lazy(() => profileDimensionSchema)),
    province: s.optional(s.lazy(() => profileDimensionSchema)),
    state: s.optional(s.lazy(() => profileDimensionSchema)),
    _keysMap: {
      city: "City",
      country: "Country",
      county: "County",
      postalCode: "PostalCode",
      province: "Province",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
