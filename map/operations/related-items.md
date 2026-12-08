<!-- Generated file — do not edit; regenerated with the SDK. -->

# RelatedItems — operations

Accessor: `client.relatedItems` · Source: `src/resources/related-items.ts` · 3 operations · Request and error types: namespace `RelatedItems`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRelatedItem

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createRelatedItem(request: RelatedItems.CreateRelatedItemRequest, options?: RequestOptions): ApiPromise<CreateRelatedItemResponse, RelatedItems.CreateRelatedItemError>`
- **Wire**: `POST /domains/{domainId}/cases/{caseId}/related-items/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRelatedItemResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RelatedItems.CreateRelatedItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesServiceQuotaExceededException"` [402] `CasesServiceQuotaExceededException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelatedItems.CreateRelatedItemRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `caseId` | `path` | `string` | yes |
| `body` | `body` | `DomainsCasesRelatedItemsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCasesRelatedItemsRequest` | `domainsCasesRelatedItemsRequestSchema` | `src/models/domains-cases-related-items-request.ts` |
| `CreateRelatedItemResponse` | `createRelatedItemResponseSchema` | `src/models/create-related-item-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesServiceQuotaExceededException` | `casesServiceQuotaExceededExceptionSchema` | `src/models/cases-service-quota-exceeded-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteRelatedItem

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteRelatedItem(request: RelatedItems.DeleteRelatedItemRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, RelatedItems.DeleteRelatedItemError>`
- **Wire**: `DELETE /domains/{domainId}/cases/{caseId}/related-items/{relatedItemId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RelatedItems.DeleteRelatedItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelatedItems.DeleteRelatedItemRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `caseId` | `path` | `string` | yes |
| `relatedItemId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateRelatedItem

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateRelatedItem(request: RelatedItems.UpdateRelatedItemRequest, options?: RequestOptions): ApiPromise<UpdateRelatedItemResponse, RelatedItems.UpdateRelatedItemError>`
- **Wire**: `PUT /domains/{domainId}/cases/{caseId}/related-items/{relatedItemId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRelatedItemResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RelatedItems.UpdateRelatedItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesServiceQuotaExceededException"` [402] `CasesServiceQuotaExceededException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RelatedItems.UpdateRelatedItemRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `caseId` | `path` | `string` | yes |
| `relatedItemId` | `path` | `string` | yes |
| `body` | `body` | `DomainsCasesRelatedItemsRelatedItemIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCasesRelatedItemsRelatedItemIdRequest` | `domainsCasesRelatedItemsRelatedItemIdRequestSchema` | `src/models/domains-cases-related-items-related-item-id-request.ts` |
| `UpdateRelatedItemResponse` | `updateRelatedItemResponseSchema` | `src/models/update-related-item-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesServiceQuotaExceededException` | `casesServiceQuotaExceededExceptionSchema` | `src/models/cases-service-quota-exceeded-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

