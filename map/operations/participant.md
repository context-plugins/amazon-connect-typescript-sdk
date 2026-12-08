<!-- Generated file — do not edit; regenerated with the SDK. -->

# Participant — operations

Accessor: `client.participant` · Source: `src/resources/participant.ts` · 11 operations · Request and error types: namespace `Participant`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelParticipantAuthentication

- **Server**: `defaultAmazonConnectServiceParticipantApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelParticipantAuthentication(request: Participant.CancelParticipantAuthenticationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Participant.CancelParticipantAuthenticationError>`
- **Wire**: `POST /participant/cancel-authentication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Participant.CancelParticipantAuthenticationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"participantConnectAccessDeniedException"` [403] `ParticipantConnectAccessDeniedException` · `"participantConnectInternalServerException"` [500] `ParticipantConnectInternalServerException` · `"participantConnectThrottlingException"` [429] `ParticipantConnectThrottlingException` · `"participantConnectValidationException"` [400] `ParticipantConnectValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Participant.CancelParticipantAuthenticationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzBearer` | `header` | `X-Amz-Bearer` | `string` | yes |
| `body` | `body` | — | `ParticipantCancelAuthenticationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ParticipantCancelAuthenticationRequest` | `participantCancelAuthenticationRequestSchema` | `src/models/participant-cancel-authentication-request.ts` |
| `ParticipantConnectAccessDeniedException` | `participantConnectAccessDeniedExceptionSchema` | `src/models/participant-connect-access-denied-exception.ts` |
| `ParticipantConnectInternalServerException` | `participantConnectInternalServerExceptionSchema` | `src/models/participant-connect-internal-server-exception.ts` |
| `ParticipantConnectThrottlingException` | `participantConnectThrottlingExceptionSchema` | `src/models/participant-connect-throttling-exception.ts` |
| `ParticipantConnectValidationException` | `participantConnectValidationExceptionSchema` | `src/models/participant-connect-validation-exception.ts` |

### completeAttachmentUpload

- **Server**: `defaultAmazonConnectServiceParticipantApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `completeAttachmentUpload(request: Participant.CompleteAttachmentUploadRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Participant.CompleteAttachmentUploadError>`
- **Wire**: `POST /participant/complete-attachment-upload`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Participant.CompleteAttachmentUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"participantConnectAccessDeniedException"` [403] `ParticipantConnectAccessDeniedException` · `"participantConnectConflictException"` [409] `ParticipantConnectConflictException` · `"participantConnectInternalServerException"` [500] `ParticipantConnectInternalServerException` · `"participantConnectServiceQuotaExceededException"` [402] `ParticipantConnectServiceQuotaExceededException` · `"participantConnectThrottlingException"` [429] `ParticipantConnectThrottlingException` · `"participantConnectValidationException"` [400] `ParticipantConnectValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Participant.CompleteAttachmentUploadRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzBearer` | `header` | `X-Amz-Bearer` | `string` | yes |
| `body` | `body` | — | `ParticipantCompleteAttachmentUploadRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ParticipantCompleteAttachmentUploadRequest` | `participantCompleteAttachmentUploadRequestSchema` | `src/models/participant-complete-attachment-upload-request.ts` |
| `ParticipantConnectAccessDeniedException` | `participantConnectAccessDeniedExceptionSchema` | `src/models/participant-connect-access-denied-exception.ts` |
| `ParticipantConnectConflictException` | `participantConnectConflictExceptionSchema` | `src/models/participant-connect-conflict-exception.ts` |
| `ParticipantConnectInternalServerException` | `participantConnectInternalServerExceptionSchema` | `src/models/participant-connect-internal-server-exception.ts` |
| `ParticipantConnectServiceQuotaExceededException` | `participantConnectServiceQuotaExceededExceptionSchema` | `src/models/participant-connect-service-quota-exceeded-exception.ts` |
| `ParticipantConnectThrottlingException` | `participantConnectThrottlingExceptionSchema` | `src/models/participant-connect-throttling-exception.ts` |
| `ParticipantConnectValidationException` | `participantConnectValidationExceptionSchema` | `src/models/participant-connect-validation-exception.ts` |

### createParticipantConnection

- **Server**: `defaultAmazonConnectServiceParticipantApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createParticipantConnection(request: Participant.CreateParticipantConnectionRequest, options?: RequestOptions): ApiPromise<CreateParticipantConnectionResponse, Participant.CreateParticipantConnectionError>`
- **Wire**: `POST /participant/connection`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateParticipantConnectionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Participant.CreateParticipantConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"participantConnectAccessDeniedException"` [403] `ParticipantConnectAccessDeniedException` · `"participantConnectInternalServerException"` [500] `ParticipantConnectInternalServerException` · `"participantConnectThrottlingException"` [429] `ParticipantConnectThrottlingException` · `"participantConnectValidationException"` [400] `ParticipantConnectValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Participant.CreateParticipantConnectionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzBearer` | `header` | `X-Amz-Bearer` | `string` | yes |
| `body` | `body` | — | `ParticipantConnectionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ParticipantConnectionRequest` | `participantConnectionRequestSchema` | `src/models/participant-connection-request.ts` |
| `CreateParticipantConnectionResponse` | `createParticipantConnectionResponseSchema` | `src/models/create-participant-connection-response.ts` |
| `ParticipantConnectAccessDeniedException` | `participantConnectAccessDeniedExceptionSchema` | `src/models/participant-connect-access-denied-exception.ts` |
| `ParticipantConnectInternalServerException` | `participantConnectInternalServerExceptionSchema` | `src/models/participant-connect-internal-server-exception.ts` |
| `ParticipantConnectThrottlingException` | `participantConnectThrottlingExceptionSchema` | `src/models/participant-connect-throttling-exception.ts` |
| `ParticipantConnectValidationException` | `participantConnectValidationExceptionSchema` | `src/models/participant-connect-validation-exception.ts` |

### describeView

- **Server**: `defaultAmazonConnectServiceParticipantApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeView(request: Participant.DescribeViewRequest, options?: RequestOptions): ApiPromise<DescribeViewResponse, Participant.DescribeViewError>`
- **Wire**: `GET /participant/views/{ViewToken}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeViewResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Participant.DescribeViewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"participantConnectAccessDeniedException"` [403] `ParticipantConnectAccessDeniedException` · `"participantConnectInternalServerException"` [500] `ParticipantConnectInternalServerException` · `"participantConnectResourceNotFoundException"` [404] `ParticipantConnectResourceNotFoundException` · `"participantConnectThrottlingException"` [429] `ParticipantConnectThrottlingException` · `"participantConnectValidationException"` [400] `ParticipantConnectValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Participant.DescribeViewRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `viewToken` | `path` | `ViewToken` | `string` | yes |
| `xAmzBearer` | `header` | `X-Amz-Bearer` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeViewResponse` | `describeViewResponseSchema` | `src/models/describe-view-response.ts` |
| `ParticipantConnectAccessDeniedException` | `participantConnectAccessDeniedExceptionSchema` | `src/models/participant-connect-access-denied-exception.ts` |
| `ParticipantConnectInternalServerException` | `participantConnectInternalServerExceptionSchema` | `src/models/participant-connect-internal-server-exception.ts` |
| `ParticipantConnectResourceNotFoundException` | `participantConnectResourceNotFoundExceptionSchema` | `src/models/participant-connect-resource-not-found-exception.ts` |
| `ParticipantConnectThrottlingException` | `participantConnectThrottlingExceptionSchema` | `src/models/participant-connect-throttling-exception.ts` |
| `ParticipantConnectValidationException` | `participantConnectValidationExceptionSchema` | `src/models/participant-connect-validation-exception.ts` |

### disconnectParticipant

- **Server**: `defaultAmazonConnectServiceParticipantApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disconnectParticipant(request: Participant.DisconnectParticipantRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Participant.DisconnectParticipantError>`
- **Wire**: `POST /participant/disconnect`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Participant.DisconnectParticipantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"participantConnectAccessDeniedException"` [403] `ParticipantConnectAccessDeniedException` · `"participantConnectInternalServerException"` [500] `ParticipantConnectInternalServerException` · `"participantConnectThrottlingException"` [429] `ParticipantConnectThrottlingException` · `"participantConnectValidationException"` [400] `ParticipantConnectValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Participant.DisconnectParticipantRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzBearer` | `header` | `X-Amz-Bearer` | `string` | yes |
| `body` | `body` | — | `ParticipantDisconnectRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ParticipantDisconnectRequest` | `participantDisconnectRequestSchema` | `src/models/participant-disconnect-request.ts` |
| `ParticipantConnectAccessDeniedException` | `participantConnectAccessDeniedExceptionSchema` | `src/models/participant-connect-access-denied-exception.ts` |
| `ParticipantConnectInternalServerException` | `participantConnectInternalServerExceptionSchema` | `src/models/participant-connect-internal-server-exception.ts` |
| `ParticipantConnectThrottlingException` | `participantConnectThrottlingExceptionSchema` | `src/models/participant-connect-throttling-exception.ts` |
| `ParticipantConnectValidationException` | `participantConnectValidationExceptionSchema` | `src/models/participant-connect-validation-exception.ts` |

### getAttachment

- **Server**: `defaultAmazonConnectServiceParticipantApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAttachment(request: Participant.GetAttachmentRequest, options?: RequestOptions): ApiPromise<GetAttachmentResponse, Participant.GetAttachmentError>`
- **Wire**: `POST /participant/attachment`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetAttachmentResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Participant.GetAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"participantConnectAccessDeniedException"` [403] `ParticipantConnectAccessDeniedException` · `"participantConnectInternalServerException"` [500] `ParticipantConnectInternalServerException` · `"participantConnectThrottlingException"` [429] `ParticipantConnectThrottlingException` · `"participantConnectValidationException"` [400] `ParticipantConnectValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Participant.GetAttachmentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzBearer` | `header` | `X-Amz-Bearer` | `string` | yes |
| `body` | `body` | — | `ParticipantAttachmentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ParticipantAttachmentRequest` | `participantAttachmentRequestSchema` | `src/models/participant-attachment-request.ts` |
| `GetAttachmentResponse` | `getAttachmentResponseSchema` | `src/models/get-attachment-response.ts` |
| `ParticipantConnectAccessDeniedException` | `participantConnectAccessDeniedExceptionSchema` | `src/models/participant-connect-access-denied-exception.ts` |
| `ParticipantConnectInternalServerException` | `participantConnectInternalServerExceptionSchema` | `src/models/participant-connect-internal-server-exception.ts` |
| `ParticipantConnectThrottlingException` | `participantConnectThrottlingExceptionSchema` | `src/models/participant-connect-throttling-exception.ts` |
| `ParticipantConnectValidationException` | `participantConnectValidationExceptionSchema` | `src/models/participant-connect-validation-exception.ts` |

### getAuthenticationUrl

- **Server**: `defaultAmazonConnectServiceParticipantApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAuthenticationUrl(request: Participant.GetAuthenticationUrlRequest, options?: RequestOptions): ApiPromise<GetAuthenticationUrlResponse, Participant.GetAuthenticationUrlError>`
- **Wire**: `POST /participant/authentication-url`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetAuthenticationUrlResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Participant.GetAuthenticationUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"participantConnectAccessDeniedException"` [403] `ParticipantConnectAccessDeniedException` · `"participantConnectInternalServerException"` [500] `ParticipantConnectInternalServerException` · `"participantConnectThrottlingException"` [429] `ParticipantConnectThrottlingException` · `"participantConnectValidationException"` [400] `ParticipantConnectValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Participant.GetAuthenticationUrlRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzBearer` | `header` | `X-Amz-Bearer` | `string` | yes |
| `body` | `body` | — | `ParticipantAuthenticationUrlRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ParticipantAuthenticationUrlRequest` | `participantAuthenticationUrlRequestSchema` | `src/models/participant-authentication-url-request.ts` |
| `GetAuthenticationUrlResponse` | `getAuthenticationUrlResponseSchema` | `src/models/get-authentication-url-response.ts` |
| `ParticipantConnectAccessDeniedException` | `participantConnectAccessDeniedExceptionSchema` | `src/models/participant-connect-access-denied-exception.ts` |
| `ParticipantConnectInternalServerException` | `participantConnectInternalServerExceptionSchema` | `src/models/participant-connect-internal-server-exception.ts` |
| `ParticipantConnectThrottlingException` | `participantConnectThrottlingExceptionSchema` | `src/models/participant-connect-throttling-exception.ts` |
| `ParticipantConnectValidationException` | `participantConnectValidationExceptionSchema` | `src/models/participant-connect-validation-exception.ts` |

### getTranscript

- **Server**: `defaultAmazonConnectServiceParticipantApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTranscript(request: Participant.GetTranscriptRequest, options?: RequestOptions): ApiPromise<GetTranscriptResponse, Participant.GetTranscriptError>`
- **Wire**: `POST /participant/transcript`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetTranscriptResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Participant.GetTranscriptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"participantConnectAccessDeniedException"` [403] `ParticipantConnectAccessDeniedException` · `"participantConnectInternalServerException"` [500] `ParticipantConnectInternalServerException` · `"participantConnectThrottlingException"` [429] `ParticipantConnectThrottlingException` · `"participantConnectValidationException"` [400] `ParticipantConnectValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Participant.GetTranscriptRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzBearer` | `header` | `X-Amz-Bearer` | `string` | yes |
| `body` | `body` | — | `ParticipantTranscriptRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ParticipantTranscriptRequest` | `participantTranscriptRequestSchema` | `src/models/participant-transcript-request.ts` |
| `GetTranscriptResponse` | `getTranscriptResponseSchema` | `src/models/get-transcript-response.ts` |
| `ParticipantConnectAccessDeniedException` | `participantConnectAccessDeniedExceptionSchema` | `src/models/participant-connect-access-denied-exception.ts` |
| `ParticipantConnectInternalServerException` | `participantConnectInternalServerExceptionSchema` | `src/models/participant-connect-internal-server-exception.ts` |
| `ParticipantConnectThrottlingException` | `participantConnectThrottlingExceptionSchema` | `src/models/participant-connect-throttling-exception.ts` |
| `ParticipantConnectValidationException` | `participantConnectValidationExceptionSchema` | `src/models/participant-connect-validation-exception.ts` |

### sendEvent

- **Server**: `defaultAmazonConnectServiceParticipantApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sendEvent(request: Participant.SendEventRequest, options?: RequestOptions): ApiPromise<SendEventResponse, Participant.SendEventError>`
- **Wire**: `POST /participant/event`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SendEventResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Participant.SendEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"participantConnectAccessDeniedException"` [403] `ParticipantConnectAccessDeniedException` · `"participantConnectConflictException"` [409] `ParticipantConnectConflictException` · `"participantConnectInternalServerException"` [500] `ParticipantConnectInternalServerException` · `"participantConnectThrottlingException"` [429] `ParticipantConnectThrottlingException` · `"participantConnectValidationException"` [400] `ParticipantConnectValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Participant.SendEventRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzBearer` | `header` | `X-Amz-Bearer` | `string` | yes |
| `body` | `body` | — | `ParticipantEventRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ParticipantEventRequest` | `participantEventRequestSchema` | `src/models/participant-event-request.ts` |
| `SendEventResponse` | `sendEventResponseSchema` | `src/models/send-event-response.ts` |
| `ParticipantConnectAccessDeniedException` | `participantConnectAccessDeniedExceptionSchema` | `src/models/participant-connect-access-denied-exception.ts` |
| `ParticipantConnectConflictException` | `participantConnectConflictExceptionSchema` | `src/models/participant-connect-conflict-exception.ts` |
| `ParticipantConnectInternalServerException` | `participantConnectInternalServerExceptionSchema` | `src/models/participant-connect-internal-server-exception.ts` |
| `ParticipantConnectThrottlingException` | `participantConnectThrottlingExceptionSchema` | `src/models/participant-connect-throttling-exception.ts` |
| `ParticipantConnectValidationException` | `participantConnectValidationExceptionSchema` | `src/models/participant-connect-validation-exception.ts` |

### sendMessage

- **Server**: `defaultAmazonConnectServiceParticipantApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sendMessage(request: Participant.SendMessageRequest, options?: RequestOptions): ApiPromise<SendMessageResponse, Participant.SendMessageError>`
- **Wire**: `POST /participant/message`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SendMessageResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Participant.SendMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"participantConnectAccessDeniedException"` [403] `ParticipantConnectAccessDeniedException` · `"participantConnectInternalServerException"` [500] `ParticipantConnectInternalServerException` · `"participantConnectThrottlingException"` [429] `ParticipantConnectThrottlingException` · `"participantConnectValidationException"` [400] `ParticipantConnectValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Participant.SendMessageRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzBearer` | `header` | `X-Amz-Bearer` | `string` | yes |
| `body` | `body` | — | `ParticipantMessageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ParticipantMessageRequest` | `participantMessageRequestSchema` | `src/models/participant-message-request.ts` |
| `SendMessageResponse` | `sendMessageResponseSchema` | `src/models/send-message-response.ts` |
| `ParticipantConnectAccessDeniedException` | `participantConnectAccessDeniedExceptionSchema` | `src/models/participant-connect-access-denied-exception.ts` |
| `ParticipantConnectInternalServerException` | `participantConnectInternalServerExceptionSchema` | `src/models/participant-connect-internal-server-exception.ts` |
| `ParticipantConnectThrottlingException` | `participantConnectThrottlingExceptionSchema` | `src/models/participant-connect-throttling-exception.ts` |
| `ParticipantConnectValidationException` | `participantConnectValidationExceptionSchema` | `src/models/participant-connect-validation-exception.ts` |

### startAttachmentUpload

- **Server**: `defaultAmazonConnectServiceParticipantApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startAttachmentUpload(request: Participant.StartAttachmentUploadRequest, options?: RequestOptions): ApiPromise<StartAttachmentUploadResponse, Participant.StartAttachmentUploadError>`
- **Wire**: `POST /participant/start-attachment-upload`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartAttachmentUploadResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Participant.StartAttachmentUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"participantConnectAccessDeniedException"` [403] `ParticipantConnectAccessDeniedException` · `"participantConnectInternalServerException"` [500] `ParticipantConnectInternalServerException` · `"participantConnectServiceQuotaExceededException"` [402] `ParticipantConnectServiceQuotaExceededException` · `"participantConnectThrottlingException"` [429] `ParticipantConnectThrottlingException` · `"participantConnectValidationException"` [400] `ParticipantConnectValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Participant.StartAttachmentUploadRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzBearer` | `header` | `X-Amz-Bearer` | `string` | yes |
| `body` | `body` | — | `ParticipantStartAttachmentUploadRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ParticipantStartAttachmentUploadRequest` | `participantStartAttachmentUploadRequestSchema` | `src/models/participant-start-attachment-upload-request.ts` |
| `StartAttachmentUploadResponse` | `startAttachmentUploadResponseSchema` | `src/models/start-attachment-upload-response.ts` |
| `ParticipantConnectAccessDeniedException` | `participantConnectAccessDeniedExceptionSchema` | `src/models/participant-connect-access-denied-exception.ts` |
| `ParticipantConnectInternalServerException` | `participantConnectInternalServerExceptionSchema` | `src/models/participant-connect-internal-server-exception.ts` |
| `ParticipantConnectServiceQuotaExceededException` | `participantConnectServiceQuotaExceededExceptionSchema` | `src/models/participant-connect-service-quota-exceeded-exception.ts` |
| `ParticipantConnectThrottlingException` | `participantConnectThrottlingExceptionSchema` | `src/models/participant-connect-throttling-exception.ts` |
| `ParticipantConnectValidationException` | `participantConnectValidationExceptionSchema` | `src/models/participant-connect-validation-exception.ts` |

