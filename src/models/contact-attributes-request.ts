import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactAttributesRequest = {
  /**
   * The identifier of the contact. This is the identifier of the contact associated with the first
   * interaction with the contact center.
   */
  initialContactId: string;
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The Connect Customer attributes. These attributes can be accessed in flows just like any other
   * contact attributes. You can have up to 32,768 UTF-8 bytes across all attributes for a contact.
   * Attribute keys can include only alphanumeric, dash, and underscore characters. In the Set
   * contact attributes block, when the attributes for a contact exceed 32 KB, the contact is routed
   * down the Error branch of the flow. As a mitigation, consider the following options: Remove
   * unnecessary attributes by setting their values to empty. If the attributes are only used in one
   * flow and don't need to be referred to
   */
  attributes: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAttributesRequestSchema: Schema<ContactAttributesRequest> =
  s.object<ContactAttributesRequest>(
    {
      initialContactId: s.string(),
      instanceId: s.string(),
      attributes: s.record(s.string(), s.string()),
      _keysMap: {
        initialContactId: "InitialContactId",
        instanceId: "InstanceId",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
