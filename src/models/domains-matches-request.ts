import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchTypeAmazonConnectServiceOperationsApiSchema,
  type MatchTypeAmazonConnectServiceOperationsApi,
} from "./match-type-amazon-connect-service-operations-api.js";

export type DomainsMatchesRequest = {
  /** Specify the type of matching to get similar profiles for. */
  matchType: MatchTypeAmazonConnectServiceOperationsApi;
  /** The string indicating the search key to be used. */
  searchKey: string;
  /** The string based on SearchKey to be searched for similar profiles. */
  searchValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsMatchesRequestSchema: Schema<DomainsMatchesRequest> = s.object<DomainsMatchesRequest>(
  {
    matchType: matchTypeAmazonConnectServiceOperationsApiSchema,
    searchKey: s.string(),
    searchValue: s.string(),
    _keysMap: {
      matchType: "MatchType",
      searchKey: "SearchKey",
      searchValue: "SearchValue",
    },
  },
  { additionalProperties: s.json() },
);
