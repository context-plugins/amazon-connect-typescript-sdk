import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserProficiencyDisassociate = {
  /** The name of user's proficiency. */
  attributeName: string;
  /** The value of user's proficiency. */
  attributeValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userProficiencyDisassociateSchema: Schema<UserProficiencyDisassociate> =
  s.object<UserProficiencyDisassociate>(
    {
      attributeName: s.string(),
      attributeValue: s.string(),
      _keysMap: {
        attributeName: "AttributeName",
        attributeValue: "AttributeValue",
      },
    },
    { additionalProperties: s.json() },
  );
