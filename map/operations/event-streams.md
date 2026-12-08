<!-- Generated file — do not edit; regenerated with the SDK. -->

# EventStreams — operations

Accessor: `client.eventStreams` · Source: `src/resources/event-streams.ts` · 4 operations · Request and error types: namespace `EventStreams`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEventStream

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createEventStream(request: EventStreams.CreateEventStreamRequest, options?: RequestOptions): ApiPromise<CreateEventStreamResponse, EventStreams.CreateEventStreamError>`
- **Wire**: `POST /domains/{DomainName}/event-streams/{EventStreamName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEventStreamResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EventStreams.CreateEventStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventStreams.CreateEventStreamRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `eventStreamName` | `path` | `EventStreamName` | `string` | yes |
| `body` | `body` | — | `DomainsEventStreamsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsEventStreamsRequest` | `domainsEventStreamsRequestSchema` | `src/models/domains-event-streams-request.ts` |
| `CreateEventStreamResponse` | `createEventStreamResponseSchema` | `src/models/create-event-stream-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteEventStream

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteEventStream(request: EventStreams.DeleteEventStreamRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, EventStreams.DeleteEventStreamError>`
- **Wire**: `DELETE /domains/{DomainName}/event-streams/{EventStreamName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EventStreams.DeleteEventStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventStreams.DeleteEventStreamRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `eventStreamName` | `path` | `EventStreamName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getEventStream

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEventStream(request: EventStreams.GetEventStreamRequest, options?: RequestOptions): ApiPromise<GetEventStreamResponse, EventStreams.GetEventStreamError>`
- **Wire**: `GET /domains/{DomainName}/event-streams/{EventStreamName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEventStreamResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EventStreams.GetEventStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventStreams.GetEventStreamRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `eventStreamName` | `path` | `EventStreamName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEventStreamResponse` | `getEventStreamResponseSchema` | `src/models/get-event-stream-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listEventStreams

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEventStreams(request: EventStreams.ListEventStreamsRequest, options?: RequestOptions): ApiPromise<ListEventStreamsResponse, EventStreams.ListEventStreamsError>`
- **Wire**: `GET /domains/{DomainName}/event-streams`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEventStreamsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EventStreams.ListEventStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventStreams.ListEventStreamsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEventStreamsResponse` | `listEventStreamsResponseSchema` | `src/models/list-event-streams-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

