import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowModuleAmazonConnectServiceOperationsApiSchema,
  type ContactFlowModuleAmazonConnectServiceOperationsApi,
} from "./contact-flow-module-amazon-connect-service-operations-api.js";

export type SearchContactFlowModulesResponse = {
  /** The search criteria to be used to return flow modules. */
  contactFlowModules?: ContactFlowModuleAmazonConnectServiceOperationsApi[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of flows which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchContactFlowModulesResponseSchema: Schema<SearchContactFlowModulesResponse> =
  s.object<SearchContactFlowModulesResponse>(
    {
      contactFlowModules: s.optional(
        s.array(s.lazy(() => contactFlowModuleAmazonConnectServiceOperationsApiSchema)),
      ),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        contactFlowModules: "ContactFlowModules",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
