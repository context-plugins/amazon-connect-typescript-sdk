import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailAddressSummary = {
  /** The unique identifier of the email address associated with the queue. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the email address associated with the queue. */
  arn?: string;
  /**
   * Indicates whether this email address is configured as the default outbound email address for
   * the queue. When set to true, this email address is used as the default sender for outbound
   * email contacts from this queue.
   */
  isDefaultOutboundEmail?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailAddressSummarySchema: Schema<EmailAddressSummary> = s.object<EmailAddressSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    isDefaultOutboundEmail: s.optional(s.boolean()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      isDefaultOutboundEmail: "IsDefaultOutboundEmail",
    },
  },
  { additionalProperties: s.json() },
);
