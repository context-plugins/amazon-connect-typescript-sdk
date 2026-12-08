import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsBatchGetProfilesRequest = {
  /** List of unique identifiers for customer profiles to retrieve. */
  profileIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsBatchGetProfilesRequestSchema: Schema<DomainsBatchGetProfilesRequest> =
  s.object<DomainsBatchGetProfilesRequest>(
    {
      profileIds: s.array(s.string()),
      _keysMap: {
        profileIds: "ProfileIds",
      },
    },
    { additionalProperties: s.json() },
  );
