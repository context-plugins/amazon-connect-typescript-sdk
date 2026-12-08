import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactTaskTemplateRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * A unique identifier for the task template. For more information about task templates, see Task
   * templates in the Connect Customer Administrator Guide.
   */
  taskTemplateId: string;
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTaskTemplateRequestSchema: Schema<ContactTaskTemplateRequest> =
  s.object<ContactTaskTemplateRequest>(
    {
      instanceId: s.string(),
      taskTemplateId: s.string(),
      contactId: s.string(),
      _keysMap: {
        instanceId: "InstanceId",
        taskTemplateId: "TaskTemplateId",
        contactId: "ContactId",
      },
    },
    { additionalProperties: s.json() },
  );
