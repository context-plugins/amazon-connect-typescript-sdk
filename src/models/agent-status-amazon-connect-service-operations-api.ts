import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";
import { typeAgentStatusSchema, type TypeAgentStatus } from "./type-agent-status.js";

export type AgentStatusAmazonConnectServiceOperationsApi = {
  /** The Amazon Resource Name (ARN) of the agent status. */
  agentStatusArn?: string;
  /** The identifier of the agent status. */
  agentStatusId?: string;
  /** The name of the agent status. */
  name?: string;
  /** The description of the agent status. */
  description?: string;
  /** The type of agent status. */
  type?: TypeAgentStatus;
  /** The display order of the agent status. */
  displayOrder?: number;
  /** The state of the agent status. */
  state?: State;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentStatusAmazonConnectServiceOperationsApiSchema: Schema<AgentStatusAmazonConnectServiceOperationsApi> =
  s.object<AgentStatusAmazonConnectServiceOperationsApi>(
    {
      agentStatusArn: s.optional(s.string()),
      agentStatusId: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeAgentStatusSchema)),
      displayOrder: s.optional(s.int()),
      state: s.optional(s.lazy(() => stateSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        agentStatusArn: "AgentStatusARN",
        agentStatusId: "AgentStatusId",
        name: "Name",
        description: "Description",
        type: "Type",
        displayOrder: "DisplayOrder",
        state: "State",
        tags: "Tags",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
