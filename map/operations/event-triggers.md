<!-- Generated file — do not edit; regenerated with the SDK. -->

# EventTriggers — operations

Accessor: `client.eventTriggers` · Source: `src/resources/event-triggers.ts` · 5 operations · Request and error types: namespace `EventTriggers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEventTrigger

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createEventTrigger(request: EventTriggers.CreateEventTriggerRequest, options?: RequestOptions): ApiPromise<CreateEventTriggerResponse, EventTriggers.CreateEventTriggerError>`
- **Wire**: `POST /domains/{DomainName}/event-triggers/{EventTriggerName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEventTriggerResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EventTriggers.CreateEventTriggerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventTriggers.CreateEventTriggerRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `eventTriggerName` | `path` | `EventTriggerName` | `string` | yes |
| `body` | `body` | — | `DomainsEventTriggersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsEventTriggersRequest` | `domainsEventTriggersRequestSchema` | `src/models/domains-event-triggers-request.ts` |
| `CreateEventTriggerResponse` | `createEventTriggerResponseSchema` | `src/models/create-event-trigger-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteEventTrigger

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteEventTrigger(request: EventTriggers.DeleteEventTriggerRequest, options?: RequestOptions): ApiPromise<DeleteEventTriggerResponse, EventTriggers.DeleteEventTriggerError>`
- **Wire**: `DELETE /domains/{DomainName}/event-triggers/{EventTriggerName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteEventTriggerResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EventTriggers.DeleteEventTriggerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventTriggers.DeleteEventTriggerRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `eventTriggerName` | `path` | `EventTriggerName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteEventTriggerResponse` | `deleteEventTriggerResponseSchema` | `src/models/delete-event-trigger-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getEventTrigger

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEventTrigger(request: EventTriggers.GetEventTriggerRequest, options?: RequestOptions): ApiPromise<GetEventTriggerResponse, EventTriggers.GetEventTriggerError>`
- **Wire**: `GET /domains/{DomainName}/event-triggers/{EventTriggerName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEventTriggerResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EventTriggers.GetEventTriggerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventTriggers.GetEventTriggerRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `eventTriggerName` | `path` | `EventTriggerName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEventTriggerResponse` | `getEventTriggerResponseSchema` | `src/models/get-event-trigger-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listEventTriggers

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEventTriggers(request: EventTriggers.ListEventTriggersRequest, options?: RequestOptions): ApiPromise<ListEventTriggersResponse, EventTriggers.ListEventTriggersError>`
- **Wire**: `GET /domains/{DomainName}/event-triggers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEventTriggersResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EventTriggers.ListEventTriggersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventTriggers.ListEventTriggersRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEventTriggersResponse` | `listEventTriggersResponseSchema` | `src/models/list-event-triggers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateEventTrigger

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateEventTrigger(request: EventTriggers.UpdateEventTriggerRequest, options?: RequestOptions): ApiPromise<UpdateEventTriggerResponse, EventTriggers.UpdateEventTriggerError>`
- **Wire**: `PUT /domains/{DomainName}/event-triggers/{EventTriggerName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEventTriggerResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EventTriggers.UpdateEventTriggerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventTriggers.UpdateEventTriggerRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `eventTriggerName` | `path` | `EventTriggerName` | `string` | yes |
| `body` | `body` | — | `DomainsEventTriggersRequestUpdateEventTrigger` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsEventTriggersRequestUpdateEventTrigger` | `domainsEventTriggersRequestUpdateEventTriggerSchema` | `src/models/domains-event-triggers-request-update-event-trigger.ts` |
| `UpdateEventTriggerResponse` | `updateEventTriggerResponseSchema` | `src/models/update-event-trigger-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

