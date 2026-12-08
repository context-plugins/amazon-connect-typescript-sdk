import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactScheduleRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /** The identifier of the contact. */
  contactId: string;
  /**
   * The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The
   * scheduled time cannot be in the past. It must be within up to 6 days in future.
   */
  scheduledTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactScheduleRequestSchema: Schema<ContactScheduleRequest> = s.object<ContactScheduleRequest>(
  {
    instanceId: s.string(),
    contactId: s.string(),
    scheduledTime: s.dateTime(),
    _keysMap: {
      instanceId: "InstanceId",
      contactId: "ContactId",
      scheduledTime: "ScheduledTime",
    },
  },
  { additionalProperties: s.json() },
);
