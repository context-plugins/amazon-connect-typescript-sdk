import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentStatusAmazonConnectServiceOperationsApiSchema,
  type AgentStatusAmazonConnectServiceOperationsApi,
} from "./agent-status-amazon-connect-service-operations-api.js";

export type SearchAgentStatusesResponse = {
  /** The search criteria to be used to return agent statuses. */
  agentStatuses?: AgentStatusAmazonConnectServiceOperationsApi[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of agent statuses which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchAgentStatusesResponseSchema: Schema<SearchAgentStatusesResponse> =
  s.object<SearchAgentStatusesResponse>(
    {
      agentStatuses: s.optional(s.array(s.lazy(() => agentStatusAmazonConnectServiceOperationsApiSchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        agentStatuses: "AgentStatuses",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
