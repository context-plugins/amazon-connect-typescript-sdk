import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityTypeUserSchema, type EntityTypeUser } from "./entity-type-user.js";

export type EntitySecurityProfilesSummaryRequest = {
  /** Only supported type is AI_AGENT. */
  entityType: EntityTypeUser;
  /** ARN of a Q in Connect AI Agent. */
  entityArn: string;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The maximum number of results to return per page. The default MaxResult size is 100. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entitySecurityProfilesSummaryRequestSchema: Schema<EntitySecurityProfilesSummaryRequest> =
  s.object<EntitySecurityProfilesSummaryRequest>(
    {
      entityType: entityTypeUserSchema,
      entityArn: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        entityType: "EntityType",
        entityArn: "EntityArn",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
