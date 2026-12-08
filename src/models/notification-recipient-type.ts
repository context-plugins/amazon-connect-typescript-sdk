import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotificationRecipientType = {
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }. Connect Customer users with the specified tags will be
   * notified.
   */
  userTags?: Record<string, string>;
  /**
   * A list of user IDs. Supports variable injection of
   * $.ContactLens.ContactEvaluation.Agent.AgentId for OnContactEvaluationSubmit event source.
   */
  userIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationRecipientTypeSchema: Schema<NotificationRecipientType> =
  s.object<NotificationRecipientType>(
    {
      userTags: s.optional(s.record(s.string(), s.string())),
      userIds: s.optional(s.array(s.string())),
      _keysMap: {
        userTags: "UserTags",
        userIds: "UserIds",
      },
    },
    { additionalProperties: s.json() },
  );
