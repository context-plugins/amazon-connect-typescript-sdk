import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentItemSchema, type AttachmentItem } from "./attachment-item.js";
import { messageMetadataSchema, type MessageMetadata } from "./message-metadata.js";
import {
  participantRoleAmazonConnectServiceParticipantApiSchema,
  type ParticipantRoleAmazonConnectServiceParticipantApi,
} from "./participant-role-amazon-connect-service-participant-api.js";
import { typeItemSchema, type TypeItem } from "./type-item.js";

export type Item = {
  /**
   * The time when the message or event was sent. It's specified in ISO 8601 format:
   * yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.
   */
  absoluteTime?: string;
  /** The content of the message or event. */
  content?: string;
  /** The type of content of the item. */
  contentType?: string;
  /** The ID of the item. */
  id?: string;
  /** Type of the item: message or event. */
  type?: TypeItem;
  /** The ID of the sender in the session. */
  participantId?: string;
  /** The chat display name of the sender. */
  displayName?: string;
  /** The role of the sender. For example, is it a customer, agent, or system. */
  participantRole?: ParticipantRoleAmazonConnectServiceParticipantApi;
  /** Provides information about the attachments. */
  attachments?: AttachmentItem[];
  messageMetadata?: MessageMetadata;
  /**
   * The contactId on which the transcript item was originally sent. This field is only populated
   * for persistent chats when the transcript item is from the past chat session. For more
   * information, see Enable persistent chat.
   */
  relatedContactId?: string;
  /**
   * The contactId on which the transcript item was originally sent. This field is populated only
   * when the transcript item is from the current chat session.
   */
  contactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemSchema: Schema<Item> = s.object<Item>(
  {
    absoluteTime: s.optional(s.string()),
    content: s.optional(s.string()),
    contentType: s.optional(s.string()),
    id: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeItemSchema)),
    participantId: s.optional(s.string()),
    displayName: s.optional(s.string()),
    participantRole: s.optional(s.lazy(() => participantRoleAmazonConnectServiceParticipantApiSchema)),
    attachments: s.optional(s.array(s.lazy(() => attachmentItemSchema))),
    messageMetadata: s.optional(s.lazy(() => messageMetadataSchema)),
    relatedContactId: s.optional(s.string()),
    contactId: s.optional(s.string()),
    _keysMap: {
      absoluteTime: "AbsoluteTime",
      content: "Content",
      contentType: "ContentType",
      id: "Id",
      type: "Type",
      participantId: "ParticipantId",
      displayName: "DisplayName",
      participantRole: "ParticipantRole",
      attachments: "Attachments",
      messageMetadata: "MessageMetadata",
      relatedContactId: "RelatedContactId",
      contactId: "ContactId",
    },
  },
  { additionalProperties: s.json() },
);
