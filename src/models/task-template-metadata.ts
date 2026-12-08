import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceTaskApiSchema,
  type StatusAmazonConnectServiceTaskApi,
} from "./status-amazon-connect-service-task-api.js";

export type TaskTemplateMetadata = {
  /** A unique identifier for the task template. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the task template. */
  arn?: string;
  /** The name of the task template. */
  name?: string;
  /** The description of the task template. */
  description?: string;
  /**
   * Marks a template as ACTIVE or INACTIVE for a task to refer to it. Tasks can only be created
   * from ACTIVE templates. If a template is marked as INACTIVE, then a task that refers to this
   * template cannot be created.
   */
  status?: StatusAmazonConnectServiceTaskApi;
  /** The timestamp when the task template was last modified. */
  lastModifiedTime?: Date;
  /** The timestamp when the task template was created. */
  createdTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskTemplateMetadataSchema: Schema<TaskTemplateMetadata> = s.object<TaskTemplateMetadata>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonConnectServiceTaskApiSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    createdTime: s.optional(s.dateTime()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
      description: "Description",
      status: "Status",
      lastModifiedTime: "LastModifiedTime",
      createdTime: "CreatedTime",
    },
  },
  { additionalProperties: s.json() },
);
