import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactTagsRequest = {
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId: string;
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The tags to be assigned to the contact resource. For example, { "Tags": {"key1":"value1",
   * "key2":"value2"} }. Authorization is not supported by this tag.
   */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTagsRequestSchema: Schema<ContactTagsRequest> = s.object<ContactTagsRequest>(
  {
    contactId: s.string(),
    instanceId: s.string(),
    tags: s.record(s.string(), s.string()),
    _keysMap: {
      contactId: "ContactId",
      instanceId: "InstanceId",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
