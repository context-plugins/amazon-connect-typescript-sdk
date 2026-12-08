import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAddress = {
  /** The first line of a customer address. */
  address1?: string;
  /** The second line of a customer address. */
  address2?: string;
  /** The third line of a customer address. */
  address3?: string;
  /** The fourth line of a customer address. */
  address4?: string;
  /** The city in which a customer lives. */
  city?: string;
  /** The county in which a customer lives. */
  county?: string;
  /** The state in which a customer lives. */
  state?: string;
  /** The province in which a customer lives. */
  province?: string;
  /** The country in which a customer lives. */
  country?: string;
  /** The postal code of a customer address. */
  postalCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAddressSchema: Schema<UpdateAddress> = s.object<UpdateAddress>(
  {
    address1: s.optional(s.string()),
    address2: s.optional(s.string()),
    address3: s.optional(s.string()),
    address4: s.optional(s.string()),
    city: s.optional(s.string()),
    county: s.optional(s.string()),
    state: s.optional(s.string()),
    province: s.optional(s.string()),
    country: s.optional(s.string()),
    postalCode: s.optional(s.string()),
    _keysMap: {
      address1: "Address1",
      address2: "Address2",
      address3: "Address3",
      address4: "Address4",
      city: "City",
      county: "County",
      state: "State",
      province: "Province",
      country: "Country",
      postalCode: "PostalCode",
    },
  },
  { additionalProperties: s.json() },
);
