import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactRecordingTypeSchema, type ContactRecordingType } from "./contact-recording-type.js";

export type ContactSuspendRecordingRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /** The identifier of the contact. */
  contactId: string;
  /**
   * The identifier of the contact. This is the identifier of the contact associated with the first
   * interaction with the contact center.
   */
  initialContactId: string;
  /** The type of recording being operated on. */
  contactRecordingType?: ContactRecordingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSuspendRecordingRequestSchema: Schema<ContactSuspendRecordingRequest> =
  s.object<ContactSuspendRecordingRequest>(
    {
      instanceId: s.string(),
      contactId: s.string(),
      initialContactId: s.string(),
      contactRecordingType: s.optional(s.lazy(() => contactRecordingTypeSchema)),
      _keysMap: {
        instanceId: "InstanceId",
        contactId: "ContactId",
        initialContactId: "InitialContactId",
        contactRecordingType: "ContactRecordingType",
      },
    },
    { additionalProperties: s.json() },
  );
