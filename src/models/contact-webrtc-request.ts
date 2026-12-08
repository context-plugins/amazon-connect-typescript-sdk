import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedCapabilitiesSchema, type AllowedCapabilities } from "./allowed-capabilities.js";
import { participantDetailsSchema, type ParticipantDetails } from "./participant-details.js";
import { referenceSchema, type Reference } from "./reference.js";
import { segmentAttributeValueSchema, type SegmentAttributeValue } from "./segment-attribute-value.js";

export type ContactWebrtcRequest = {
  /**
   * A custom key-value pair using an attribute map. The attributes are standard Connect Customer
   * attributes, and can be accessed in flows just like any other contact attributes. There can be
   * up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include
   * only alphanumeric, -, and _ characters.
   */
  attributes?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs. The token is valid for 7 days after
   * creation. If a contact is already started, the contact ID is returned.
   */
  clientToken?: string;
  /**
   * The identifier of the flow for the call. To see the ContactFlowId in the Connect Customer admin
   * website, on the navigation menu go to Routing, Flows. Choose the flow. On the flow page, under
   * the name of the flow, choose Show additional flow information. The ContactFlowId is the last
   * part of the ARN, shown here in bold:
   * arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/846ec553-a005-41c0-8341-xxxxxxxxxxxx
   */
  contactFlowId: string;
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  allowedCapabilities?: AllowedCapabilities;
  participantDetails: ParticipantDetails;
  /**
   * The unique identifier for an Connect Customer contact. This identifier is related to the
   * contact starting.
   */
  relatedContactId?: string;
  /**
   * A formatted URL that is shown to an agent in the Contact Control Panel (CCP). Tasks can have
   * the following reference types at the time of creation: URL | NUMBER | STRING | DATE | EMAIL.
   * ATTACHMENT is not a supported reference type during task creation.
   */
  references?: Record<string, Reference>;
  /** A description of the task that is shown to an agent in the Contact Control Panel (CCP). */
  description?: string;
  /**
   * A map of system-defined attributes for the WebRTC contact segment. Use the connect:Subtype
   * attribute to specify the channel subtype, such as connect:WebRTC.
   */
  segmentAttributes?: Record<string, SegmentAttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactWebrtcRequestSchema: Schema<ContactWebrtcRequest> = s.object<ContactWebrtcRequest>(
  {
    attributes: s.optional(s.record(s.string(), s.string())),
    clientToken: s.optional(s.string()),
    contactFlowId: s.string(),
    instanceId: s.string(),
    allowedCapabilities: s.optional(s.lazy(() => allowedCapabilitiesSchema)),
    participantDetails: participantDetailsSchema,
    relatedContactId: s.optional(s.string()),
    references: s.optional(
      s.record(
        s.string(),
        s.lazy(() => referenceSchema),
      ),
    ),
    description: s.optional(s.string()),
    segmentAttributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => segmentAttributeValueSchema),
      ),
    ),
    _keysMap: {
      attributes: "Attributes",
      clientToken: "ClientToken",
      contactFlowId: "ContactFlowId",
      instanceId: "InstanceId",
      allowedCapabilities: "AllowedCapabilities",
      participantDetails: "ParticipantDetails",
      relatedContactId: "RelatedContactId",
      references: "References",
      description: "Description",
      segmentAttributes: "SegmentAttributes",
    },
  },
  { additionalProperties: s.json() },
);
