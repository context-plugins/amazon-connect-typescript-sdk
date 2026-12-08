import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactResumeRequest = {
  /** The identifier of the contact. */
  contactId: string;
  /**
   * The identifier of the Connect Customer instance. You can find the instanceId in the ARN of the
   * instance.
   */
  instanceId: string;
  /** The identifier of the flow. */
  contactFlowId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactResumeRequestSchema: Schema<ContactResumeRequest> = s.object<ContactResumeRequest>(
  {
    contactId: s.string(),
    instanceId: s.string(),
    contactFlowId: s.optional(s.string()),
    _keysMap: {
      contactId: "ContactId",
      instanceId: "InstanceId",
      contactFlowId: "ContactFlowId",
    },
  },
  { additionalProperties: s.json() },
);
