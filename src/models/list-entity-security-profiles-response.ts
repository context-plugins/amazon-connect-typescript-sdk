import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityProfileItemSchema, type SecurityProfileItem } from "./security-profile-item.js";

export type ListEntitySecurityProfilesResponse = {
  /** List of Security Profile Object. */
  securityProfiles?: SecurityProfileItem[];
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEntitySecurityProfilesResponseSchema: Schema<ListEntitySecurityProfilesResponse> =
  s.object<ListEntitySecurityProfilesResponse>(
    {
      securityProfiles: s.optional(s.array(s.lazy(() => securityProfileItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        securityProfiles: "SecurityProfiles",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
