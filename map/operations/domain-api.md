<!-- Generated file — do not edit; regenerated with the SDK. -->

# DomainApi — operations

Accessor: `client.domainApi` · Source: `src/resources/domain-api.ts` · 13 operations · Request and error types: namespace `DomainApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDomain

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createDomain(request?: DomainApi.CreateDomainRequestParams, options?: RequestOptions): ApiPromise<CreateDomainResponse, DomainApi.CreateDomainError>`
- **Wire**: `POST /domains`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDomainResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.CreateDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesServiceQuotaExceededException"` [402] `CasesServiceQuotaExceededException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.CreateDomainRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DomainsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsRequest` | `domainsRequestSchema` | `src/models/domains-request.ts` |
| `CreateDomainResponse` | `createDomainResponseSchema` | `src/models/create-domain-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesServiceQuotaExceededException` | `casesServiceQuotaExceededExceptionSchema` | `src/models/cases-service-quota-exceeded-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createDomainAmazonConnectServiceDomainApi

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createDomainAmazonConnectServiceDomainApi(request: DomainApi.CreateDomainAmazonConnectServiceDomainApiRequest, options?: RequestOptions): ApiPromise<ProfileCreateDomainResponse, DomainApi.CreateDomainAmazonConnectServiceDomainApiError>`
- **Wire**: `POST /domains/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfileCreateDomainResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.CreateDomainAmazonConnectServiceDomainApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.CreateDomainAmazonConnectServiceDomainApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsRequestCreateDomain` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsRequestCreateDomain` | `domainsRequestCreateDomainSchema` | `src/models/domains-request-create-domain.ts` |
| `ProfileCreateDomainResponse` | `profileCreateDomainResponseSchema` | `src/models/profile-create-domain-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createDomainAmazonConnectServiceDomainApiVariantAthcqd

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createDomainAmazonConnectServiceDomainApiVariantAthcqd(request: DomainApi.CreateDomainAmazonConnectServiceDomainApiVariantAthcqdRequest, options?: RequestOptions): ApiPromise<undefined, DomainApi.CreateDomainAmazonConnectServiceDomainApiVariantAthcqdError>`
- **Wire**: `POST /#CreateDomain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.CreateDomainAmazonConnectServiceDomainApiVariantAthcqdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.CreateDomainAmazonConnectServiceDomainApiVariantAthcqdRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteDomain

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDomain(request: DomainApi.DeleteDomainRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, DomainApi.DeleteDomainError>`
- **Wire**: `DELETE /domains/{domainId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.DeleteDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.DeleteDomainRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteDomainAmazonConnectServiceDomainApi

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDomainAmazonConnectServiceDomainApi(request: DomainApi.DeleteDomainAmazonConnectServiceDomainApiRequest, options?: RequestOptions): ApiPromise<ProfileDeleteDomainResponse, DomainApi.DeleteDomainAmazonConnectServiceDomainApiError>`
- **Wire**: `DELETE /domains/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfileDeleteDomainResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.DeleteDomainAmazonConnectServiceDomainApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.DeleteDomainAmazonConnectServiceDomainApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileDeleteDomainResponse` | `profileDeleteDomainResponseSchema` | `src/models/profile-delete-domain-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteDomainAmazonConnectServiceDomainApiPost

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDomainAmazonConnectServiceDomainApiPost(request: DomainApi.DeleteDomainAmazonConnectServiceDomainApiPostRequest, options?: RequestOptions): ApiPromise<undefined, DomainApi.DeleteDomainAmazonConnectServiceDomainApiPostError>`
- **Wire**: `POST /#DeleteDomain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.DeleteDomainAmazonConnectServiceDomainApiPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.DeleteDomainAmazonConnectServiceDomainApiPostRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDomain` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDomain` | `xAmzTargetDeleteDomainSchema` | `src/models/xamz-target-delete-domain.ts` |

### describeDomain

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDomain(request: DomainApi.DescribeDomainRequestParams, options?: RequestOptions): ApiPromise<undefined, DomainApi.DescribeDomainError>`
- **Wire**: `POST /#DescribeDomain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.DescribeDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.DescribeDomainRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDomain` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDomain` | `xAmzTargetDescribeDomainSchema` | `src/models/xamz-target-describe-domain.ts` |

### getDomain

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDomain(request: DomainApi.GetDomainRequest, options?: RequestOptions): ApiPromise<GetDomainResponse, DomainApi.GetDomainError>`
- **Wire**: `POST /domains/{domainId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetDomainResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.GetDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.GetDomainRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDomainResponse` | `getDomainResponseSchema` | `src/models/get-domain-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDomainAmazonConnectServiceDomainApi

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDomainAmazonConnectServiceDomainApi(request: DomainApi.GetDomainAmazonConnectServiceDomainApiRequest, options?: RequestOptions): ApiPromise<ProfileGetDomainResponse, DomainApi.GetDomainAmazonConnectServiceDomainApiError>`
- **Wire**: `GET /domains/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProfileGetDomainResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.GetDomainAmazonConnectServiceDomainApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.GetDomainAmazonConnectServiceDomainApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileGetDomainResponse` | `profileGetDomainResponseSchema` | `src/models/profile-get-domain-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDomains

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomains(request?: DomainApi.ListDomainsRequestParams, options?: RequestOptions): ApiPromise<ProfileListDomainsResponse, DomainApi.ListDomainsError>`
- **Wire**: `GET /domains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProfileListDomainsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.ListDomainsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.ListDomainsRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileListDomainsResponse` | `profileListDomainsResponseSchema` | `src/models/profile-list-domains-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDomainsAmazonConnectServiceDomainApi

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomainsAmazonConnectServiceDomainApi(request: DomainApi.ListDomainsAmazonConnectServiceDomainApiRequest, options?: RequestOptions): ApiPromise<undefined, DomainApi.ListDomainsAmazonConnectServiceDomainApiError>`
- **Wire**: `POST /#ListDomains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.ListDomainsAmazonConnectServiceDomainApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.ListDomainsAmazonConnectServiceDomainApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDomains` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDomains` | `xAmzTargetListDomainsSchema` | `src/models/xamz-target-list-domains.ts` |

### updateDomain

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDomain(request: DomainApi.UpdateDomainRequestParams, options?: RequestOptions): ApiPromise<UpdateDomainResponse, DomainApi.UpdateDomainError>`
- **Wire**: `PUT /domains/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDomainResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.UpdateDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.UpdateDomainRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsRequestUpdateDomain` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsRequestUpdateDomain` | `domainsRequestUpdateDomainSchema` | `src/models/domains-request-update-domain.ts` |
| `UpdateDomainResponse` | `updateDomainResponseSchema` | `src/models/update-domain-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateDomainAmazonConnectServiceDomainApi

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDomainAmazonConnectServiceDomainApi(request: DomainApi.UpdateDomainAmazonConnectServiceDomainApiRequest, options?: RequestOptions): ApiPromise<undefined, DomainApi.UpdateDomainAmazonConnectServiceDomainApiError>`
- **Wire**: `POST /#UpdateDomain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainApi.UpdateDomainAmazonConnectServiceDomainApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainApi.UpdateDomainAmazonConnectServiceDomainApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDomain` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDomain` | `xAmzTargetUpdateDomainSchema` | `src/models/xamz-target-update-domain.ts` |

