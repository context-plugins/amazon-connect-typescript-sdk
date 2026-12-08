<!-- Generated file — do not edit; regenerated with the SDK. -->

# Applications — operations

Accessor: `client.applications` · Source: `src/resources/applications.ts` · 5 operations · Request and error types: namespace `Applications`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createApplication

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createApplication(request?: Applications.CreateApplicationRequest, options?: RequestOptions): ApiPromise<CreateApplicationResponse, Applications.CreateApplicationError>`
- **Wire**: `POST /applications`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateApplicationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Applications.CreateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"resourceQuotaExceededException"` [429] `ResourceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.CreateApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApplicationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsRequest` | `applicationsRequestSchema` | `src/models/applications-request.ts` |
| `CreateApplicationResponse` | `createApplicationResponseSchema` | `src/models/create-application-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `ResourceQuotaExceededException` | `resourceQuotaExceededExceptionSchema` | `src/models/resource-quota-exceeded-exception.ts` |

### deleteApplication

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteApplication(request: Applications.DeleteApplicationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Applications.DeleteApplicationError>`
- **Wire**: `DELETE /applications/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Applications.DeleteApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.DeleteApplicationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |
| `force` | `query` | — | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getApplication

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApplication(request: Applications.GetApplicationRequest, options?: RequestOptions): ApiPromise<GetApplicationResponse, Applications.GetApplicationError>`
- **Wire**: `GET /applications/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetApplicationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Applications.GetApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetApplicationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetApplicationResponse` | `getApplicationResponseSchema` | `src/models/get-application-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listApplications

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listApplications(request?: Applications.ListApplicationsRequest, options?: RequestOptions): ApiPromise<ListApplicationsResponse, Applications.ListApplicationsError>`
- **Wire**: `GET /applications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListApplicationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Applications.ListApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.ListApplicationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `applicationType` | `query` | `ApplicationTypeListApplications` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationTypeListApplications` | `applicationTypeListApplicationsSchema` | `src/models/application-type-list-applications.ts` |
| `ListApplicationsResponse` | `listApplicationsResponseSchema` | `src/models/list-applications-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateApplication

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateApplication(request: Applications.UpdateApplicationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Applications.UpdateApplicationError>`
- **Wire**: `PATCH /applications/{Arn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Applications.UpdateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.UpdateApplicationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |
| `body` | `body` | — | `ApplicationsRequestUpdateApplication` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsRequestUpdateApplication` | `applicationsRequestUpdateApplicationSchema` | `src/models/applications-request-update-application.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

