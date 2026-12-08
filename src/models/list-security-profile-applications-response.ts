import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSchema, type Application } from "./application.js";

export type ListSecurityProfileApplicationsResponse = {
  /** A list of the third-party application's metadata. */
  applications?: Application[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSecurityProfileApplicationsResponseSchema: Schema<ListSecurityProfileApplicationsResponse> =
  s.object<ListSecurityProfileApplicationsResponse>(
    {
      applications: s.optional(s.array(s.lazy(() => applicationSchema))),
      nextToken: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        applications: "Applications",
        nextToken: "NextToken",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
