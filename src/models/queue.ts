import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outboundCallerConfigSchema, type OutboundCallerConfig } from "./outbound-caller-config.js";
import { outboundEmailConfigSchema, type OutboundEmailConfig } from "./outbound-email-config.js";
import { statusEnabledSchema, type StatusEnabled } from "./status-enabled.js";

export type Queue = {
  /** The name of the queue. */
  name?: string;
  /** The Amazon Resource Name (ARN) for the queue. */
  queueArn?: string;
  /** The identifier for the queue. */
  queueId?: string;
  /** The description of the queue. */
  description?: string;
  outboundCallerConfig?: OutboundCallerConfig;
  outboundEmailConfig?: OutboundEmailConfig;
  /** The identifier for the hours of operation. */
  hoursOfOperationId?: string;
  /** The maximum number of contacts that can be in the queue before it is considered full. */
  maxContacts?: number;
  /** The status of the queue. */
  status?: StatusEnabled;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueSchema: Schema<Queue> = s.object<Queue>(
  {
    name: s.optional(s.string()),
    queueArn: s.optional(s.string()),
    queueId: s.optional(s.string()),
    description: s.optional(s.string()),
    outboundCallerConfig: s.optional(s.lazy(() => outboundCallerConfigSchema)),
    outboundEmailConfig: s.optional(s.lazy(() => outboundEmailConfigSchema)),
    hoursOfOperationId: s.optional(s.string()),
    maxContacts: s.optional(s.int()),
    status: s.optional(s.lazy(() => statusEnabledSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      queueArn: "QueueArn",
      queueId: "QueueId",
      description: "Description",
      outboundCallerConfig: "OutboundCallerConfig",
      outboundEmailConfig: "OutboundEmailConfig",
      hoursOfOperationId: "HoursOfOperationId",
      maxContacts: "MaxContacts",
      status: "Status",
      tags: "Tags",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
