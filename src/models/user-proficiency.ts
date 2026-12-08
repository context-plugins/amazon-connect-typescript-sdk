import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserProficiency = {
  /**
   * The name of user's proficiency. You must use name of predefined attribute present in the
   * Connect Customer instance.
   */
  attributeName: string;
  /**
   * The value of user's proficiency. You must use value of predefined attribute present in the
   * Connect Customer instance.
   */
  attributeValue: string;
  /** The level of the proficiency. The valid values are 1, 2, 3, 4 and 5. */
  level: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userProficiencySchema: Schema<UserProficiency> = s.object<UserProficiency>(
  {
    attributeName: s.string(),
    attributeValue: s.string(),
    level: s.float64(),
    _keysMap: {
      attributeName: "AttributeName",
      attributeValue: "AttributeValue",
      level: "Level",
    },
  },
  { additionalProperties: s.json() },
);
