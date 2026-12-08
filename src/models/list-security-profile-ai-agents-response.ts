import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aiAgentSchema, type AiAgent } from "./ai-agent.js";

export type ListSecurityProfileAiAgentsResponse = {
  /** A list of the allowed AI agents and their types. */
  allowedAiAgents?: AiAgent[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSecurityProfileAiAgentsResponseSchema: Schema<ListSecurityProfileAiAgentsResponse> =
  s.object<ListSecurityProfileAiAgentsResponse>(
    {
      allowedAiAgents: s.optional(s.array(s.lazy(() => aiAgentSchema))),
      nextToken: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        allowedAiAgents: "AllowedAIAgents",
        nextToken: "NextToken",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
