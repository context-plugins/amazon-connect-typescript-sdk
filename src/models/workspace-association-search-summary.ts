import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspaceAssociationSearchSummary = {
  /** The identifier of the workspace. */
  workspaceId?: string;
  /** The Amazon Resource Name (ARN) of the workspace. */
  workspaceArn?: string;
  /** The identifier of the associated resource (user or routing profile). */
  resourceId?: string;
  /** The Amazon Resource Name (ARN) of the associated resource. */
  resourceArn?: string;
  /**
   * The type of resource associated with the workspace. Valid values are: USER and ROUTING_PROFILE.
   */
  resourceType?: string;
  /** The name of the associated resource. */
  resourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceAssociationSearchSummarySchema: Schema<WorkspaceAssociationSearchSummary> =
  s.object<WorkspaceAssociationSearchSummary>(
    {
      workspaceId: s.optional(s.string()),
      workspaceArn: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceArn: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      resourceName: s.optional(s.string()),
      _keysMap: {
        workspaceId: "WorkspaceId",
        workspaceArn: "WorkspaceArn",
        resourceId: "ResourceId",
        resourceArn: "ResourceArn",
        resourceType: "ResourceType",
        resourceName: "ResourceName",
      },
    },
    { additionalProperties: s.json() },
  );
