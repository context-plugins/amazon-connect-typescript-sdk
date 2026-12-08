import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allowedMonitorCapabilitySchema,
  type AllowedMonitorCapability,
} from "./allowed-monitor-capability.js";

export type ContactMonitorRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instanceId in the ARN of the
   * instance.
   */
  instanceId: string;
  /** The identifier of the contact. */
  contactId: string;
  /** The identifier of the user account. */
  userId: string;
  /**
   * Specify which monitoring actions the user is allowed to take. For example, whether the user is
   * allowed to escalate from silent monitoring to barge. AllowedMonitorCapabilities is required if
   * barge is enabled.
   */
  allowedMonitorCapabilities?: AllowedMonitorCapability[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactMonitorRequestSchema: Schema<ContactMonitorRequest> = s.object<ContactMonitorRequest>(
  {
    instanceId: s.string(),
    contactId: s.string(),
    userId: s.string(),
    allowedMonitorCapabilities: s.optional(s.array(s.lazy(() => allowedMonitorCapabilitySchema))),
    clientToken: s.optional(s.string()),
    _keysMap: {
      instanceId: "InstanceId",
      contactId: "ContactId",
      userId: "UserId",
      allowedMonitorCapabilities: "AllowedMonitorCapabilities",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
