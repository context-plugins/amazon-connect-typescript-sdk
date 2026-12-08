import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CalculatedAttributeValue = {
  /** The unique name of the calculated attribute. */
  calculatedAttributeName?: string;
  /** The display name of the calculated attribute. */
  displayName?: string;
  /**
   * Indicates whether the calculated attribute's value is based on partial data. If the data is
   * partial, it is set to true.
   */
  isDataPartial?: string;
  /** The profile id belonging to this calculated attribute value. */
  profileId?: string;
  /** The value of the calculated attribute. */
  value?: string;
  /** The timestamp of the newest object included in the calculated attribute calculation. */
  lastObjectTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calculatedAttributeValueSchema: Schema<CalculatedAttributeValue> =
  s.object<CalculatedAttributeValue>(
    {
      calculatedAttributeName: s.optional(s.string()),
      displayName: s.optional(s.string()),
      isDataPartial: s.optional(s.string()),
      profileId: s.optional(s.string()),
      value: s.optional(s.string()),
      lastObjectTimestamp: s.optional(s.dateTime()),
      _keysMap: {
        calculatedAttributeName: "CalculatedAttributeName",
        displayName: "DisplayName",
        isDataPartial: "IsDataPartial",
        profileId: "ProfileId",
        value: "Value",
        lastObjectTimestamp: "LastObjectTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
