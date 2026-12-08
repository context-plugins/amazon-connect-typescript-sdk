import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeSearchContactsTimestampConditionSchema,
  type TypeSearchContactsTimestampCondition,
} from "./type-search-contacts-timestamp-condition.js";

export type SearchContactsTimestampCondition = {
  /** Type of the timestamps to use for the filter. */
  type: TypeSearchContactsTimestampCondition;
  /** Condition of the timestamp on the contact. @default "NOT_EXISTS" */
  conditionType?: "NOT_EXISTS";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchContactsTimestampConditionSchema: Schema<SearchContactsTimestampCondition> =
  s.object<SearchContactsTimestampCondition>(
    {
      type: typeSearchContactsTimestampConditionSchema,
      conditionType: s.defaulted(s.literal("NOT_EXISTS"), "NOT_EXISTS"),
      _keysMap: {
        type: "Type",
        conditionType: "ConditionType",
      },
    },
    { additionalProperties: s.json() },
  );
