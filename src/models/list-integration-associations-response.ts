import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  integrationAssociationSummarySchema,
  type IntegrationAssociationSummary,
} from "./integration-association-summary.js";

export type ListIntegrationAssociationsResponse = {
  /** The associations. */
  integrationAssociationSummaryList?: IntegrationAssociationSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIntegrationAssociationsResponseSchema: Schema<ListIntegrationAssociationsResponse> =
  s.object<ListIntegrationAssociationsResponse>(
    {
      integrationAssociationSummaryList: s.optional(
        s.array(s.lazy(() => integrationAssociationSummarySchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        integrationAssociationSummaryList: "IntegrationAssociationSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
