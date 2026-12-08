import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  quickConnectTypeAmazonConnectServiceContactsApiSchema,
  type QuickConnectTypeAmazonConnectServiceContactsApi,
} from "./quick-connect-type-amazon-connect-service-contacts-api.js";

export type QuickConnectContactData = {
  /** The contact ID for quick connect contact data. */
  contactId?: string;
  /** Timestamp when the quick connect contact was initiated. */
  initiationTimestamp?: Date;
  /** The quick connect ID. */
  quickConnectId?: string;
  /** The name of the quick connect. */
  quickConnectName?: string;
  /** The type of the quick connect. */
  quickConnectType?: QuickConnectTypeAmazonConnectServiceContactsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quickConnectContactDataSchema: Schema<QuickConnectContactData> =
  s.object<QuickConnectContactData>(
    {
      contactId: s.optional(s.string()),
      initiationTimestamp: s.optional(s.dateTime()),
      quickConnectId: s.optional(s.string()),
      quickConnectName: s.optional(s.string()),
      quickConnectType: s.optional(s.lazy(() => quickConnectTypeAmazonConnectServiceContactsApiSchema)),
      _keysMap: {
        contactId: "ContactId",
        initiationTimestamp: "InitiationTimestamp",
        quickConnectId: "QuickConnectId",
        quickConnectName: "QuickConnectName",
        quickConnectType: "QuickConnectType",
      },
    },
    { additionalProperties: s.json() },
  );
