import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createParticipantConnectionResponseSchema,
  type CreateParticipantConnectionResponse,
} from "../models/create-participant-connection-response.js";
import { describeViewResponseSchema, type DescribeViewResponse } from "../models/describe-view-response.js";
import {
  getAttachmentResponseSchema,
  type GetAttachmentResponse,
} from "../models/get-attachment-response.js";
import {
  getAuthenticationUrlResponseSchema,
  type GetAuthenticationUrlResponse,
} from "../models/get-authentication-url-response.js";
import {
  getTranscriptResponseSchema,
  type GetTranscriptResponse,
} from "../models/get-transcript-response.js";
import {
  participantAttachmentRequestSchema,
  type ParticipantAttachmentRequest,
} from "../models/participant-attachment-request.js";
import {
  participantAuthenticationUrlRequestSchema,
  type ParticipantAuthenticationUrlRequest,
} from "../models/participant-authentication-url-request.js";
import {
  participantCancelAuthenticationRequestSchema,
  type ParticipantCancelAuthenticationRequest,
} from "../models/participant-cancel-authentication-request.js";
import {
  participantCompleteAttachmentUploadRequestSchema,
  type ParticipantCompleteAttachmentUploadRequest,
} from "../models/participant-complete-attachment-upload-request.js";
import {
  participantConnectAccessDeniedExceptionSchema,
  type ParticipantConnectAccessDeniedException,
} from "../models/participant-connect-access-denied-exception.js";
import {
  participantConnectConflictExceptionSchema,
  type ParticipantConnectConflictException,
} from "../models/participant-connect-conflict-exception.js";
import {
  participantConnectInternalServerExceptionSchema,
  type ParticipantConnectInternalServerException,
} from "../models/participant-connect-internal-server-exception.js";
import {
  participantConnectResourceNotFoundExceptionSchema,
  type ParticipantConnectResourceNotFoundException,
} from "../models/participant-connect-resource-not-found-exception.js";
import {
  participantConnectServiceQuotaExceededExceptionSchema,
  type ParticipantConnectServiceQuotaExceededException,
} from "../models/participant-connect-service-quota-exceeded-exception.js";
import {
  participantConnectThrottlingExceptionSchema,
  type ParticipantConnectThrottlingException,
} from "../models/participant-connect-throttling-exception.js";
import {
  participantConnectValidationExceptionSchema,
  type ParticipantConnectValidationException,
} from "../models/participant-connect-validation-exception.js";
import {
  participantConnectionRequestSchema,
  type ParticipantConnectionRequest,
} from "../models/participant-connection-request.js";
import {
  participantDisconnectRequestSchema,
  type ParticipantDisconnectRequest,
} from "../models/participant-disconnect-request.js";
import {
  participantEventRequestSchema,
  type ParticipantEventRequest,
} from "../models/participant-event-request.js";
import {
  participantMessageRequestSchema,
  type ParticipantMessageRequest,
} from "../models/participant-message-request.js";
import {
  participantStartAttachmentUploadRequestSchema,
  type ParticipantStartAttachmentUploadRequest,
} from "../models/participant-start-attachment-upload-request.js";
import {
  participantTranscriptRequestSchema,
  type ParticipantTranscriptRequest,
} from "../models/participant-transcript-request.js";
import { sendEventResponseSchema, type SendEventResponse } from "../models/send-event-response.js";
import { sendMessageResponseSchema, type SendMessageResponse } from "../models/send-message-response.js";
import {
  startAttachmentUploadResponseSchema,
  type StartAttachmentUploadResponse,
} from "../models/start-attachment-upload-response.js";
import type { Servers } from "../servers.js";

export class Participant {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Participant Authentication
   *
   * @remarks
   * Cancels the authentication session. The opted out branch of the Authenticate Customer flow
   * block will be taken. The current supported channel is chat. This API is not supported for Apple
   * Messages for Business, WhatsApp, or SMS chats. ConnectionToken is used for invoking this API
   * instead of ParticipantToken. The Amazon Connect Participant Service APIs do not use Signature
   * Version 4 authentication.
   *
   * @returns Success
   *
   * @throws {@link Participant.CancelParticipantAuthenticationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelParticipantAuthentication(
    request: Participant.CancelParticipantAuthenticationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Participant.CancelParticipantAuthenticationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceParticipantApi(
          "/participant/cancel-authentication",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Bearer", value: request.xAmzBearer, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => participantCancelAuthenticationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Participant.CancelParticipantAuthenticationError,
      },
      options,
    );
  }

  /**
   * Complete Attachment Upload
   *
   * @remarks
   * Allows you to confirm that the attachment has been uploaded using the pre-signed URL provided
   * in StartAttachmentUpload API. A conflict exception is thrown when an attachment with that
   * identifier is already being uploaded. For security recommendations, see Connect Customer Chat
   * security best practices. ConnectionToken is used for invoking this API instead of
   * ParticipantToken. The Amazon Connect Participant Service APIs do not use Signature Version 4
   * authentication.
   *
   * @returns Success
   *
   * @throws {@link Participant.CompleteAttachmentUploadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  completeAttachmentUpload(
    request: Participant.CompleteAttachmentUploadRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Participant.CompleteAttachmentUploadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceParticipantApi(
          "/participant/complete-attachment-upload",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Bearer", value: request.xAmzBearer, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => participantCompleteAttachmentUploadRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Participant.CompleteAttachmentUploadError,
      },
      options,
    );
  }

  /**
   * Create Participant Connection
   *
   * @remarks
   * Creates the participant's connection. For security recommendations, see Connect Customer Chat
   * security best practices. For WebRTC security recommendations, see Connect Customer WebRTC
   * security best practices. ParticipantToken is used for invoking this API instead of
   * ConnectionToken. The participant token is valid for the lifetime of the participant – until
   * they are part of a contact. For WebRTC participants, if they leave or are disconnected for 60
   * seconds, a new participant needs to be created using the CreateParticipant API. For WEBSOCKET
   * Type: The response URL for has a connect expiry timeout of 100s. Clients must manually connect
   * to the returned websocket URL and subscribe to the desired topic. For chat, you need to publish
   * the following on the established websocket connection:
   * {"topic":"aws/subscribe","content":{"topics":["aws/chat"]}} Upon websocket URL expiry, as
   * specified in the response ConnectionExpiry parameter, clients need to call this API again to
   * obtain a new websocket URL and perform the same steps as before. The expiry time for the
   * connection token is different than the ChatDurationInMinutes. Expiry time for the connection
   * token is 1 day. For WEBRTC_CONNECTION Type
   *
   * @returns Success
   *
   * @throws {@link Participant.CreateParticipantConnectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createParticipantConnection(
    request: Participant.CreateParticipantConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateParticipantConnectionResponse, Participant.CreateParticipantConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceParticipantApi("/participant/connection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Bearer", value: request.xAmzBearer, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => participantConnectionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createParticipantConnectionResponseSchema },
        errorFactory: Participant.CreateParticipantConnectionError,
      },
      options,
    );
  }

  /**
   * Describe View
   *
   * @remarks
   * Retrieves the view for the specified view token. For security recommendations, see Connect
   * Customer Chat security best practices.
   *
   * @returns Success
   *
   * @throws {@link Participant.DescribeViewError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeView(
    request: Participant.DescribeViewRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeViewResponse, Participant.DescribeViewError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceParticipantApi(
          "/participant/views/{ViewToken}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ViewToken", value: request.viewToken, schema: s.string() }],
        query: [],
        headers: [{ name: "X-Amz-Bearer", value: request.xAmzBearer, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeViewResponseSchema },
        errorFactory: Participant.DescribeViewError,
      },
      options,
    );
  }

  /**
   * Disconnect Participant
   *
   * @remarks
   * Disconnects a participant. For security recommendations, see Connect Customer Chat security
   * best practices. ConnectionToken is used for invoking this API instead of ParticipantToken. The
   * Amazon Connect Participant Service APIs do not use Signature Version 4 authentication.
   *
   * @returns Success
   *
   * @throws {@link Participant.DisconnectParticipantError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disconnectParticipant(
    request: Participant.DisconnectParticipantRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Participant.DisconnectParticipantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceParticipantApi("/participant/disconnect"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Bearer", value: request.xAmzBearer, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => participantDisconnectRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Participant.DisconnectParticipantError,
      },
      options,
    );
  }

  /**
   * Get Attachment
   *
   * @remarks
   * Provides a pre-signed URL for download of a completed attachment. This is an asynchronous API
   * for use with active contacts. For security recommendations, see Connect Customer Chat security
   * best practices. The participant role CUSTOM_BOT is not permitted to access attachments
   * customers may upload. An AccessDeniedException can indicate that the participant may be a
   * CUSTOM_BOT, and it doesn't have access to attachments. ConnectionToken is used for invoking
   * this API instead of ParticipantToken. The Amazon Connect Participant Service APIs do not use
   * Signature Version 4 authentication.
   *
   * @returns Success
   *
   * @throws {@link Participant.GetAttachmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAttachment(
    request: Participant.GetAttachmentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAttachmentResponse, Participant.GetAttachmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceParticipantApi("/participant/attachment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Bearer", value: request.xAmzBearer, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => participantAttachmentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getAttachmentResponseSchema },
        errorFactory: Participant.GetAttachmentError,
      },
      options,
    );
  }

  /**
   * Get Authentication Url
   *
   * @remarks
   * Retrieves the AuthenticationUrl for the current authentication session for the
   * AuthenticateCustomer flow block. For security recommendations, see Connect Customer Chat
   * security best practices. This API can only be called within one minute of receiving the
   * authenticationInitiated event. The current supported channel is chat. This API is not supported
   * for Apple Messages for Business, WhatsApp, or SMS chats. ConnectionToken is used for invoking
   * this API instead of ParticipantToken. The Amazon Connect Participant Service APIs do not use
   * Signature Version 4 authentication.
   *
   * @returns Success
   *
   * @throws {@link Participant.GetAuthenticationUrlError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAuthenticationUrl(
    request: Participant.GetAuthenticationUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAuthenticationUrlResponse, Participant.GetAuthenticationUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceParticipantApi(
          "/participant/authentication-url",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Bearer", value: request.xAmzBearer, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => participantAuthenticationUrlRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getAuthenticationUrlResponseSchema },
        errorFactory: Participant.GetAuthenticationUrlError,
      },
      options,
    );
  }

  /**
   * Get Transcript
   *
   * @remarks
   * Retrieves a transcript of the session, including details about any attachments. For information
   * about accessing past chat contact transcripts for a persistent chat, see Enable persistent
   * chat. For security recommendations, see Connect Customer Chat security best practices. If you
   * have a process that consumes events in the transcript of an chat that has ended, note that chat
   * transcripts contain the following event content types if the event has occurred during the chat
   * session: application/vnd.amazonaws.connect.event.participant.invited
   * application/vnd.amazonaws.connect.event.participant.joined
   * application/vnd.amazonaws.connect.event.participant.left
   * application/vnd.amazonaws.connect.event.chat.ended
   * application/vnd.amazonaws.connect.event.transfer.succeeded
   * application/vnd.amazonaws.connect.event.transfer.failed ConnectionToken is used for invoking
   * this API instead of ParticipantToken. The Amazon Connect Participant Service APIs do not use
   * Signature Version 4 authentication.
   *
   * @returns Success
   *
   * @throws {@link Participant.GetTranscriptError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTranscript(
    request: Participant.GetTranscriptRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTranscriptResponse, Participant.GetTranscriptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceParticipantApi("/participant/transcript"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Bearer", value: request.xAmzBearer, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => participantTranscriptRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getTranscriptResponseSchema },
        errorFactory: Participant.GetTranscriptError,
      },
      options,
    );
  }

  /**
   * Send Event
   *
   * @remarks
   * The application/vnd.amazonaws.connect.event.connection.acknowledged ContentType is no longer
   * maintained since December 31, 2024. This event has been migrated to the
   * CreateParticipantConnection API using the ConnectParticipant field. Sends an event. Message
   * receipts are not supported when there are more than two active participants in the chat. Using
   * the SendEvent API for message receipts when a supervisor is barged-in will result in a conflict
   * exception. For security recommendations, see Connect Customer Chat security best practices.
   * ConnectionToken is used for invoking this API instead of ParticipantToken. The Amazon Connect
   * Participant Service APIs do not use Signature Version 4 authentication.
   *
   * @returns Success
   *
   * @throws {@link Participant.SendEventError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendEvent(
    request: Participant.SendEventRequest,
    options?: RequestOptions,
  ): ApiPromise<SendEventResponse, Participant.SendEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceParticipantApi("/participant/event"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Bearer", value: request.xAmzBearer, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => participantEventRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sendEventResponseSchema },
        errorFactory: Participant.SendEventError,
      },
      options,
    );
  }

  /**
   * Send Message
   *
   * @remarks
   * Sends a message. For security recommendations, see Connect Customer Chat security best
   * practices. ConnectionToken is used for invoking this API instead of ParticipantToken. The
   * Amazon Connect Participant Service APIs do not use Signature Version 4 authentication.
   *
   * @returns Success
   *
   * @throws {@link Participant.SendMessageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendMessage(
    request: Participant.SendMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<SendMessageResponse, Participant.SendMessageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceParticipantApi("/participant/message"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Bearer", value: request.xAmzBearer, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => participantMessageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sendMessageResponseSchema },
        errorFactory: Participant.SendMessageError,
      },
      options,
    );
  }

  /**
   * Start Attachment Upload
   *
   * @remarks
   * Provides a pre-signed Amazon S3 URL in response for uploading the file directly to S3. For
   * security recommendations, see Connect Customer Chat security best practices. ConnectionToken is
   * used for invoking this API instead of ParticipantToken. The Amazon Connect Participant Service
   * APIs do not use Signature Version 4 authentication.
   *
   * @returns Success
   *
   * @throws {@link Participant.StartAttachmentUploadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startAttachmentUpload(
    request: Participant.StartAttachmentUploadRequest,
    options?: RequestOptions,
  ): ApiPromise<StartAttachmentUploadResponse, Participant.StartAttachmentUploadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceParticipantApi(
          "/participant/start-attachment-upload",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Bearer", value: request.xAmzBearer, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => participantStartAttachmentUploadRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startAttachmentUploadResponseSchema },
        errorFactory: Participant.StartAttachmentUploadError,
      },
      options,
    );
  }
}

export namespace Participant {
  export type CancelParticipantAuthenticationRequest = {
    /** The authentication token associated with the participant's connection. */
    xAmzBearer: string;
    body?: ParticipantCancelAuthenticationRequest;
  };

  export class CancelParticipantAuthenticationError extends ApiError {
    declare readonly payload:
      | Declared<"participantConnectAccessDeniedException", ParticipantConnectAccessDeniedException>
      | Declared<"participantConnectInternalServerException", ParticipantConnectInternalServerException>
      | Declared<"participantConnectThrottlingException", ParticipantConnectThrottlingException>
      | Declared<"participantConnectValidationException", ParticipantConnectValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelParticipantAuthenticationError> = [
      {
        on: 403,
        kind: "participantConnectAccessDeniedException",
        decode: { kind: "json", schema: participantConnectAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "participantConnectInternalServerException",
        decode: { kind: "json", schema: participantConnectInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "participantConnectThrottlingException",
        decode: { kind: "json", schema: participantConnectThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "participantConnectValidationException",
        decode: { kind: "json", schema: participantConnectValidationExceptionSchema },
      },
    ];
  }

  export type CompleteAttachmentUploadRequest = {
    /** The authentication token associated with the participant's connection. */
    xAmzBearer: string;
    body?: ParticipantCompleteAttachmentUploadRequest;
  };

  export class CompleteAttachmentUploadError extends ApiError {
    declare readonly payload:
      | Declared<"participantConnectAccessDeniedException", ParticipantConnectAccessDeniedException>
      | Declared<"participantConnectConflictException", ParticipantConnectConflictException>
      | Declared<"participantConnectInternalServerException", ParticipantConnectInternalServerException>
      | Declared<
          "participantConnectServiceQuotaExceededException",
          ParticipantConnectServiceQuotaExceededException
        >
      | Declared<"participantConnectThrottlingException", ParticipantConnectThrottlingException>
      | Declared<"participantConnectValidationException", ParticipantConnectValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompleteAttachmentUploadError> = [
      {
        on: 403,
        kind: "participantConnectAccessDeniedException",
        decode: { kind: "json", schema: participantConnectAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "participantConnectConflictException",
        decode: { kind: "json", schema: participantConnectConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "participantConnectInternalServerException",
        decode: { kind: "json", schema: participantConnectInternalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "participantConnectServiceQuotaExceededException",
        decode: { kind: "json", schema: participantConnectServiceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "participantConnectThrottlingException",
        decode: { kind: "json", schema: participantConnectThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "participantConnectValidationException",
        decode: { kind: "json", schema: participantConnectValidationExceptionSchema },
      },
    ];
  }

  export type CreateParticipantConnectionRequest = {
    /**
     * This is a header parameter. The ParticipantToken as obtained from StartChatContact API
     * response.
     */
    xAmzBearer: string;
    body?: ParticipantConnectionRequest;
  };

  export class CreateParticipantConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"participantConnectAccessDeniedException", ParticipantConnectAccessDeniedException>
      | Declared<"participantConnectInternalServerException", ParticipantConnectInternalServerException>
      | Declared<"participantConnectThrottlingException", ParticipantConnectThrottlingException>
      | Declared<"participantConnectValidationException", ParticipantConnectValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateParticipantConnectionError> = [
      {
        on: 403,
        kind: "participantConnectAccessDeniedException",
        decode: { kind: "json", schema: participantConnectAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "participantConnectInternalServerException",
        decode: { kind: "json", schema: participantConnectInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "participantConnectThrottlingException",
        decode: { kind: "json", schema: participantConnectThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "participantConnectValidationException",
        decode: { kind: "json", schema: participantConnectValidationExceptionSchema },
      },
    ];
  }

  export type DescribeViewRequest = {
    /**
     * An encrypted token originating from the interactive message of a ShowView block operation.
     * Represents the desired view.
     */
    viewToken: string;
    /** The connection token. */
    xAmzBearer: string;
  };

  export class DescribeViewError extends ApiError {
    declare readonly payload:
      | Declared<"participantConnectAccessDeniedException", ParticipantConnectAccessDeniedException>
      | Declared<"participantConnectInternalServerException", ParticipantConnectInternalServerException>
      | Declared<"participantConnectResourceNotFoundException", ParticipantConnectResourceNotFoundException>
      | Declared<"participantConnectThrottlingException", ParticipantConnectThrottlingException>
      | Declared<"participantConnectValidationException", ParticipantConnectValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeViewError> = [
      {
        on: 403,
        kind: "participantConnectAccessDeniedException",
        decode: { kind: "json", schema: participantConnectAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "participantConnectInternalServerException",
        decode: { kind: "json", schema: participantConnectInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "participantConnectResourceNotFoundException",
        decode: { kind: "json", schema: participantConnectResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "participantConnectThrottlingException",
        decode: { kind: "json", schema: participantConnectThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "participantConnectValidationException",
        decode: { kind: "json", schema: participantConnectValidationExceptionSchema },
      },
    ];
  }

  export type DisconnectParticipantRequest = {
    /** The authentication token associated with the participant's connection. */
    xAmzBearer: string;
    body?: ParticipantDisconnectRequest;
  };

  export class DisconnectParticipantError extends ApiError {
    declare readonly payload:
      | Declared<"participantConnectAccessDeniedException", ParticipantConnectAccessDeniedException>
      | Declared<"participantConnectInternalServerException", ParticipantConnectInternalServerException>
      | Declared<"participantConnectThrottlingException", ParticipantConnectThrottlingException>
      | Declared<"participantConnectValidationException", ParticipantConnectValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisconnectParticipantError> = [
      {
        on: 403,
        kind: "participantConnectAccessDeniedException",
        decode: { kind: "json", schema: participantConnectAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "participantConnectInternalServerException",
        decode: { kind: "json", schema: participantConnectInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "participantConnectThrottlingException",
        decode: { kind: "json", schema: participantConnectThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "participantConnectValidationException",
        decode: { kind: "json", schema: participantConnectValidationExceptionSchema },
      },
    ];
  }

  export type GetAttachmentRequest = {
    /** The authentication token associated with the participant's connection. */
    xAmzBearer: string;
    body?: ParticipantAttachmentRequest;
  };

  export class GetAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"participantConnectAccessDeniedException", ParticipantConnectAccessDeniedException>
      | Declared<"participantConnectInternalServerException", ParticipantConnectInternalServerException>
      | Declared<"participantConnectThrottlingException", ParticipantConnectThrottlingException>
      | Declared<"participantConnectValidationException", ParticipantConnectValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAttachmentError> = [
      {
        on: 403,
        kind: "participantConnectAccessDeniedException",
        decode: { kind: "json", schema: participantConnectAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "participantConnectInternalServerException",
        decode: { kind: "json", schema: participantConnectInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "participantConnectThrottlingException",
        decode: { kind: "json", schema: participantConnectThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "participantConnectValidationException",
        decode: { kind: "json", schema: participantConnectValidationExceptionSchema },
      },
    ];
  }

  export type GetAuthenticationUrlRequest = {
    /** The authentication token associated with the participant's connection. */
    xAmzBearer: string;
    body?: ParticipantAuthenticationUrlRequest;
  };

  export class GetAuthenticationUrlError extends ApiError {
    declare readonly payload:
      | Declared<"participantConnectAccessDeniedException", ParticipantConnectAccessDeniedException>
      | Declared<"participantConnectInternalServerException", ParticipantConnectInternalServerException>
      | Declared<"participantConnectThrottlingException", ParticipantConnectThrottlingException>
      | Declared<"participantConnectValidationException", ParticipantConnectValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAuthenticationUrlError> = [
      {
        on: 403,
        kind: "participantConnectAccessDeniedException",
        decode: { kind: "json", schema: participantConnectAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "participantConnectInternalServerException",
        decode: { kind: "json", schema: participantConnectInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "participantConnectThrottlingException",
        decode: { kind: "json", schema: participantConnectThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "participantConnectValidationException",
        decode: { kind: "json", schema: participantConnectValidationExceptionSchema },
      },
    ];
  }

  export type GetTranscriptRequest = {
    /** The authentication token associated with the participant's connection. */
    xAmzBearer: string;
    body?: ParticipantTranscriptRequest;
  };

  export class GetTranscriptError extends ApiError {
    declare readonly payload:
      | Declared<"participantConnectAccessDeniedException", ParticipantConnectAccessDeniedException>
      | Declared<"participantConnectInternalServerException", ParticipantConnectInternalServerException>
      | Declared<"participantConnectThrottlingException", ParticipantConnectThrottlingException>
      | Declared<"participantConnectValidationException", ParticipantConnectValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTranscriptError> = [
      {
        on: 403,
        kind: "participantConnectAccessDeniedException",
        decode: { kind: "json", schema: participantConnectAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "participantConnectInternalServerException",
        decode: { kind: "json", schema: participantConnectInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "participantConnectThrottlingException",
        decode: { kind: "json", schema: participantConnectThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "participantConnectValidationException",
        decode: { kind: "json", schema: participantConnectValidationExceptionSchema },
      },
    ];
  }

  export type SendEventRequest = {
    /** The authentication token associated with the participant's connection. */
    xAmzBearer: string;
    body?: ParticipantEventRequest;
  };

  export class SendEventError extends ApiError {
    declare readonly payload:
      | Declared<"participantConnectAccessDeniedException", ParticipantConnectAccessDeniedException>
      | Declared<"participantConnectConflictException", ParticipantConnectConflictException>
      | Declared<"participantConnectInternalServerException", ParticipantConnectInternalServerException>
      | Declared<"participantConnectThrottlingException", ParticipantConnectThrottlingException>
      | Declared<"participantConnectValidationException", ParticipantConnectValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendEventError> = [
      {
        on: 403,
        kind: "participantConnectAccessDeniedException",
        decode: { kind: "json", schema: participantConnectAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "participantConnectConflictException",
        decode: { kind: "json", schema: participantConnectConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "participantConnectInternalServerException",
        decode: { kind: "json", schema: participantConnectInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "participantConnectThrottlingException",
        decode: { kind: "json", schema: participantConnectThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "participantConnectValidationException",
        decode: { kind: "json", schema: participantConnectValidationExceptionSchema },
      },
    ];
  }

  export type SendMessageRequest = {
    /** The authentication token associated with the connection. */
    xAmzBearer: string;
    body?: ParticipantMessageRequest;
  };

  export class SendMessageError extends ApiError {
    declare readonly payload:
      | Declared<"participantConnectAccessDeniedException", ParticipantConnectAccessDeniedException>
      | Declared<"participantConnectInternalServerException", ParticipantConnectInternalServerException>
      | Declared<"participantConnectThrottlingException", ParticipantConnectThrottlingException>
      | Declared<"participantConnectValidationException", ParticipantConnectValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendMessageError> = [
      {
        on: 403,
        kind: "participantConnectAccessDeniedException",
        decode: { kind: "json", schema: participantConnectAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "participantConnectInternalServerException",
        decode: { kind: "json", schema: participantConnectInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "participantConnectThrottlingException",
        decode: { kind: "json", schema: participantConnectThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "participantConnectValidationException",
        decode: { kind: "json", schema: participantConnectValidationExceptionSchema },
      },
    ];
  }

  export type StartAttachmentUploadRequest = {
    /** The authentication token associated with the participant's connection. */
    xAmzBearer: string;
    body?: ParticipantStartAttachmentUploadRequest;
  };

  export class StartAttachmentUploadError extends ApiError {
    declare readonly payload:
      | Declared<"participantConnectAccessDeniedException", ParticipantConnectAccessDeniedException>
      | Declared<"participantConnectInternalServerException", ParticipantConnectInternalServerException>
      | Declared<
          "participantConnectServiceQuotaExceededException",
          ParticipantConnectServiceQuotaExceededException
        >
      | Declared<"participantConnectThrottlingException", ParticipantConnectThrottlingException>
      | Declared<"participantConnectValidationException", ParticipantConnectValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartAttachmentUploadError> = [
      {
        on: 403,
        kind: "participantConnectAccessDeniedException",
        decode: { kind: "json", schema: participantConnectAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "participantConnectInternalServerException",
        decode: { kind: "json", schema: participantConnectInternalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "participantConnectServiceQuotaExceededException",
        decode: { kind: "json", schema: participantConnectServiceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "participantConnectThrottlingException",
        decode: { kind: "json", schema: participantConnectThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "participantConnectValidationException",
        decode: { kind: "json", schema: participantConnectValidationExceptionSchema },
      },
    ];
  }
}
