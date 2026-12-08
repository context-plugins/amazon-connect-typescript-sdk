import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusInstanceTaskTemplateRequestSchema,
  type StatusInstanceTaskTemplateRequest,
} from "./status-instance-task-template-request.js";
import { taskTemplateConstraintsSchema, type TaskTemplateConstraints } from "./task-template-constraints.js";
import {
  taskTemplateContactHooksSchema,
  type TaskTemplateContactHooks,
} from "./task-template-contact-hooks.js";
import { taskTemplateDefaultsSchema, type TaskTemplateDefaults } from "./task-template-defaults.js";
import { taskTemplateFieldSchema, type TaskTemplateField } from "./task-template-field.js";

export type InstanceTaskTemplateRequestUpdateTaskTemplate = {
  /** The name of the task template. */
  name?: string;
  /** The description of the task template. */
  description?: string;
  /**
   * The identifier of the flow that runs by default when a task is created by referencing this
   * template. Although this parameter is marked as optional, the request must contain either a
   * ContactFlowId or a field of type QUICK_CONNECT.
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
  /**
   * Marks a template as ACTIVE or INACTIVE for a task to refer to it. Tasks can only be created
   * from ACTIVE templates. If a template is marked as INACTIVE, then a task that refers to this
   * template cannot be created. Although this parameter is marked as optional, the service requires
   * it when calling UpdateTaskTemplate.
   */
  status?: StatusInstanceTaskTemplateRequest;
  /**
   * Fields that are part of the template. The request must contain exactly one field of type NAME.
   * This field must also be listed in the RequiredFields array within the Constraints parameter.
   */
  fields?: TaskTemplateField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTaskTemplateRequestUpdateTaskTemplateSchema: Schema<InstanceTaskTemplateRequestUpdateTaskTemplate> =
  s.object<InstanceTaskTemplateRequestUpdateTaskTemplate>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      contactFlowId: s.optional(s.string()),
      selfAssignFlowId: s.optional(s.string()),
      contactHooks: s.optional(s.lazy(() => taskTemplateContactHooksSchema)),
      constraints: s.optional(s.lazy(() => taskTemplateConstraintsSchema)),
      defaults: s.optional(s.lazy(() => taskTemplateDefaultsSchema)),
      status: s.optional(s.lazy(() => statusInstanceTaskTemplateRequestSchema)),
      fields: s.optional(s.array(s.lazy(() => taskTemplateFieldSchema))),
      _keysMap: {
        name: "Name",
        description: "Description",
        contactFlowId: "ContactFlowId",
        selfAssignFlowId: "SelfAssignFlowId",
        contactHooks: "ContactHooks",
        constraints: "Constraints",
        defaults: "Defaults",
        status: "Status",
        fields: "Fields",
      },
    },
    { additionalProperties: s.json() },
  );
