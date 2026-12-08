import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsProfilesKeysDeleteRequest = {
  /** The unique identifier of a customer profile. */
  profileId: string;
  /** A searchable identifier of a customer profile. */
  keyName: string;
  /** A list of key values. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsProfilesKeysDeleteRequestSchema: Schema<DomainsProfilesKeysDeleteRequest> =
  s.object<DomainsProfilesKeysDeleteRequest>(
    {
      profileId: s.string(),
      keyName: s.string(),
      values: s.array(s.string()),
      _keysMap: {
        profileId: "ProfileId",
        keyName: "KeyName",
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
