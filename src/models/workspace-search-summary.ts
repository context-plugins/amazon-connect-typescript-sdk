import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { visibilitySchema, type Visibility } from "./visibility.js";

export type WorkspaceSearchSummary = {
  /** The unique identifier of the workspace. */
  id?: string;
  /** The name of the workspace. */
  name?: string;
  /** The visibility setting of the workspace. */
  visibility?: Visibility;
  /** The description of the workspace. */
  description?: string;
  /** The title displayed for the workspace. */
  title?: string;
  /** The Amazon Resource Name (ARN) of the workspace. */
  arn?: string;
  /** The timestamp when the workspace was created. */
  createdAt?: Date;
  /** The tags associated with the workspace. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceSearchSummarySchema: Schema<WorkspaceSearchSummary> = s.object<WorkspaceSearchSummary>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    visibility: s.optional(s.lazy(() => visibilitySchema)),
    description: s.optional(s.string()),
    title: s.optional(s.string()),
    arn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      id: "Id",
      name: "Name",
      visibility: "Visibility",
      description: "Description",
      title: "Title",
      arn: "Arn",
      createdAt: "CreatedAt",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
