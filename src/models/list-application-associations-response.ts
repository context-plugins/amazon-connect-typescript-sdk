import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationAssociationSummarySchema,
  type ApplicationAssociationSummary,
} from "./application-association-summary.js";

export type ListApplicationAssociationsResponse = {
  /** List of Application Associations for the Application. */
  applicationAssociations?: ApplicationAssociationSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationAssociationsResponseSchema: Schema<ListApplicationAssociationsResponse> =
  s.object<ListApplicationAssociationsResponse>(
    {
      applicationAssociations: s.optional(s.array(s.lazy(() => applicationAssociationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        applicationAssociations: "ApplicationAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
