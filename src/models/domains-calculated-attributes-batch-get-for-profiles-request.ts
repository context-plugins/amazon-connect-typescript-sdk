import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionOverridesSchema, type ConditionOverrides } from "./condition-overrides.js";

export type DomainsCalculatedAttributesBatchGetForProfilesRequest = {
  /** List of unique identifiers for customer profiles to retrieve. */
  profileIds: string[];
  conditionOverrides?: ConditionOverrides;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCalculatedAttributesBatchGetForProfilesRequestSchema: Schema<DomainsCalculatedAttributesBatchGetForProfilesRequest> =
  s.object<DomainsCalculatedAttributesBatchGetForProfilesRequest>(
    {
      profileIds: s.array(s.string()),
      conditionOverrides: s.optional(s.lazy(() => conditionOverridesSchema)),
      _keysMap: {
        profileIds: "ProfileIds",
        conditionOverrides: "ConditionOverrides",
      },
    },
    { additionalProperties: s.json() },
  );
