import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectFilterSchema, type ObjectFilter } from "./object-filter.js";

export type DomainsProfilesObjectsRequest = {
  /** The name of the profile object type. */
  objectTypeName: string;
  /** The unique identifier of a customer profile. */
  profileId: string;
  objectFilter?: ObjectFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsProfilesObjectsRequestSchema: Schema<DomainsProfilesObjectsRequest> =
  s.object<DomainsProfilesObjectsRequest>(
    {
      objectTypeName: s.string(),
      profileId: s.string(),
      objectFilter: s.optional(s.lazy(() => objectFilterSchema)),
      _keysMap: {
        objectTypeName: "ObjectTypeName",
        profileId: "ProfileId",
        objectFilter: "ObjectFilter",
      },
    },
    { additionalProperties: s.json() },
  );
