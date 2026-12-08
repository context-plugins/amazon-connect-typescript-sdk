<!-- Generated file — do not edit; regenerated with the SDK. -->

# Eventintegrations — operations

Accessor: `client.eventintegrations` · Source: `src/resources/eventintegrations.ts` · 5 operations · Request and error types: namespace `Eventintegrations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEventIntegration

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createEventIntegration(request?: Eventintegrations.CreateEventIntegrationRequest, options?: RequestOptions): ApiPromise<CreateEventIntegrationResponse, Eventintegrations.CreateEventIntegrationError>`
- **Wire**: `POST /eventIntegrations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEventIntegrationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Eventintegrations.CreateEventIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"resourceQuotaExceededException"` [429] `ResourceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Eventintegrations.CreateEventIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EventIntegrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventIntegrationsRequest` | `eventIntegrationsRequestSchema` | `src/models/event-integrations-request.ts` |
| `CreateEventIntegrationResponse` | `createEventIntegrationResponseSchema` | `src/models/create-event-integration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `ResourceQuotaExceededException` | `resourceQuotaExceededExceptionSchema` | `src/models/resource-quota-exceeded-exception.ts` |

### deleteEventIntegration

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteEventIntegration(request: Eventintegrations.DeleteEventIntegrationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Eventintegrations.DeleteEventIntegrationError>`
- **Wire**: `DELETE /eventIntegrations/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Eventintegrations.DeleteEventIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Eventintegrations.DeleteEventIntegrationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getEventIntegration

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEventIntegration(request: Eventintegrations.GetEventIntegrationRequest, options?: RequestOptions): ApiPromise<GetEventIntegrationResponse, Eventintegrations.GetEventIntegrationError>`
- **Wire**: `GET /eventIntegrations/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEventIntegrationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Eventintegrations.GetEventIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Eventintegrations.GetEventIntegrationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEventIntegrationResponse` | `getEventIntegrationResponseSchema` | `src/models/get-event-integration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listEventIntegrations

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEventIntegrations(request?: Eventintegrations.ListEventIntegrationsRequest, options?: RequestOptions): ApiPromise<ListEventIntegrationsResponse, Eventintegrations.ListEventIntegrationsError>`
- **Wire**: `GET /eventIntegrations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEventIntegrationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Eventintegrations.ListEventIntegrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Eventintegrations.ListEventIntegrationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEventIntegrationsResponse` | `listEventIntegrationsResponseSchema` | `src/models/list-event-integrations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateEventIntegration

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateEventIntegration(request: Eventintegrations.UpdateEventIntegrationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Eventintegrations.UpdateEventIntegrationError>`
- **Wire**: `PATCH /eventIntegrations/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Eventintegrations.UpdateEventIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Eventintegrations.UpdateEventIntegrationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `EventIntegrationsRequestUpdateEventIntegration` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventIntegrationsRequestUpdateEventIntegration` | `eventIntegrationsRequestUpdateEventIntegrationSchema` | `src/models/event-integrations-request-update-event-integration.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

