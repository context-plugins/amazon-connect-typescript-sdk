import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartContactConversationalAnalyticsJobResponse = {
  /** The identifier of the Connect Customer instance. */
  instanceId?: string;
  /** The identifier of the contact. */
  contactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startContactConversationalAnalyticsJobResponseSchema: Schema<StartContactConversationalAnalyticsJobResponse> =
  s.object<StartContactConversationalAnalyticsJobResponse>(
    {
      instanceId: s.optional(s.string()),
      contactId: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        contactId: "ContactId",
      },
    },
    { additionalProperties: s.json() },
  );
