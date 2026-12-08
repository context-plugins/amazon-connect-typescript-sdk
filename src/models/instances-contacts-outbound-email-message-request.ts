import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateOutboundEmailContentSchema,
  type UpdateOutboundEmailContent,
} from "./update-outbound-email-content.js";

export type InstancesContactsOutboundEmailMessageRequest = {
  emailMessage: UpdateOutboundEmailContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instancesContactsOutboundEmailMessageRequestSchema: Schema<InstancesContactsOutboundEmailMessageRequest> =
  s.object<InstancesContactsOutboundEmailMessageRequest>(
    {
      emailMessage: updateOutboundEmailContentSchema,
      _keysMap: {
        emailMessage: "EmailMessage",
      },
    },
    { additionalProperties: s.json() },
  );
