import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceTaskApiSchema,
  type StatusAmazonConnectServiceTaskApi,
} from "./status-amazon-connect-service-task-api.js";
import { taskTemplateConstraintsSchema, type TaskTemplateConstraints } from "./task-template-constraints.js";
import {
  taskTemplateContactHooksSchema,
  type TaskTemplateContactHooks,
} from "./task-template-contact-hooks.js";
import { taskTemplateDefaultsSchema, type TaskTemplateDefaults } from "./task-template-defaults.js";
import { taskTemplateFieldSchema, type TaskTemplateField } from "./task-template-field.js";

export type UpdateTaskTemplateResponse = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId?: string;
  /** The identifier of the task template resource. */
  id?: string;
  /** The Amazon Resource Name (ARN) for the task template resource. */
  arn?: string;
  /** The name of the task template. */
  name?: string;
  /** The description of the task template. */
  description?: string;
  /**
   * The identifier of the flow that runs by default when a task is created by referencing this
   * template.
   */
  contactFlowId?: string;
  /**
   * The ContactFlowId for the flow that will be run if this template is used to create a
   * self-assigned task.
   */
  selfAssignFlowId?: string;
  contactHooks?: TaskTemplateContactHooks;
  constraints?: TaskTemplateConstraints;
  defaults?: TaskTemplateDefaults;
  /** Fields that are part of the template. */
  fields?: TaskTemplateField[];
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

export const updateTaskTemplateResponseSchema: Schema<UpdateTaskTemplateResponse> =
  s.object<UpdateTaskTemplateResponse>(
    {
      instanceId: s.optional(s.string()),
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      contactFlowId: s.optional(s.string()),
      selfAssignFlowId: s.optional(s.string()),
      contactHooks: s.optional(s.lazy(() => taskTemplateContactHooksSchema)),
      constraints: s.optional(s.lazy(() => taskTemplateConstraintsSchema)),
      defaults: s.optional(s.lazy(() => taskTemplateDefaultsSchema)),
      fields: s.optional(s.array(s.lazy(() => taskTemplateFieldSchema))),
      status: s.optional(s.lazy(() => statusAmazonConnectServiceTaskApiSchema)),
      lastModifiedTime: s.optional(s.dateTime()),
      createdTime: s.optional(s.dateTime()),
      _keysMap: {
        instanceId: "InstanceId",
        id: "Id",
        arn: "Arn",
        name: "Name",
        description: "Description",
        contactFlowId: "ContactFlowId",
        selfAssignFlowId: "SelfAssignFlowId",
        contactHooks: "ContactHooks",
        constraints: "Constraints",
        defaults: "Defaults",
        fields: "Fields",
        status: "Status",
        lastModifiedTime: "LastModifiedTime",
        createdTime: "CreatedTime",
      },
    },
    { additionalProperties: s.json() },
  );
