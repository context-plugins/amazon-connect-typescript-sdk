import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { standardIdentifierSchema, type StandardIdentifier } from "./standard-identifier.js";

export type ObjectTypeKey = {
  /**
   * The types of keys that a ProfileObject can have. Each ProfileObject can have only 1 UNIQUE key
   * but multiple PROFILE keys. PROFILE, ASSET, CASE, or ORDER means that this key can be used to
   * tie an object to a PROFILE, ASSET, CASE, or ORDER respectively. UNIQUE means that it can be
   * used to uniquely identify an object. If a key a is marked as SECONDARY, it will be used to
   * search for profiles after all other PROFILE keys have been searched. A LOOKUP_ONLY key is only
   * used to match a profile but is not persisted to be used for searching of the profile. A
   * NEW_ONLY key is only used if the profile does
   */
  standardIdentifiers?: StandardIdentifier[];
  /** The reference for the key name of the fields map. */
  fieldNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const objectTypeKeySchema: Schema<ObjectTypeKey> = s.object<ObjectTypeKey>(
  {
    standardIdentifiers: s.optional(s.array(s.lazy(() => standardIdentifierSchema))),
    fieldNames: s.optional(s.array(s.string())),
    _keysMap: {
      standardIdentifiers: "StandardIdentifiers",
      fieldNames: "FieldNames",
    },
  },
  { additionalProperties: s.json() },
);
