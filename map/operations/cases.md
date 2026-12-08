<!-- Generated file — do not edit; regenerated with the SDK. -->

# Cases — operations

Accessor: `client.cases` · Source: `src/resources/cases.ts` · 4 operations · Request and error types: namespace `Cases`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCase

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createCase(request: Cases.CreateCaseRequest, options?: RequestOptions): ApiPromise<CreateCaseResponse, Cases.CreateCaseError>`
- **Wire**: `POST /domains/{domainId}/cases`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCaseResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Cases.CreateCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cases.CreateCaseRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `body` | `body` | `DomainsCasesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCasesRequest` | `domainsCasesRequestSchema` | `src/models/domains-cases-request.ts` |
| `CreateCaseResponse` | `createCaseResponseSchema` | `src/models/create-case-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteCase

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCase(request: Cases.DeleteCaseRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Cases.DeleteCaseError>`
- **Wire**: `DELETE /domains/{domainId}/cases/{caseId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Cases.DeleteCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cases.DeleteCaseRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `caseId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCase

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCase(request: Cases.GetCaseRequest, options?: RequestOptions): ApiPromise<GetCaseResponse, Cases.GetCaseError>`
- **Wire**: `POST /domains/{domainId}/cases/{caseId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCaseResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Cases.GetCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cases.GetCaseRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `caseId` | `path` | `string` | yes |
| `domainId` | `path` | `string` | yes |
| `body` | `body` | `DomainsCasesRequestGetCase` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCasesRequestGetCase` | `domainsCasesRequestGetCaseSchema` | `src/models/domains-cases-request-get-case.ts` |
| `GetCaseResponse` | `getCaseResponseSchema` | `src/models/get-case-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateCase

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCase(request: Cases.UpdateCaseRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Cases.UpdateCaseError>`
- **Wire**: `PUT /domains/{domainId}/cases/{caseId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Cases.UpdateCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cases.UpdateCaseRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `caseId` | `path` | `string` | yes |
| `body` | `body` | `DomainsCasesRequestUpdateCase` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCasesRequestUpdateCase` | `domainsCasesRequestUpdateCaseSchema` | `src/models/domains-cases-request-update-case.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

