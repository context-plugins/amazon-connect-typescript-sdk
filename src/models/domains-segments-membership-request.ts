import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsSegmentsMembershipRequest = {
  /** The list of profile IDs to query for. */
  profileIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsSegmentsMembershipRequestSchema: Schema<DomainsSegmentsMembershipRequest> =
  s.object<DomainsSegmentsMembershipRequest>(
    {
      profileIds: s.array(s.string()),
      _keysMap: {
        profileIds: "ProfileIds",
      },
    },
    { additionalProperties: s.json() },
  );
