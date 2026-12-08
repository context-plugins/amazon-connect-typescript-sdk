import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowAmazonConnectServiceOperationsApiSchema,
  type ContactFlowAmazonConnectServiceOperationsApi,
} from "./contact-flow-amazon-connect-service-operations-api.js";

export type SearchContactFlowsResponse = {
  /** Information about the flows. */
  contactFlows?: ContactFlowAmazonConnectServiceOperationsApi[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of flows which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchContactFlowsResponseSchema: Schema<SearchContactFlowsResponse> =
  s.object<SearchContactFlowsResponse>(
    {
      contactFlows: s.optional(s.array(s.lazy(() => contactFlowAmazonConnectServiceOperationsApiSchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        contactFlows: "ContactFlows",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
