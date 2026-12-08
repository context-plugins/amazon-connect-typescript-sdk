import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataIntegrationAssociationSummarySchema,
  type DataIntegrationAssociationSummary,
} from "./data-integration-association-summary.js";

export type ListDataIntegrationAssociationsResponse = {
  /** The Amazon Resource Name (ARN) and unique ID of the DataIntegration association. */
  dataIntegrationAssociations?: DataIntegrationAssociationSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataIntegrationAssociationsResponseSchema: Schema<ListDataIntegrationAssociationsResponse> =
  s.object<ListDataIntegrationAssociationsResponse>(
    {
      dataIntegrationAssociations: s.optional(s.array(s.lazy(() => dataIntegrationAssociationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        dataIntegrationAssociations: "DataIntegrationAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
