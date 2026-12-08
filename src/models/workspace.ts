import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  visibilityAmazonConnectServiceWorkspacesApiSchema,
  type VisibilityAmazonConnectServiceWorkspacesApi,
} from "./visibility-amazon-connect-service-workspaces-api.js";
import { workspaceThemeSchema, type WorkspaceTheme } from "./workspace-theme.js";

export type Workspace = {
  /**
   * Controls who can access the workspace. Valid values are: ALL (all users), ASSIGNED (only
   * assigned users and routing profiles), and NONE (not visible).
   */
  visibility?: VisibilityAmazonConnectServiceWorkspacesApi;
  /** The unique identifier of the workspace. */
  id: string;
  /** The name of the workspace. */
  name: string;
  /** The Amazon Resource Name (ARN) of the workspace. */
  arn: string;
  /** The description of the workspace. */
  description?: string;
  theme?: WorkspaceTheme;
  /** The title displayed for the workspace. */
  title?: string;
  /** The timestamp when the workspace was last modified. */
  lastModifiedTime: Date;
  /** The Amazon Web Services Region where the workspace was last modified. */
  lastModifiedRegion?: string;
  /** The tags used to organize, track, or control access for the workspace. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceSchema: Schema<Workspace> = s.object<Workspace>(
  {
    visibility: s.optional(s.lazy(() => visibilityAmazonConnectServiceWorkspacesApiSchema)),
    id: s.string(),
    name: s.string(),
    arn: s.string(),
    description: s.optional(s.string()),
    theme: s.optional(s.lazy(() => workspaceThemeSchema)),
    title: s.optional(s.string()),
    lastModifiedTime: s.dateTime(),
    lastModifiedRegion: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      visibility: "Visibility",
      id: "Id",
      name: "Name",
      arn: "Arn",
      description: "Description",
      theme: "Theme",
      title: "Title",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
