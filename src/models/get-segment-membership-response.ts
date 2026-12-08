import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileQueryFailuresSchema, type ProfileQueryFailures } from "./profile-query-failures.js";
import { profileQueryResultSchema, type ProfileQueryResult } from "./profile-query-result.js";

export type GetSegmentMembershipResponse = {
  /** The unique name of the segment definition. */
  segmentDefinitionName?: string;
  /** An array of maps where each contains a response per profile requested. */
  profiles?: ProfileQueryResult[];
  /** An array of maps where each contains a response per profile failed for the request. */
  failures?: ProfileQueryFailures[];
  /** The timestamp indicating when the segment membership was last computed or updated. */
  lastComputedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSegmentMembershipResponseSchema: Schema<GetSegmentMembershipResponse> =
  s.object<GetSegmentMembershipResponse>(
    {
      segmentDefinitionName: s.optional(s.string()),
      profiles: s.optional(s.array(s.lazy(() => profileQueryResultSchema))),
      failures: s.optional(s.array(s.lazy(() => profileQueryFailuresSchema))),
      lastComputedAt: s.optional(s.dateTime()),
      _keysMap: {
        segmentDefinitionName: "SegmentDefinitionName",
        profiles: "Profiles",
        failures: "Failures",
        lastComputedAt: "LastComputedAt",
      },
    },
    { additionalProperties: s.json() },
  );
