import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelAmazonConnectServiceContactsApiSchema,
  type ChannelAmazonConnectServiceContactsApi,
} from "./channel-amazon-connect-service-contacts-api.js";
import { initiationMethodSchema, type InitiationMethod } from "./initiation-method.js";

export type AssociatedContactSummary = {
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId?: string;
  /** The Amazon Resource Name (ARN) of the contact */
  contactArn?: string;
  /** The date and time this contact was initiated, in UTC time. */
  initiationTimestamp?: Date;
  /**
   * The date and time that the customer endpoint disconnected from the current contact, in UTC
   * time. In transfer scenarios, the DisconnectTimestamp of the previous contact indicates the date
   * and time when that contact ended.
   */
  disconnectTimestamp?: Date;
  /** If this contact is related to other contacts, this is the ID of the initial contact. */
  initialContactId?: string;
  /** If this contact is not the first contact, this is the ID of the previous contact. */
  previousContactId?: string;
  /** The contactId that is related to this contact. */
  relatedContactId?: string;
  /** Indicates how the contact was initiated. */
  initiationMethod?: InitiationMethod;
  /** How the contact reached your contact center. */
  channel?: ChannelAmazonConnectServiceContactsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associatedContactSummarySchema: Schema<AssociatedContactSummary> =
  s.object<AssociatedContactSummary>(
    {
      contactId: s.optional(s.string()),
      contactArn: s.optional(s.string()),
      initiationTimestamp: s.optional(s.dateTime()),
      disconnectTimestamp: s.optional(s.dateTime()),
      initialContactId: s.optional(s.string()),
      previousContactId: s.optional(s.string()),
      relatedContactId: s.optional(s.string()),
      initiationMethod: s.optional(s.lazy(() => initiationMethodSchema)),
      channel: s.optional(s.lazy(() => channelAmazonConnectServiceContactsApiSchema)),
      _keysMap: {
        contactId: "ContactId",
        contactArn: "ContactArn",
        initiationTimestamp: "InitiationTimestamp",
        disconnectTimestamp: "DisconnectTimestamp",
        initialContactId: "InitialContactId",
        previousContactId: "PreviousContactId",
        relatedContactId: "RelatedContactId",
        initiationMethod: "InitiationMethod",
        channel: "Channel",
      },
    },
    { additionalProperties: s.json() },
  );
