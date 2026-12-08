<!-- Generated file — do not edit; regenerated with the SDK. -->

# Layouts — operations

Accessor: `client.layouts` · Source: `src/resources/layouts.ts` · 9 operations · Request and error types: namespace `Layouts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDomainLayout

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createDomainLayout(request: Layouts.CreateDomainLayoutRequest, options?: RequestOptions): ApiPromise<CreateDomainLayoutResponse, Layouts.CreateDomainLayoutError>`
- **Wire**: `POST /domains/{DomainName}/layouts/{LayoutDefinitionName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDomainLayoutResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Layouts.CreateDomainLayoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Layouts.CreateDomainLayoutRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `layoutDefinitionName` | `path` | `LayoutDefinitionName` | `string` | yes |
| `body` | `body` | — | `DomainsLayoutsRequestCreateDomainLayout` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsLayoutsRequestCreateDomainLayout` | `domainsLayoutsRequestCreateDomainLayoutSchema` | `src/models/domains-layouts-request-create-domain-layout.ts` |
| `CreateDomainLayoutResponse` | `createDomainLayoutResponseSchema` | `src/models/create-domain-layout-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createLayout

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createLayout(request: Layouts.CreateLayoutRequest, options?: RequestOptions): ApiPromise<CreateLayoutResponse, Layouts.CreateLayoutError>`
- **Wire**: `POST /domains/{domainId}/layouts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateLayoutResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Layouts.CreateLayoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesServiceQuotaExceededException"` [402] `CasesServiceQuotaExceededException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Layouts.CreateLayoutRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `body` | `body` | `DomainsLayoutsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsLayoutsRequest` | `domainsLayoutsRequestSchema` | `src/models/domains-layouts-request.ts` |
| `CreateLayoutResponse` | `createLayoutResponseSchema` | `src/models/create-layout-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesServiceQuotaExceededException` | `casesServiceQuotaExceededExceptionSchema` | `src/models/cases-service-quota-exceeded-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteDomainLayout

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDomainLayout(request: Layouts.DeleteDomainLayoutRequest, options?: RequestOptions): ApiPromise<DeleteDomainLayoutResponse, Layouts.DeleteDomainLayoutError>`
- **Wire**: `DELETE /domains/{DomainName}/layouts/{LayoutDefinitionName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDomainLayoutResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Layouts.DeleteDomainLayoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Layouts.DeleteDomainLayoutRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `layoutDefinitionName` | `path` | `LayoutDefinitionName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDomainLayoutResponse` | `deleteDomainLayoutResponseSchema` | `src/models/delete-domain-layout-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteLayout

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteLayout(request: Layouts.DeleteLayoutRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Layouts.DeleteLayoutError>`
- **Wire**: `DELETE /domains/{domainId}/layouts/{layoutId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Layouts.DeleteLayoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Layouts.DeleteLayoutRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `layoutId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDomainLayout

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDomainLayout(request: Layouts.GetDomainLayoutRequest, options?: RequestOptions): ApiPromise<GetDomainLayoutResponse, Layouts.GetDomainLayoutError>`
- **Wire**: `GET /domains/{DomainName}/layouts/{LayoutDefinitionName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDomainLayoutResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Layouts.GetDomainLayoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Layouts.GetDomainLayoutRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `layoutDefinitionName` | `path` | `LayoutDefinitionName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDomainLayoutResponse` | `getDomainLayoutResponseSchema` | `src/models/get-domain-layout-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getLayout

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getLayout(request: Layouts.GetLayoutRequest, options?: RequestOptions): ApiPromise<GetLayoutResponse, Layouts.GetLayoutError>`
- **Wire**: `POST /domains/{domainId}/layouts/{layoutId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetLayoutResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Layouts.GetLayoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Layouts.GetLayoutRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `layoutId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLayoutResponse` | `getLayoutResponseSchema` | `src/models/get-layout-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDomainLayouts

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomainLayouts(request: Layouts.ListDomainLayoutsRequest, options?: RequestOptions): ApiPromise<ListDomainLayoutsResponse, Layouts.ListDomainLayoutsError>`
- **Wire**: `GET /domains/{DomainName}/layouts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDomainLayoutsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Layouts.ListDomainLayoutsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Layouts.ListDomainLayoutsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDomainLayoutsResponse` | `listDomainLayoutsResponseSchema` | `src/models/list-domain-layouts-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateDomainLayout

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDomainLayout(request: Layouts.UpdateDomainLayoutRequest, options?: RequestOptions): ApiPromise<UpdateDomainLayoutResponse, Layouts.UpdateDomainLayoutError>`
- **Wire**: `PUT /domains/{DomainName}/layouts/{LayoutDefinitionName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDomainLayoutResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Layouts.UpdateDomainLayoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Layouts.UpdateDomainLayoutRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `layoutDefinitionName` | `path` | `LayoutDefinitionName` | `string` | yes |
| `body` | `body` | — | `DomainsLayoutsRequestUpdateDomainLayout` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsLayoutsRequestUpdateDomainLayout` | `domainsLayoutsRequestUpdateDomainLayoutSchema` | `src/models/domains-layouts-request-update-domain-layout.ts` |
| `UpdateDomainLayoutResponse` | `updateDomainLayoutResponseSchema` | `src/models/update-domain-layout-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateLayout

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateLayout(request: Layouts.UpdateLayoutRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Layouts.UpdateLayoutError>`
- **Wire**: `PUT /domains/{domainId}/layouts/{layoutId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Layouts.UpdateLayoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesServiceQuotaExceededException"` [402] `CasesServiceQuotaExceededException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Layouts.UpdateLayoutRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `layoutId` | `path` | `string` | yes |
| `body` | `body` | `DomainsLayoutsRequestUpdateLayout` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsLayoutsRequestUpdateLayout` | `domainsLayoutsRequestUpdateLayoutSchema` | `src/models/domains-layouts-request-update-layout.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesServiceQuotaExceededException` | `casesServiceQuotaExceededExceptionSchema` | `src/models/cases-service-quota-exceeded-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

