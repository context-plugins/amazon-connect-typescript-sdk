import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSummarySchema, type ApplicationSummary } from "./application-summary.js";

export type ListApplicationsResponse = {
  /** The Applications associated with this account. */
  applications?: ApplicationSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationsResponseSchema: Schema<ListApplicationsResponse> =
  s.object<ListApplicationsResponse>(
    {
      applications: s.optional(s.array(s.lazy(() => applicationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        applications: "Applications",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
