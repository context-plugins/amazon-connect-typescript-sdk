import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  batchPutContactResponseSchema,
  type BatchPutContactResponse,
} from "../models/batch-put-contact-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  contactAssistantRequestSchema,
  type ContactAssistantRequest,
} from "../models/contact-assistant-request.js";
import {
  contactAttributesRequestSchema,
  type ContactAttributesRequest,
} from "../models/contact-attributes-request.js";
import { contactBatchRequestSchema, type ContactBatchRequest } from "../models/contact-batch-request.js";
import { contactChatRequestSchema, type ContactChatRequest } from "../models/contact-chat-request.js";
import {
  contactCreateContactRequestSchema,
  type ContactCreateContactRequest,
} from "../models/contact-create-contact-request.js";
import {
  contactCreateParticipantRequestSchema,
  type ContactCreateParticipantRequest,
} from "../models/contact-create-participant-request.js";
import { contactDeleteRequestSchema, type ContactDeleteRequest } from "../models/contact-delete-request.js";
import { contactEmailRequestSchema, type ContactEmailRequest } from "../models/contact-email-request.js";
import {
  contactListRealTimeAnalysisSegmentsV2RequestSchema,
  type ContactListRealTimeAnalysisSegmentsV2Request,
} from "../models/contact-list-real-time-analysis-segments-v2-request.js";
import {
  contactMonitorRequestSchema,
  type ContactMonitorRequest,
} from "../models/contact-monitor-request.js";
import {
  contactNotFoundExceptionSchema,
  type ContactNotFoundException,
} from "../models/contact-not-found-exception.js";
import {
  contactNotTerminatedExceptionSchema,
  type ContactNotTerminatedException,
} from "../models/contact-not-terminated-exception.js";
import {
  contactOutboundChatRequestSchema,
  type ContactOutboundChatRequest,
} from "../models/contact-outbound-chat-request.js";
import {
  contactOutboundEmailRequestSchema,
  type ContactOutboundEmailRequest,
} from "../models/contact-outbound-email-request.js";
import {
  contactOutboundVoiceRequestSchema,
  type ContactOutboundVoiceRequest,
} from "../models/contact-outbound-voice-request.js";
import {
  contactParticipantRoleConfigRequestSchema,
  type ContactParticipantRoleConfigRequest,
} from "../models/contact-participant-role-config-request.js";
import { contactPauseRequestSchema, type ContactPauseRequest } from "../models/contact-pause-request.js";
import {
  contactPersistentContactAssociationRequestSchema,
  type ContactPersistentContactAssociationRequest,
} from "../models/contact-persistent-contact-association-request.js";
import {
  contactResumeRecordingRequestSchema,
  type ContactResumeRecordingRequest,
} from "../models/contact-resume-recording-request.js";
import { contactResumeRequestSchema, type ContactResumeRequest } from "../models/contact-resume-request.js";
import {
  contactScheduleRequestSchema,
  type ContactScheduleRequest,
} from "../models/contact-schedule-request.js";
import {
  contactScreenSharingRequestSchema,
  type ContactScreenSharingRequest,
} from "../models/contact-screen-sharing-request.js";
import {
  contactStartContactMediaProcessingRequestSchema,
  type ContactStartContactMediaProcessingRequest,
} from "../models/contact-start-contact-media-processing-request.js";
import {
  contactStartConversationalAnalyticsJobRequestSchema,
  type ContactStartConversationalAnalyticsJobRequest,
} from "../models/contact-start-conversational-analytics-job-request.js";
import {
  contactStartRecordingRequestSchema,
  type ContactStartRecordingRequest,
} from "../models/contact-start-recording-request.js";
import {
  contactStartStreamingRequestSchema,
  type ContactStartStreamingRequest,
} from "../models/contact-start-streaming-request.js";
import {
  contactStopContactMediaProcessingRequestSchema,
  type ContactStopContactMediaProcessingRequest,
} from "../models/contact-stop-contact-media-processing-request.js";
import {
  contactStopRecordingRequestSchema,
  type ContactStopRecordingRequest,
} from "../models/contact-stop-recording-request.js";
import { contactStopRequestSchema, type ContactStopRequest } from "../models/contact-stop-request.js";
import {
  contactStopStreamingRequestSchema,
  type ContactStopStreamingRequest,
} from "../models/contact-stop-streaming-request.js";
import {
  contactSuspendRecordingRequestSchema,
  type ContactSuspendRecordingRequest,
} from "../models/contact-suspend-recording-request.js";
import { contactTagsRequestSchema, type ContactTagsRequest } from "../models/contact-tags-request.js";
import { contactTaskRequestSchema, type ContactTaskRequest } from "../models/contact-task-request.js";
import {
  contactTaskTemplateRequestSchema,
  type ContactTaskTemplateRequest,
} from "../models/contact-task-template-request.js";
import {
  contactTransferRequestSchema,
  type ContactTransferRequest,
} from "../models/contact-transfer-request.js";
import {
  contactUpdateParticipantAuthenticationRequestSchema,
  type ContactUpdateParticipantAuthenticationRequest,
} from "../models/contact-update-participant-authentication-request.js";
import { contactWebrtcRequestSchema, type ContactWebrtcRequest } from "../models/contact-webrtc-request.js";
import { contactsRequestSchema, type ContactsRequest } from "../models/contacts-request.js";
import {
  createContactResponseSchema,
  type CreateContactResponse,
} from "../models/create-contact-response.js";
import {
  createParticipantResponseSchema,
  type CreateParticipantResponse,
} from "../models/create-participant-response.js";
import {
  createPersistentContactAssociationResponseSchema,
  type CreatePersistentContactAssociationResponse,
} from "../models/create-persistent-contact-association-response.js";
import {
  describeContactResponseSchema,
  type DescribeContactResponse,
} from "../models/describe-contact-response.js";
import {
  destinationNotAllowedExceptionSchema,
  type DestinationNotAllowedException,
} from "../models/destination-not-allowed-exception.js";
import {
  getContactAttributesResponseSchema,
  type GetContactAttributesResponse,
} from "../models/get-contact-attributes-response.js";
import { idempotencyExceptionSchema, type IdempotencyException } from "../models/idempotency-exception.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidActiveRegionExceptionSchema,
  type InvalidActiveRegionException,
} from "../models/invalid-active-region-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listAssociatedContactsResponseSchema,
  type ListAssociatedContactsResponse,
} from "../models/list-associated-contacts-response.js";
import {
  listContactReferencesResponseSchema,
  type ListContactReferencesResponse,
} from "../models/list-contact-references-response.js";
import {
  listRealtimeContactAnalysisSegmentsV2ResponseSchema,
  type ListRealtimeContactAnalysisSegmentsV2Response,
} from "../models/list-realtime-contact-analysis-segments-v2-response.js";
import {
  monitorContactResponseSchema,
  type MonitorContactResponse,
} from "../models/monitor-contact-response.js";
import {
  outputTypeNotFoundExceptionSchema,
  type OutputTypeNotFoundException,
} from "../models/output-type-not-found-exception.js";
import { referenceTypeSchema, type ReferenceType } from "../models/reference-type.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  searchContactsRequestSchema,
  type SearchContactsRequest,
} from "../models/search-contacts-request.js";
import {
  searchContactsResponseSchema,
  type SearchContactsResponse,
} from "../models/search-contacts-response.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startAssistantContactResponseSchema,
  type StartAssistantContactResponse,
} from "../models/start-assistant-contact-response.js";
import {
  startChatContactResponseSchema,
  type StartChatContactResponse,
} from "../models/start-chat-contact-response.js";
import {
  startContactConversationalAnalyticsJobResponseSchema,
  type StartContactConversationalAnalyticsJobResponse,
} from "../models/start-contact-conversational-analytics-job-response.js";
import {
  startContactStreamingResponseSchema,
  type StartContactStreamingResponse,
} from "../models/start-contact-streaming-response.js";
import {
  startEmailContactResponseSchema,
  type StartEmailContactResponse,
} from "../models/start-email-contact-response.js";
import {
  startOutboundChatContactResponseSchema,
  type StartOutboundChatContactResponse,
} from "../models/start-outbound-chat-contact-response.js";
import {
  startOutboundEmailContactResponseSchema,
  type StartOutboundEmailContactResponse,
} from "../models/start-outbound-email-contact-response.js";
import {
  startOutboundVoiceContactResponseSchema,
  type StartOutboundVoiceContactResponse,
} from "../models/start-outbound-voice-contact-response.js";
import {
  startTaskContactResponseSchema,
  type StartTaskContactResponse,
} from "../models/start-task-contact-response.js";
import {
  startWebRtcContactResponseSchema,
  type StartWebRtcContactResponse,
} from "../models/start-web-rtc-contact-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  transferContactResponseSchema,
  type TransferContactResponse,
} from "../models/transfer-contact-response.js";
import { usersContactRequestSchema, type UsersContactRequest } from "../models/users-contact-request.js";
import type { Servers } from "../servers.js";

export class Contacts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Put Contact
   *
   * @remarks
   * Only the Connect Customer outbound campaigns service principal is allowed to assume a role in
   * your account and call this API. Allows you to create a batch of contacts in Connect Customer.
   * The outbound campaigns capability ingests dial requests via the PutDialRequestBatch API. It
   * then uses BatchPutContact to create contacts corresponding to those dial requests. If agents
   * are available, the dial requests are dialed out, which results in a voice call. The resulting
   * voice call uses the same contactId that was created by BatchPutContact.
   *
   * @returns Success
   *
   * @throws {@link Contacts.BatchPutContactError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchPutContact(
    request: Contacts.BatchPutContactRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchPutContactResponse, Contacts.BatchPutContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact/batch/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactBatchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchPutContactResponseSchema },
        errorFactory: Contacts.BatchPutContactError,
      },
      options,
    );
  }

  /**
   * Create Contact
   *
   * @remarks
   * Only the VOICE, EMAIL, and TASK channels are supported. For VOICE: The supported initiation
   * method is TRANSFER. The contacts created with this initiation method have a subtype
   * connect:ExternalAudio. For EMAIL: The supported initiation methods are OUTBOUND, AGENT_REPLY,
   * and FLOW. For TASK: The supported initiation method is API. Contacts created with this API have
   * a sub-type of connect:ExternalTask. Creates a new VOICE, EMAIL, or TASK contact. After a
   * contact is created, you can move it to the desired state by using the InitiateAs parameter.
   * While you can use API to create task contacts that are in the COMPLETED state, you must contact
   * Amazon Web Services Support before using it for bulk import use cases. Bulk import causes your
   * requests to be throttled or fail if your CreateContact limits aren't high enough.
   *
   * @returns Success
   *
   * @throws {@link Contacts.CreateContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContact(
    request: Contacts.CreateContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateContactResponse, Contacts.CreateContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact/create-contact"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactCreateContactRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createContactResponseSchema },
        errorFactory: Contacts.CreateContactError,
      },
      options,
    );
  }

  /**
   * Create Participant
   *
   * @remarks
   * Adds a new participant into an on-going chat contact or webRTC call. For more information, see
   * Customize chat flow experiences by integrating custom participants or Enable multi-user web,
   * in-app, and video calling.
   *
   * @returns Success
   *
   * @throws {@link Contacts.CreateParticipantError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createParticipant(
    request: Contacts.CreateParticipantRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateParticipantResponse, Contacts.CreateParticipantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/create-participant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactCreateParticipantRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createParticipantResponseSchema },
        errorFactory: Contacts.CreateParticipantError,
      },
      options,
    );
  }

  /**
   * Create Persistent Contact Association
   *
   * @remarks
   * Enables rehydration of chats for the lifespan of a contact. For more information about chat
   * rehydration, see Enable persistent chat in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Contacts.CreatePersistentContactAssociationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPersistentContactAssociation(
    request: Contacts.CreatePersistentContactAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreatePersistentContactAssociationResponse,
    Contacts.CreatePersistentContactAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/contact/persistent-contact-association/{InstanceId}/{InitialContactId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "InitialContactId", value: request.initialContactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactPersistentContactAssociationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPersistentContactAssociationResponseSchema },
        errorFactory: Contacts.CreatePersistentContactAssociationError,
      },
      options,
    );
  }

  /**
   * Delete Contact Data
   *
   * @remarks
   * Deletes the specified fields containing personally identifiable information (PII) from a
   * contact in the specified Connect Customer instance. We redact PII (such as customer endpoints,
   * additional email recipients, and the email subject) from the contact and its associated contact
   * trace record (CTR). The contact must be in a terminated state. This deletion is permanent and
   * cannot be undone. Performing this operation permanently deletes the specified PII. There is no
   * retention period; you cannot recover the data after deletion. We remove only the fields that
   * Connect Customer identifies and stores as PII. Any PII that you place in fields outside the
   * scope of this operation remains your responsibility to remove.
   *
   * @returns Success
   *
   * @throws {@link Contacts.DeleteContactDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContactData(
    request: Contacts.DeleteContactDataRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.DeleteContactDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/delete/{InstanceId}/{ContactId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.DeleteContactDataError,
      },
      options,
    );
  }

  /**
   * Describe Contact
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Describes the
   * specified contact. Use cases Following are common uses cases for this API: Retrieve contact
   * information such as the caller's phone number and the specific number the caller dialed to
   * integrate into custom monitoring or custom agent experience solutions. Detect when a customer
   * chat session disconnects due to a network issue on the agent's end. Use the DisconnectReason
   * field in the ContactTraceRecord to detect this event and then re-queue the chat for followup.
   * Identify after contact work (ACW) duration and call recordings information when a COMPLETED
   * event is received by using the contact event stream. Important things to know SystemEndpoint is
   * not populated for contacts with initiation method of MONITOR, QUEUE_TRANSFER, or CALLBACK
   * Contact information remains available in Connect Customer for 24 months from the
   * InitiationTimestamp, and then it is deleted. Only contact information that is available in
   * Connect Customer is returned by this API. Endpoints: See Connect Customer endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link Contacts.DescribeContactError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeContact(
    request: Contacts.DescribeContactRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeContactResponse, Contacts.DescribeContactError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{InstanceId}/{ContactId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeContactResponseSchema },
        errorFactory: Contacts.DescribeContactError,
      },
      options,
    );
  }

  /**
   * Dismiss User Contact
   *
   * @remarks
   * Dismisses contacts from an agent’s CCP and returns the agent to an available state, which
   * allows the agent to receive a new routed contact. Contacts can only be dismissed if they are in
   * a MISSED, ERROR, ENDED, or REJECTED state in the Agent Event Stream.
   *
   * @returns Success
   *
   * @throws {@link Contacts.DismissUserContactError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  dismissUserContact(
    request: Contacts.DismissUserContactRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.DismissUserContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/contact"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "UserId", value: request.userId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersContactRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.DismissUserContactError,
      },
      options,
    );
  }

  /**
   * Get Contact Attributes
   *
   * @remarks
   * Retrieves the contact attributes for the specified contact.
   *
   * @returns Success
   *
   * @throws {@link Contacts.GetContactAttributesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactAttributes(
    request: Contacts.GetContactAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetContactAttributesResponse, Contacts.GetContactAttributesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact/attributes/{InstanceId}/{InitialContactId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "InitialContactId", value: request.initialContactId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getContactAttributesResponseSchema },
        errorFactory: Contacts.GetContactAttributesError,
      },
      options,
    );
  }

  /**
   * List Associated Contacts
   *
   * @remarks
   * Provides information about contact tree, a list of associated contacts with a unique
   * identifier.
   *
   * @returns Success
   *
   * @throws {@link Contacts.ListAssociatedContactsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAssociatedContacts(
    request: Contacts.ListAssociatedContactsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAssociatedContactsResponse, Contacts.ListAssociatedContactsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact/associated/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssociatedContactsResponseSchema },
        errorFactory: Contacts.ListAssociatedContactsError,
      },
      options,
    );
  }

  /**
   * List Contact References
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. For the specified
   * referenceTypes, returns a list of references associated with the contact. References are links
   * to documents that are related to a contact, such as emails, attachments, or URLs.
   *
   * @returns Success
   *
   * @throws {@link Contacts.ListContactReferencesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContactReferences(
    request: Contacts.ListContactReferencesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListContactReferencesResponse, Contacts.ListContactReferencesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact/references/{InstanceId}/{ContactId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactId", value: request.contactId, schema: s.string() },
        ],
        query: [
          {
            name: "referenceTypes",
            value: request.referenceTypes,
            schema: s.array(s.lazy(() => referenceTypeSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listContactReferencesResponseSchema },
        errorFactory: Contacts.ListContactReferencesError,
      },
      options,
    );
  }

  /**
   * List Realtime Contact Analysis Segments V2
   *
   * @remarks
   * Provides a list of analysis segments for a real-time chat analysis session. This API supports
   * CHAT channels only. This API does not support VOICE. If you attempt to use it for VOICE, an
   * InvalidRequestException occurs.
   *
   * @returns Success
   *
   * @throws {@link Contacts.ListRealtimeContactAnalysisSegmentsV2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRealtimeContactAnalysisSegmentsV2(
    request: Contacts.ListRealtimeContactAnalysisSegmentsV2Request,
    options?: RequestOptions,
  ): ApiPromise<
    ListRealtimeContactAnalysisSegmentsV2Response,
    Contacts.ListRealtimeContactAnalysisSegmentsV2Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/contact/list-real-time-analysis-segments-v2/{InstanceId}/{ContactId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactListRealTimeAnalysisSegmentsV2RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listRealtimeContactAnalysisSegmentsV2ResponseSchema },
        errorFactory: Contacts.ListRealtimeContactAnalysisSegmentsV2Error,
      },
      options,
    );
  }

  /**
   * Monitor Contact
   *
   * @remarks
   * Initiates silent monitoring of a contact. The Contact Control Panel (CCP) of the user specified
   * by userId will be set to silent monitoring mode on the contact.
   *
   * @returns Success
   *
   * @throws {@link Contacts.MonitorContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  monitorContact(
    request: Contacts.MonitorContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<MonitorContactResponse, Contacts.MonitorContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/monitor"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactMonitorRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: monitorContactResponseSchema },
        errorFactory: Contacts.MonitorContactError,
      },
      options,
    );
  }

  /**
   * Pause Contact
   *
   * @remarks
   * Pauses an ongoing task or email contact.
   *
   * @returns Success
   *
   * @throws {@link Contacts.PauseContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  pauseContact(
    request: Contacts.PauseContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.PauseContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/pause"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactPauseRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.PauseContactError,
      },
      options,
    );
  }

  /**
   * Resume Contact
   *
   * @remarks
   * Resumes a task or email contact in a paused state.
   *
   * @returns Success
   *
   * @throws {@link Contacts.ResumeContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resumeContact(
    request: Contacts.ResumeContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.ResumeContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/resume"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactResumeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.ResumeContactError,
      },
      options,
    );
  }

  /**
   * Resume Contact Recording
   *
   * @remarks
   * When a contact is being recorded, and the recording has been suspended using
   * SuspendContactRecording, this API resumes recording whatever recording is selected in the flow
   * configuration: call, screen, or both. If only call recording or only screen recording is
   * enabled, then it would resume. Voice and screen recordings are supported.
   *
   * @returns Success
   *
   * @throws {@link Contacts.ResumeContactRecordingError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resumeContactRecording(
    request: Contacts.ResumeContactRecordingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.ResumeContactRecordingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/resume-recording"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactResumeRecordingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.ResumeContactRecordingError,
      },
      options,
    );
  }

  /**
   * Search Contacts
   *
   * @remarks
   * Searches contacts in an Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Contacts.SearchContactsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchContacts(
    request: Contacts.SearchContactsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchContactsResponse, Contacts.SearchContactsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-contacts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchContactsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchContactsResponseSchema },
        errorFactory: Contacts.SearchContactsError,
      },
      options,
    );
  }

  /**
   * Start Assistant Contact
   *
   * @remarks
   * Starts a chat contact with an AI agent. Use the returned ParticipantToken with the
   * CreateParticipantConnection operation. For more information about chat, see the following
   * topics in the Connect Customer Administrator Guide: Concepts: Web and mobile messaging
   * capabilities in Connect Customer Connect Customer Chat security best practices
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartAssistantContactError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startAssistantContact(
    request: Contacts.StartAssistantContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartAssistantContactResponse, Contacts.StartAssistantContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact/assistant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactAssistantRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startAssistantContactResponseSchema },
        errorFactory: Contacts.StartAssistantContactError,
      },
      options,
    );
  }

  /**
   * Start Chat Contact
   *
   * @remarks
   * Initiates a flow to start a new chat for the customer. Response of this API provides a token
   * required to obtain credentials from the CreateParticipantConnection API in the Connect Customer
   * Participant Service. When a new chat contact is successfully created, clients must subscribe to
   * the participant’s connection for the created chat within 5 minutes. This is achieved by
   * invoking CreateParticipantConnection with WEBSOCKET and CONNECTION_CREDENTIALS. To receive
   * connection information directly in the response, set ConnectionTypes on the request. To
   * initiate real-time message streaming when the chat is created, set ChatStreamingConfiguration
   * on the request. Both parameters are optional. A 429 error occurs in the following situations:
   * API rate limit is exceeded. API TPS throttling returns a TooManyRequests exception. The quota
   * for concurrent active chats is exceeded. Active chat throttling returns a
   * LimitExceededException. If you use the ChatDurationInMinutes parameter and receive a 400 error,
   * your account may not support the ability to configure custom chat durations. For more
   * information, contact Amazon Web Services Support. For more information about chat, see the
   * following topics in
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartChatContactError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startChatContact(
    request: Contacts.StartChatContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartChatContactResponse, Contacts.StartChatContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact/chat"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactChatRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startChatContactResponseSchema },
        errorFactory: Contacts.StartChatContactError,
      },
      options,
    );
  }

  /**
   * Start Contact Conversational Analytics Job
   *
   * @remarks
   * Starts a Contact Lens post-call analytics job for the specified contact. This API runs
   * Conversational Analytics post-contact analysis on a voice recording that is already attached to
   * the contact, generating transcription, sentiment analysis, redaction, and summarization results
   * based on the provided configuration. A voice recording must already be attached to the contact
   * before calling this API. Use CreateAttachedFile to attach a recording from an S3 source URI.
   * For example, you can call CreateContact, then CreateAttachedFile, then
   * StartContactConversationalAnalyticsJob to create a contact, attach a recording, and run
   * post-call analytics.
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartContactConversationalAnalyticsJobError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startContactConversationalAnalyticsJob(
    request: Contacts.StartContactConversationalAnalyticsJobRequest,
    options?: RequestOptions,
  ): ApiPromise<
    StartContactConversationalAnalyticsJobResponse,
    Contacts.StartContactConversationalAnalyticsJobError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/contact/start-conversational-analytics-job/{InstanceId}/{ContactId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactStartConversationalAnalyticsJobRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startContactConversationalAnalyticsJobResponseSchema },
        errorFactory: Contacts.StartContactConversationalAnalyticsJobError,
      },
      options,
    );
  }

  /**
   * Start Contact Media Processing
   *
   * @remarks
   * Enables in-flight message processing for an ongoing chat session. Message processing will stay
   * active for the rest of the chat, even if an individual contact segment ends.
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartContactMediaProcessingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startContactMediaProcessing(
    request: Contacts.StartContactMediaProcessingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.StartContactMediaProcessingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/start-contact-media-processing"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactStartContactMediaProcessingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.StartContactMediaProcessingError,
      },
      options,
    );
  }

  /**
   * Start Contact Recording
   *
   * @remarks
   * Starts recording the contact: If the API is called before the agent joins the call, recording
   * starts when the agent joins the call. If the API is called after the agent joins the call,
   * recording starts at the time of the API call. StartContactRecording is a one-time action. For
   * example, if you use StopContactRecording to stop recording an ongoing call, you can't use
   * StartContactRecording to restart it. For scenarios where the recording has started and you want
   * to suspend and resume it, such as when collecting sensitive information (for example, a credit
   * card number), use SuspendContactRecording and ResumeContactRecording. You can use this API to
   * override the recording behavior configured in the Set recording behavior block. Only voice
   * recordings are supported at this time.
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartContactRecordingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startContactRecording(
    request: Contacts.StartContactRecordingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.StartContactRecordingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/start-recording"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactStartRecordingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.StartContactRecordingError,
      },
      options,
    );
  }

  /**
   * Start Contact Streaming
   *
   * @remarks
   * Initiates real-time message streaming for a new chat contact. For more information about
   * message streaming, see Enable real-time chat message streaming in the Connect Customer
   * Administrator Guide. For more information about chat, see the following topics in the Connect
   * Customer Administrator Guide: Concepts: Web and mobile messaging capabilities in Connect
   * Customer Connect Customer Chat security best practices
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartContactStreamingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startContactStreaming(
    request: Contacts.StartContactStreamingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartContactStreamingResponse, Contacts.StartContactStreamingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/start-streaming"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactStartStreamingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startContactStreamingResponseSchema },
        errorFactory: Contacts.StartContactStreamingError,
      },
      options,
    );
  }

  /**
   * Start Email Contact
   *
   * @remarks
   * Creates an inbound email contact and initiates a flow to start the email contact for the
   * customer. Response of this API provides the ContactId of the email contact created.
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartEmailContactError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startEmailContact(
    request: Contacts.StartEmailContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartEmailContactResponse, Contacts.StartEmailContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact/email"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactEmailRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startEmailContactResponseSchema },
        errorFactory: Contacts.StartEmailContactError,
      },
      options,
    );
  }

  /**
   * Start Outbound Chat Contact
   *
   * @remarks
   * Initiates a new outbound SMS or WhatsApp contact to a customer. Response of this API provides
   * the ContactId of the outbound SMS or WhatsApp contact created. SourceEndpoint only supports
   * Endpoints with CONNECT_PHONENUMBER_ARN as Type and DestinationEndpoint only supports Endpoints
   * with TELEPHONE_NUMBER as Type. ContactFlowId initiates the flow to manage the new contact
   * created. This API can be used to initiate outbound SMS or WhatsApp contacts for an agent, or it
   * can also deflect an ongoing contact to an outbound SMS or WhatsApp contact by using the
   * StartOutboundChatContact Flow Action. For more information about using SMS or WhatsApp in
   * Connect Customer, see the following topics in the Connect Customer Administrator Guide: Set up
   * SMS messaging Request an SMS-enabled phone number through Amazon Web Services End User
   * Messaging SMS Set up WhatsApp Business messaging
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartOutboundChatContactError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startOutboundChatContact(
    request: Contacts.StartOutboundChatContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartOutboundChatContactResponse, Contacts.StartOutboundChatContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact/outbound-chat"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactOutboundChatRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startOutboundChatContactResponseSchema },
        errorFactory: Contacts.StartOutboundChatContactError,
      },
      options,
    );
  }

  /**
   * Start Outbound Email Contact
   *
   * @remarks
   * Initiates a flow to send an agent reply or outbound email contact (created from the
   * CreateContact API) to a customer.
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartOutboundEmailContactError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startOutboundEmailContact(
    request: Contacts.StartOutboundEmailContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartOutboundEmailContactResponse, Contacts.StartOutboundEmailContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact/outbound-email"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactOutboundEmailRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startOutboundEmailContactResponseSchema },
        errorFactory: Contacts.StartOutboundEmailContactError,
      },
      options,
    );
  }

  /**
   * Start Outbound Voice Contact
   *
   * @remarks
   * Places an outbound call to a contact, and then initiates the flow. It performs the actions in
   * the flow that's specified (in ContactFlowId). Agents do not initiate the outbound API, which
   * means that they do not dial the contact. If the flow places an outbound call to a contact, and
   * then puts the contact in queue, the call is then routed to the agent, like any other inbound
   * case. Dialing timeout for this operation can be configured with the “RingTimeoutInSeconds”
   * parameter. If not specified, the default dialing timeout will be 60 seconds which means if the
   * call is not connected within 60 seconds, it fails. UK numbers with a 447 prefix are not allowed
   * by default. Before you can dial these UK mobile numbers, you must submit a service quota
   * increase request. For more information, see Connect Customer Service Quotas in the Connect
   * Customer Administrator Guide. Campaign calls are not allowed by default. Before you can make a
   * call with TrafficType = CAMPAIGN, you must submit a service quota increase request to the quota
   * Connect Customer campaigns. For Preview dialing mode, only the Amazon Connect outbound
   * campaigns service principal is allowed to assume a role in your account and call this
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartOutboundVoiceContactError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startOutboundVoiceContact(
    request: Contacts.StartOutboundVoiceContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartOutboundVoiceContactResponse, Contacts.StartOutboundVoiceContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact/outbound-voice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactOutboundVoiceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startOutboundVoiceContactResponseSchema },
        errorFactory: Contacts.StartOutboundVoiceContactError,
      },
      options,
    );
  }

  /**
   * Start Screen Sharing
   *
   * @remarks
   * Starts screen sharing for a contact. For more information about screen sharing, see Set up
   * in-app, web, video calling, and screen sharing capabilities in the Connect Customer
   * Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartScreenSharingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startScreenSharing(
    request: Contacts.StartScreenSharingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.StartScreenSharingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact/screen-sharing"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactScreenSharingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.StartScreenSharingError,
      },
      options,
    );
  }

  /**
   * Start Task Contact
   *
   * @remarks
   * Initiates a flow to start a new task contact. For more information about task contacts, see
   * Concepts: Tasks in Connect Customer in the Connect Customer Administrator Guide. When using
   * PreviousContactId and RelatedContactId input parameters, note the following: PreviousContactId
   * Any updates to user-defined task contact attributes on any contact linked through the same
   * PreviousContactId will affect every contact in the chain. There can be a maximum of 12 linked
   * task contacts in a chain. That is, 12 task contacts can be created that share the same
   * PreviousContactId. RelatedContactId Copies contact attributes from the related task contact to
   * the new contact. Any update on attributes in a new task contact does not update attributes on
   * previous contact. There’s no limit on the number of task contacts that can be created that use
   * the same RelatedContactId. In addition, when calling StartTaskContact include only one of these
   * parameters: ContactFlowID, QuickConnectID, or TaskTemplateID. Only one parameter is required as
   * long as the task template has a flow configured to run it. If more than one parameter is
   * specified, or only the TaskTemplateID is specified but it does not have a flow confi
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartTaskContactError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startTaskContact(
    request: Contacts.StartTaskContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartTaskContactResponse, Contacts.StartTaskContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact/task"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactTaskRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startTaskContactResponseSchema },
        errorFactory: Contacts.StartTaskContactError,
      },
      options,
    );
  }

  /**
   * Start Web RTCContact
   *
   * @remarks
   * Places an inbound in-app, web, or video call to a contact, and then initiates the flow. It
   * performs the actions in the flow that are specified (in ContactFlowId) and present in the
   * Connect Customer instance (specified as InstanceId).
   *
   * @returns Success
   *
   * @throws {@link Contacts.StartWebRtcContactError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startWebRtcContact(
    request: Contacts.StartWebRtcContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartWebRtcContactResponse, Contacts.StartWebRtcContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact/webrtc"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactWebrtcRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startWebRtcContactResponseSchema },
        errorFactory: Contacts.StartWebRtcContactError,
      },
      options,
    );
  }

  /**
   * Stop Contact
   *
   * @remarks
   * Ends the specified contact. Use this API to stop queued callbacks. It does not work for voice
   * contacts that use the following initiation methods: DISCONNECT TRANSFER QUEUE_TRANSFER
   * EXTERNAL_OUTBOUND MONITOR Chat and task contacts can be terminated in any state, regardless of
   * initiation method.
   *
   * @returns Success
   *
   * @throws {@link Contacts.StopContactError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopContact(
    request: Contacts.StopContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.StopContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/stop"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactStopRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.StopContactError,
      },
      options,
    );
  }

  /**
   * Stop Contact Media Processing
   *
   * @remarks
   * Stops in-flight message processing for an ongoing chat session.
   *
   * @returns Success
   *
   * @throws {@link Contacts.StopContactMediaProcessingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopContactMediaProcessing(
    request: Contacts.StopContactMediaProcessingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.StopContactMediaProcessingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/stop-contact-media-processing"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactStopContactMediaProcessingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.StopContactMediaProcessingError,
      },
      options,
    );
  }

  /**
   * Stop Contact Recording
   *
   * @remarks
   * Stops recording a call when a contact is being recorded. StopContactRecording is a one-time
   * action. If you use StopContactRecording to stop recording an ongoing call, you can't use
   * StartContactRecording to restart it. For scenarios where the recording has started and you want
   * to suspend it for sensitive information (for example, to collect a credit card number), and
   * then restart it, use SuspendContactRecording and ResumeContactRecording. Only voice recordings
   * are supported at this time.
   *
   * @returns Success
   *
   * @throws {@link Contacts.StopContactRecordingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopContactRecording(
    request: Contacts.StopContactRecordingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.StopContactRecordingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/stop-recording"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactStopRecordingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.StopContactRecordingError,
      },
      options,
    );
  }

  /**
   * Stop Contact Streaming
   *
   * @remarks
   * Ends message streaming on a specified contact. To restart message streaming on that contact,
   * call the StartContactStreaming API.
   *
   * @returns Success
   *
   * @throws {@link Contacts.StopContactStreamingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopContactStreaming(
    request: Contacts.StopContactStreamingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.StopContactStreamingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/stop-streaming"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactStopStreamingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.StopContactStreamingError,
      },
      options,
    );
  }

  /**
   * Suspend Contact Recording
   *
   * @remarks
   * When a contact is being recorded, this API suspends recording whatever is selected in the flow
   * configuration: call (IVR or agent), screen, or both. If only call recording or only screen
   * recording is enabled, then it would be suspended. For example, you might suspend the screen
   * recording while collecting sensitive information, such as a credit card number. Then use
   * ResumeContactRecording to restart recording the screen. The period of time that the recording
   * is suspended is filled with silence in the final recording. Voice (IVR, agent) and screen
   * recordings are supported.
   *
   * @returns Success
   *
   * @throws {@link Contacts.SuspendContactRecordingError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  suspendContactRecording(
    request: Contacts.SuspendContactRecordingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.SuspendContactRecordingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/suspend-recording"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactSuspendRecordingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.SuspendContactRecordingError,
      },
      options,
    );
  }

  /**
   * Tag Contact
   *
   * @remarks
   * Adds the specified tags to the contact resource. For more information about this API is used,
   * see Set up granular billing for a detailed view of your Connect Customer usage.
   *
   * @returns Success
   *
   * @throws {@link Contacts.TagContactError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagContact(
    request: Contacts.TagContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.TagContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/tags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactTagsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.TagContactError,
      },
      options,
    );
  }

  /**
   * Transfer Contact
   *
   * @remarks
   * Transfers TASK or EMAIL contacts from one agent or queue to another agent or queue at any point
   * after a contact is created. You can transfer a contact to another queue by providing the flow
   * which orchestrates the contact to the destination queue. This gives you more control over
   * contact handling and helps you adhere to the service level agreement (SLA) guaranteed to your
   * customers. Note the following requirements: Transfer is only supported for TASK and EMAIL
   * contacts. Do not use both QueueId and UserId in the same call. The following flow types are
   * supported: Inbound flow, Transfer to agent flow, and Transfer to queue flow. The
   * TransferContact API can be called only on active contacts. A contact cannot be transferred more
   * than 11 times.
   *
   * @returns Success
   *
   * @throws {@link Contacts.TransferContactError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  transferContact(
    request: Contacts.TransferContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TransferContactResponse, Contacts.TransferContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/transfer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactTransferRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: transferContactResponseSchema },
        errorFactory: Contacts.TransferContactError,
      },
      options,
    );
  }

  /**
   * Untag Contact
   *
   * @remarks
   * Removes the specified tags from the contact resource. For more information about this API is
   * used, see Set up granular billing for a detailed view of your Connect Customer usage.
   *
   * @returns Success
   *
   * @throws {@link Contacts.UntagContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagContact(
    request: Contacts.UntagContactRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.UntagContactError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/contact/tags/{InstanceId}/{ContactId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ContactId", value: request.contactId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [{ name: "TagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.UntagContactError,
      },
      options,
    );
  }

  /**
   * Update Contact
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Adds or updates
   * user-defined contact information associated with the specified contact. At least one field to
   * be updated must be present in the request. You can add or update user-defined contact
   * information for both ongoing and completed contacts.
   *
   * @returns Success
   *
   * @throws {@link Contacts.UpdateContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContact(
    request: Contacts.UpdateContactRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.UpdateContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contacts/{InstanceId}/{ContactId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => contactsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.UpdateContactError,
      },
      options,
    );
  }

  /**
   * Update Contact Attributes
   *
   * @remarks
   * Creates or updates user-defined contact attributes associated with the specified contact. You
   * can create or update user-defined attributes for both ongoing and completed contacts. For
   * example, while the call is active, you can update the customer's name or the reason the
   * customer called. You can add notes about steps that the agent took during the call that display
   * to the next agent that takes the call. You can also update attributes for a contact using data
   * from your CRM application and save the data with the contact in Connect Customer. You could
   * also flag calls for additional analysis, such as legal review or to identify abusive callers.
   * Contact attributes are available in Connect Customer for 24 months, and are then deleted. For
   * information about contact record retention and the maximum size of the contact record
   * attributes section, see Feature specifications in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Contacts.UpdateContactAttributesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContactAttributes(
    request: Contacts.UpdateContactAttributesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.UpdateContactAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/attributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactAttributesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.UpdateContactAttributesError,
      },
      options,
    );
  }

  /**
   * Update Contact Schedule
   *
   * @remarks
   * Updates the scheduled time of a task contact that is already scheduled.
   *
   * @returns Success
   *
   * @throws {@link Contacts.UpdateContactScheduleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContactSchedule(
    request: Contacts.UpdateContactScheduleRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.UpdateContactScheduleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/schedule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactScheduleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.UpdateContactScheduleError,
      },
      options,
    );
  }

  /**
   * Update Contact Task Template
   *
   * @remarks
   * Updates the task template association on an existing task contact. You can update the task
   * template on a contact before assignment to support tasks that are created without a template
   * (for example Rules or disconnect flows) or change the agent interaction form to represent the
   * latest task data (for example an initial request that was submitted as a refund gets updated to
   * an account cancellation and requires a new template). This operation can only be used with task
   * contacts that are in progress and not connected to an agent. A task template can be updated a
   * maximum of 5 times per contact. The task's references must be compatible with the fields of the
   * target task template. If the target template has a required field, the task must have a
   * corresponding reference with a matching name and compatible type. The following task template
   * field types map to reference types: TEXT, TEXT_AREA, BOOLEAN, and SINGLE_SELECT map to
   * references of type STRING. NUMBER maps to references of type NUMBER. DATE_TIME maps to
   * references of type DATE. URL maps to references of type URL. EMAIL maps to references of type
   * EMAIL. References corresponding to TEXT fields must be fewer than 512 characters. TEXT_ARE
   *
   * @returns Success
   *
   * @throws {@link Contacts.UpdateContactTaskTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContactTaskTemplate(
    request: Contacts.UpdateContactTaskTemplateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.UpdateContactTaskTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/task-template"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactTaskTemplateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.UpdateContactTaskTemplateError,
      },
      options,
    );
  }

  /**
   * Update Participant Authentication
   *
   * @remarks
   * Instructs Connect Customer to resume the authentication process. The subsequent actions depend
   * on the request body contents: If a code is provided: Connect retrieves the identity information
   * from Amazon Cognito and imports it into Connect Customer Profiles. If an error is provided: The
   * error branch of the Authenticate Customer block is executed. The API returns a success response
   * to acknowledge the request. However, the interaction and exchange of identity information occur
   * asynchronously after the response is returned.
   *
   * @returns Success
   *
   * @throws {@link Contacts.UpdateParticipantAuthenticationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateParticipantAuthentication(
    request: Contacts.UpdateParticipantAuthenticationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.UpdateParticipantAuthenticationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/update-participant-authentication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactUpdateParticipantAuthenticationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.UpdateParticipantAuthenticationError,
      },
      options,
    );
  }

  /**
   * Update Participant Role Config
   *
   * @remarks
   * Updates timeouts for when human chat participants are to be considered idle, and when agents
   * are automatically disconnected from a chat due to idleness. You can set four timers: Customer
   * idle timeout Customer auto-disconnect timeout Agent idle timeout Agent auto-disconnect timeout
   * For more information about how chat timeouts work, see Set up chat timeouts for human
   * participants.
   *
   * @returns Success
   *
   * @throws {@link Contacts.UpdateParticipantRoleConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateParticipantRoleConfig(
    request: Contacts.UpdateParticipantRoleConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.UpdateParticipantRoleConfigError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact/participant-role-config/{InstanceId}/{ContactId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactParticipantRoleConfigRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.UpdateParticipantRoleConfigError,
      },
      options,
    );
  }
}

export namespace Contacts {
  export type BatchPutContactRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: ContactBatchRequest;
  };

  export class BatchPutContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchPutContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "idempotencyException", decode: { kind: "json", schema: idempotencyExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type CreateContactRequest = {
    body?: ContactCreateContactRequest;
  };

  export class CreateContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreateParticipantRequest = {
    body?: ContactCreateParticipantRequest;
  };

  export class CreateParticipantError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateParticipantError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreatePersistentContactAssociationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * This is the contactId of the current contact that the CreatePersistentContactAssociation API
     * is being called from.
     */
    initialContactId: string;
    body?: ContactPersistentContactAssociationRequest;
  };

  export class CreatePersistentContactAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePersistentContactAssociationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteContactDataRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The identifier of the contact. You can delete PII only from a contact that has been
     * disconnected (is in a terminated state).
     */
    contactId: string;
    body?: ContactDeleteRequest;
  };

  export class DeleteContactDataError extends ApiError {
    declare readonly payload:
      | Declared<"contactNotTerminatedException", ContactNotTerminatedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactDataError> = [
      {
        on: 409,
        kind: "contactNotTerminatedException",
        decode: { kind: "json", schema: contactNotTerminatedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeContactRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the contact. */
    contactId: string;
  };

  export class DescribeContactError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContactError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DismissUserContactRequest = {
    /** The identifier of the user account. */
    userId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instanceId in the ARN of
     * the instance.
     */
    instanceId: string;
    body?: UsersContactRequest;
  };

  export class DismissUserContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DismissUserContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetContactAttributesRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    /** The identifier of the initial contact. */
    initialContactId: string;
  };

  export class GetContactAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactAttributesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListAssociatedContactsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the contact in this instance of Connect Customer. */
    contactId: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
  };

  export class ListAssociatedContactsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssociatedContactsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListContactReferencesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the initial contact. */
    contactId: string;
    /** The type of reference. */
    referenceTypes: ReferenceType[];
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results. This is not expected to be set, because the
     * value returned in the previous response is always null.
     */
    nextToken?: string;
  };

  export class ListContactReferencesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContactReferencesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListRealtimeContactAnalysisSegmentsV2Request = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the contact in this instance of Connect Customer. */
    contactId: string;
    body?: ContactListRealTimeAnalysisSegmentsV2Request;
  };

  export class ListRealtimeContactAnalysisSegmentsV2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"outputTypeNotFoundException", OutputTypeNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRealtimeContactAnalysisSegmentsV2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "outputTypeNotFoundException",
        decode: { kind: "json", schema: outputTypeNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type MonitorContactRequest = {
    body?: ContactMonitorRequest;
  };

  export class MonitorContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<MonitorContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "idempotencyException", decode: { kind: "json", schema: idempotencyExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type PauseContactRequest = {
    body?: ContactPauseRequest;
  };

  export class PauseContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PauseContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ResumeContactRequest = {
    body?: ContactResumeRequest;
  };

  export class ResumeContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResumeContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ResumeContactRecordingRequest = {
    body?: ContactResumeRecordingRequest;
  };

  export class ResumeContactRecordingError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidActiveRegionException", InvalidActiveRegionException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResumeContactRecordingError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidActiveRegionException",
        decode: { kind: "json", schema: invalidActiveRegionExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type SearchContactsRequestParams = {
    body?: SearchContactsRequest;
  };

  export class SearchContactsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchContactsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StartAssistantContactRequest = {
    body?: ContactAssistantRequest;
  };

  export class StartAssistantContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartAssistantContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type StartChatContactRequest = {
    body?: ContactChatRequest;
  };

  export class StartChatContactError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartChatContactError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type StartContactConversationalAnalyticsJobRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the contact in this instance of Connect Customer. */
    contactId: string;
    body?: ContactStartConversationalAnalyticsJobRequest;
  };

  export class StartContactConversationalAnalyticsJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartContactConversationalAnalyticsJobError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "idempotencyException", decode: { kind: "json", schema: idempotencyExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StartContactMediaProcessingRequest = {
    body?: ContactStartContactMediaProcessingRequest;
  };

  export class StartContactMediaProcessingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartContactMediaProcessingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type StartContactRecordingRequest = {
    body?: ContactStartRecordingRequest;
  };

  export class StartContactRecordingError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidActiveRegionException", InvalidActiveRegionException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartContactRecordingError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidActiveRegionException",
        decode: { kind: "json", schema: invalidActiveRegionExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type StartContactStreamingRequest = {
    body?: ContactStartStreamingRequest;
  };

  export class StartContactStreamingError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartContactStreamingError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type StartEmailContactRequest = {
    body?: ContactEmailRequest;
  };

  export class StartEmailContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartEmailContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "idempotencyException", decode: { kind: "json", schema: idempotencyExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StartOutboundChatContactRequest = {
    body?: ContactOutboundChatRequest;
  };

  export class StartOutboundChatContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartOutboundChatContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type StartOutboundEmailContactRequest = {
    body?: ContactOutboundEmailRequest;
  };

  export class StartOutboundEmailContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartOutboundEmailContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "idempotencyException", decode: { kind: "json", schema: idempotencyExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StartOutboundVoiceContactRequest = {
    body?: ContactOutboundVoiceRequest;
  };

  export class StartOutboundVoiceContactError extends ApiError {
    declare readonly payload:
      | Declared<"destinationNotAllowedException", DestinationNotAllowedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartOutboundVoiceContactError> = [
      {
        on: 403,
        kind: "destinationNotAllowedException",
        decode: { kind: "json", schema: destinationNotAllowedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type StartScreenSharingRequest = {
    body?: ContactScreenSharingRequest;
  };

  export class StartScreenSharingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartScreenSharingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StartTaskContactRequest = {
    body?: ContactTaskRequest;
  };

  export class StartTaskContactError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartTaskContactError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StartWebRtcContactRequest = {
    body?: ContactWebrtcRequest;
  };

  export class StartWebRtcContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartWebRtcContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type StopContactRequest = {
    body?: ContactStopRequest;
  };

  export class StopContactError extends ApiError {
    declare readonly payload:
      | Declared<"contactNotFoundException", ContactNotFoundException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidActiveRegionException", InvalidActiveRegionException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopContactError> = [
      {
        on: 410,
        kind: "contactNotFoundException",
        decode: { kind: "json", schema: contactNotFoundExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidActiveRegionException",
        decode: { kind: "json", schema: invalidActiveRegionExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type StopContactMediaProcessingRequest = {
    body?: ContactStopContactMediaProcessingRequest;
  };

  export class StopContactMediaProcessingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopContactMediaProcessingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type StopContactRecordingRequest = {
    body?: ContactStopRecordingRequest;
  };

  export class StopContactRecordingError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidActiveRegionException", InvalidActiveRegionException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopContactRecordingError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidActiveRegionException",
        decode: { kind: "json", schema: invalidActiveRegionExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type StopContactStreamingRequest = {
    body?: ContactStopStreamingRequest;
  };

  export class StopContactStreamingError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopContactStreamingError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type SuspendContactRecordingRequest = {
    body?: ContactSuspendRecordingRequest;
  };

  export class SuspendContactRecordingError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidActiveRegionException", InvalidActiveRegionException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SuspendContactRecordingError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidActiveRegionException",
        decode: { kind: "json", schema: invalidActiveRegionExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type TagContactRequest = {
    body?: ContactTagsRequest;
  };

  export class TagContactError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidActiveRegionException", InvalidActiveRegionException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagContactError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidActiveRegionException",
        decode: { kind: "json", schema: invalidActiveRegionExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type TransferContactRequest = {
    body?: ContactTransferRequest;
  };

  export class TransferContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TransferContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "idempotencyException", decode: { kind: "json", schema: idempotencyExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UntagContactRequest = {
    /** The identifier of the contact in this instance of Connect Customer. */
    contactId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * A list of tag keys. Existing tags on the contact whose keys are members of this list will be
     * removed.
     */
    tagKeys: string[];
  };

  export class UntagContactError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidActiveRegionException", InvalidActiveRegionException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagContactError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidActiveRegionException",
        decode: { kind: "json", schema: invalidActiveRegionExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateContactRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The identifier of the contact. This is the identifier of the contact associated with the
     * first interaction with your contact center.
     */
    contactId: string;
    body?: ContactsRequest;
  };

  export class UpdateContactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidActiveRegionException", InvalidActiveRegionException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidActiveRegionException",
        decode: { kind: "json", schema: invalidActiveRegionExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateContactAttributesRequest = {
    body?: ContactAttributesRequest;
  };

  export class UpdateContactAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidActiveRegionException", InvalidActiveRegionException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactAttributesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidActiveRegionException",
        decode: { kind: "json", schema: invalidActiveRegionExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type UpdateContactScheduleRequest = {
    body?: ContactScheduleRequest;
  };

  export class UpdateContactScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactScheduleError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type UpdateContactTaskTemplateRequest = {
    body?: ContactTaskTemplateRequest;
  };

  export class UpdateContactTaskTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactTaskTemplateError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type UpdateParticipantAuthenticationRequest = {
    body?: ContactUpdateParticipantAuthenticationRequest;
  };

  export class UpdateParticipantAuthenticationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateParticipantAuthenticationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateParticipantRoleConfigRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the contact in this instance of Connect Customer. */
    contactId: string;
    body?: ContactParticipantRoleConfigRequest;
  };

  export class UpdateParticipantRoleConfigError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateParticipantRoleConfigError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
