import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailAddressConfigSchema, type EmailAddressConfig } from "./email-address-config.js";
import { outboundCallerConfigSchema, type OutboundCallerConfig } from "./outbound-caller-config.js";
import { outboundEmailConfigSchema, type OutboundEmailConfig } from "./outbound-email-config.js";

export type QueuesRequest = {
  /** The name of the queue. */
  name: string;
  /** The description of the queue. */
  description?: string;
  outboundCallerConfig?: OutboundCallerConfig;
  outboundEmailConfig?: OutboundEmailConfig;
  /** The identifier for the hours of operation. */
  hoursOfOperationId: string;
  /** The maximum number of contacts that can be in the queue before it is considered full. */
  maxContacts?: number;
  /** The quick connects available to agents who are working the queue. */
  quickConnectIds?: string[];
  /**
   * Configuration list containing the email addresses to associate with the queue during creation.
   * Each configuration specifies an email address ID that agents can select when handling email
   * contacts in this queue.
   */
  emailAddressesConfig?: EmailAddressConfig[];
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesRequestSchema: Schema<QueuesRequest> = s.object<QueuesRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    outboundCallerConfig: s.optional(s.lazy(() => outboundCallerConfigSchema)),
    outboundEmailConfig: s.optional(s.lazy(() => outboundEmailConfigSchema)),
    hoursOfOperationId: s.string(),
    maxContacts: s.optional(s.int()),
    quickConnectIds: s.optional(s.array(s.string())),
    emailAddressesConfig: s.optional(s.array(s.lazy(() => emailAddressConfigSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      description: "Description",
      outboundCallerConfig: "OutboundCallerConfig",
      outboundEmailConfig: "OutboundEmailConfig",
      hoursOfOperationId: "HoursOfOperationId",
      maxContacts: "MaxContacts",
      quickConnectIds: "QuickConnectIds",
      emailAddressesConfig: "EmailAddressesConfig",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
