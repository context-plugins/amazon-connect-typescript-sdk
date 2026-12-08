import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowModuleSchema, type FlowModule } from "./flow-module.js";

export type ListSecurityProfileFlowModulesResponse = {
  /** A list of Flow Modules an AI Agent can invoke as a tool. */
  allowedFlowModules?: FlowModule[];
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The time the flow module was last modified. */
  lastModifiedTime?: Date;
  /** The Region that flow module was last modified in. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSecurityProfileFlowModulesResponseSchema: Schema<ListSecurityProfileFlowModulesResponse> =
  s.object<ListSecurityProfileFlowModulesResponse>(
    {
      allowedFlowModules: s.optional(s.array(s.lazy(() => flowModuleSchema))),
      nextToken: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        allowedFlowModules: "AllowedFlowModules",
        nextToken: "NextToken",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
