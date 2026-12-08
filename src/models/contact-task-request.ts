import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceSchema, type Reference } from "./reference.js";
import { segmentAttributeValueSchema, type SegmentAttributeValue } from "./segment-attribute-value.js";
import { taskAttachmentSchema, type TaskAttachment } from "./task-attachment.js";

export type ContactTaskRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The identifier of the previous chat, voice, or task contact. Any updates to user-defined
   * attributes to task contacts linked using the same PreviousContactID will affect every contact
   * in the chain. There can be a maximum of 12 linked task contacts in a chain.
   */
  previousContactId?: string;
  /**
   * The identifier of the flow for initiating the tasks. To see the ContactFlowId in the Connect
   * Customer admin website, on the navigation menu go to Routing, Flows. Choose the flow. On the
   * flow page, under the name of the flow, choose Show additional flow information. The
   * ContactFlowId is the last part of the ARN, shown here in bold:
   * arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/846ec553-a005-41c0-8341-xxxxxxxxxxxx
   */
  contactFlowId?: string;
  /**
   * A custom key-value pair using an attribute map. The attributes are standard Connect Customer
   * attributes, and can be accessed in flows just like any other contact attributes. There can be
   * up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include
   * only alphanumeric, dash, and underscore characters.
   */
  attributes?: Record<string, string>;
  /** The name of a task that is shown to an agent in the Contact Control Panel (CCP). */
  name: string;
  /**
   * A formatted URL that is shown to an agent in the Contact Control Panel (CCP). Tasks can have
   * the following reference types at the time of creation: URL | NUMBER | STRING | DATE | EMAIL.
   * ATTACHMENT is not a supported reference type during task creation.
   */
  references?: Record<string, Reference>;
  /** A description of the task that is shown to an agent in the Contact Control Panel (CCP). */
  description?: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /**
   * The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The
   * scheduled time cannot be in the past. It must be within up to 6 days in future.
   */
  scheduledTime?: Date;
  /**
   * A unique identifier for the task template. For more information about task templates, see
   * Create task templates in the Connect Customer Administrator Guide.
   */
  taskTemplateId?: string;
  /**
   * The identifier for the quick connect. Tasks that are created by using QuickConnectId will use
   * the flow that is defined on agent or queue quick connect. For more information about quick
   * connects, see Create quick connects.
   */
  quickConnectId?: string;
  /**
   * The contactId that is related to this contact. Linking tasks together by using RelatedContactID
   * copies over contact attributes from the related task contact to the new task contact. All
   * updates to user-defined attributes in the new task contact are limited to the individual
   * contact ID, unlike what happens when tasks are linked by using PreviousContactID. There are no
   * limits to the number of contacts that can be linked by using RelatedContactId.
   */
  relatedContactId?: string;
  /**
   * A set of system defined key-value pairs stored on individual contact segments (unique contact
   * ID) using an attribute map. The attributes are standard Connect Customer attributes. They can
   * be accessed in flows. Attribute keys can include only alphanumeric, -, and _. This field can be
   * used to set Contact Expiry as a duration in minutes and set a UserId for the User who created a
   * task. To set contact expiry, a ValueMap must be specified containing the integer number of
   * minutes the contact will be active for before expiring, with SegmentAttributes like {
   * "connect:ContactExpiry": {"ValueMap" : { "E
   */
  segmentAttributes?: Record<string, SegmentAttributeValue>;
  /**
   * List of S3 presigned URLs of task attachments and their file name. You can have a maximum of 5
   * attachments per task.
   */
  attachments?: TaskAttachment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTaskRequestSchema: Schema<ContactTaskRequest> = s.object<ContactTaskRequest>(
  {
    instanceId: s.string(),
    previousContactId: s.optional(s.string()),
    contactFlowId: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
    name: s.string(),
    references: s.optional(
      s.record(
        s.string(),
        s.lazy(() => referenceSchema),
      ),
    ),
    description: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    scheduledTime: s.optional(s.dateTime()),
    taskTemplateId: s.optional(s.string()),
    quickConnectId: s.optional(s.string()),
    relatedContactId: s.optional(s.string()),
    segmentAttributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => segmentAttributeValueSchema),
      ),
    ),
    attachments: s.optional(s.array(s.lazy(() => taskAttachmentSchema))),
    _keysMap: {
      instanceId: "InstanceId",
      previousContactId: "PreviousContactId",
      contactFlowId: "ContactFlowId",
      attributes: "Attributes",
      name: "Name",
      references: "References",
      description: "Description",
      clientToken: "ClientToken",
      scheduledTime: "ScheduledTime",
      taskTemplateId: "TaskTemplateId",
      quickConnectId: "QuickConnectId",
      relatedContactId: "RelatedContactId",
      segmentAttributes: "SegmentAttributes",
      attachments: "Attachments",
    },
  },
  { additionalProperties: s.json() },
);
