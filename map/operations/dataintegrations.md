<!-- Generated file — do not edit; regenerated with the SDK. -->

# Dataintegrations — operations

Accessor: `client.dataintegrations` · Source: `src/resources/dataintegrations.ts` · 5 operations · Request and error types: namespace `Dataintegrations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataIntegration

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createDataIntegration(request?: Dataintegrations.CreateDataIntegrationRequest, options?: RequestOptions): ApiPromise<CreateDataIntegrationResponse, Dataintegrations.CreateDataIntegrationError>`
- **Wire**: `POST /dataIntegrations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDataIntegrationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Dataintegrations.CreateDataIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"resourceQuotaExceededException"` [429] `ResourceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dataintegrations.CreateDataIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DataIntegrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataIntegrationsRequest` | `dataIntegrationsRequestSchema` | `src/models/data-integrations-request.ts` |
| `CreateDataIntegrationResponse` | `createDataIntegrationResponseSchema` | `src/models/create-data-integration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `ResourceQuotaExceededException` | `resourceQuotaExceededExceptionSchema` | `src/models/resource-quota-exceeded-exception.ts` |

### deleteDataIntegration

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDataIntegration(request: Dataintegrations.DeleteDataIntegrationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Dataintegrations.DeleteDataIntegrationError>`
- **Wire**: `DELETE /dataIntegrations/{DataIntegrationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Dataintegrations.DeleteDataIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dataintegrations.DeleteDataIntegrationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataIntegrationIdentifier` | `path` | `DataIntegrationIdentifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getDataIntegration

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDataIntegration(request: Dataintegrations.GetDataIntegrationRequest, options?: RequestOptions): ApiPromise<GetDataIntegrationResponse, Dataintegrations.GetDataIntegrationError>`
- **Wire**: `GET /dataIntegrations/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDataIntegrationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Dataintegrations.GetDataIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dataintegrations.GetDataIntegrationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDataIntegrationResponse` | `getDataIntegrationResponseSchema` | `src/models/get-data-integration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDataIntegrations

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDataIntegrations(request?: Dataintegrations.ListDataIntegrationsRequest, options?: RequestOptions): ApiPromise<ListDataIntegrationsResponse, Dataintegrations.ListDataIntegrationsError>`
- **Wire**: `GET /dataIntegrations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataIntegrationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Dataintegrations.ListDataIntegrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dataintegrations.ListDataIntegrationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDataIntegrationsResponse` | `listDataIntegrationsResponseSchema` | `src/models/list-data-integrations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateDataIntegration

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDataIntegration(request: Dataintegrations.UpdateDataIntegrationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Dataintegrations.UpdateDataIntegrationError>`
- **Wire**: `PATCH /dataIntegrations/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Dataintegrations.UpdateDataIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dataintegrations.UpdateDataIntegrationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `body` | `body` | — | `DataIntegrationsRequestUpdateDataIntegration` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataIntegrationsRequestUpdateDataIntegration` | `dataIntegrationsRequestUpdateDataIntegrationSchema` | `src/models/data-integrations-request-update-data-integration.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

