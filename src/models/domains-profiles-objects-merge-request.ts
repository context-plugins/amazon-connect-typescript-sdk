import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSourceProfileIdsSchema, type FieldSourceProfileIds } from "./field-source-profile-ids.js";

export type DomainsProfilesObjectsMergeRequest = {
  /** The identifier of the profile to be taken. */
  mainProfileId: string;
  /** The identifier of the profile to be merged into MainProfileId. */
  profileIdsToBeMerged: string[];
  fieldSourceProfileIds?: FieldSourceProfileIds;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsProfilesObjectsMergeRequestSchema: Schema<DomainsProfilesObjectsMergeRequest> =
  s.object<DomainsProfilesObjectsMergeRequest>(
    {
      mainProfileId: s.string(),
      profileIdsToBeMerged: s.array(s.string()),
      fieldSourceProfileIds: s.optional(s.lazy(() => fieldSourceProfileIdsSchema)),
      _keysMap: {
        mainProfileId: "MainProfileId",
        profileIdsToBeMerged: "ProfileIdsToBeMerged",
        fieldSourceProfileIds: "FieldSourceProfileIds",
      },
    },
    { additionalProperties: s.json() },
  );
