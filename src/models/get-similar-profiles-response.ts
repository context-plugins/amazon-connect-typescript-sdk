import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchTypeAmazonConnectServiceOperationsApiSchema,
  type MatchTypeAmazonConnectServiceOperationsApi,
} from "./match-type-amazon-connect-service-operations-api.js";

export type GetSimilarProfilesResponse = {
  /** Set of profileIds that belong to the same matching group. */
  profileIds?: string[];
  /** The string matchId that the similar profiles belong to. */
  matchId?: string;
  /** Specify the type of matching to get similar profiles for. */
  matchType?: MatchTypeAmazonConnectServiceOperationsApi;
  /** The integer rule level that the profiles matched on. */
  ruleLevel?: number;
  /**
   * It only has value when the MatchType is ML_BASED_MATCHING.A number between 0 and 1, where a
   * higher score means higher similarity. Examining match confidence scores lets you distinguish
   * between groups of similar records in which the system is highly confident (which you may decide
   * to merge), groups of similar records about which the system is uncertain (which you may decide
   * to have reviewed by a human), and groups of similar records that the system deems to be
   * unlikely (which you may decide to reject). Given confidence scores vary as per the data input,
   * it should not be used as an absolute meas
   */
  confidenceScore?: number;
  /** The pagination token from the previous GetSimilarProfiles API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSimilarProfilesResponseSchema: Schema<GetSimilarProfilesResponse> =
  s.object<GetSimilarProfilesResponse>(
    {
      profileIds: s.optional(s.array(s.string())),
      matchId: s.optional(s.string()),
      matchType: s.optional(s.lazy(() => matchTypeAmazonConnectServiceOperationsApiSchema)),
      ruleLevel: s.optional(s.int()),
      confidenceScore: s.optional(s.float64()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        profileIds: "ProfileIds",
        matchId: "MatchId",
        matchType: "MatchType",
        ruleLevel: "RuleLevel",
        confidenceScore: "ConfidenceScore",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
