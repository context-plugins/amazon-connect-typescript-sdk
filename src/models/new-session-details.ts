import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  chatStreamingConfigurationSchema,
  type ChatStreamingConfiguration,
} from "./chat-streaming-configuration.js";
import { participantDetailsSchema, type ParticipantDetails } from "./participant-details.js";

export type NewSessionDetails = {
  /**
   * The supported chat message content types. Supported types are text/plain, text/markdown,
   * application/json, application/vnd.amazonaws.connect.message.interactive, and
   * application/vnd.amazonaws.connect.message.interactive.response. Content types must always
   * contain text/plain. You can then put any other supported type in the list. For example, all the
   * following lists are valid because they contain text/plain: [text/plain, text/markdown,
   * application/json], [text/markdown, text/plain], [text/plain, application/json,
   * application/vnd.amazonaws.connect.message.interactive.response].
   */
  supportedMessagingContentTypes?: string[];
  participantDetails?: ParticipantDetails;
  /**
   * A custom key-value pair using an attribute map. The attributes are standard Connect Customer
   * attributes. They can be accessed in flows just like any other contact attributes. There can be
   * up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include
   * only alphanumeric, dash, and underscore characters.
   */
  attributes?: Record<string, string>;
  streamingConfiguration?: ChatStreamingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const newSessionDetailsSchema: Schema<NewSessionDetails> = s.object<NewSessionDetails>(
  {
    supportedMessagingContentTypes: s.optional(s.array(s.string())),
    participantDetails: s.optional(s.lazy(() => participantDetailsSchema)),
    attributes: s.optional(s.record(s.string(), s.string())),
    streamingConfiguration: s.optional(s.lazy(() => chatStreamingConfigurationSchema)),
    _keysMap: {
      supportedMessagingContentTypes: "SupportedMessagingContentTypes",
      participantDetails: "ParticipantDetails",
      attributes: "Attributes",
      streamingConfiguration: "StreamingConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
