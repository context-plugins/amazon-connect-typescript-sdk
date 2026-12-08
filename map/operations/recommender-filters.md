<!-- Generated file — do not edit; regenerated with the SDK. -->

# RecommenderFilters — operations

Accessor: `client.recommenderFilters` · Source: `src/resources/recommender-filters.ts` · 4 operations · Request and error types: namespace `RecommenderFilters`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRecommenderFilter

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createRecommenderFilter(request: RecommenderFilters.CreateRecommenderFilterRequest, options?: RequestOptions): ApiPromise<CreateRecommenderFilterResponse, RecommenderFilters.CreateRecommenderFilterError>`
- **Wire**: `POST /domains/{DomainName}/recommender-filters/{RecommenderFilterName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRecommenderFilterResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RecommenderFilters.CreateRecommenderFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecommenderFilters.CreateRecommenderFilterRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `recommenderFilterName` | `path` | `RecommenderFilterName` | `string` | yes |
| `body` | `body` | — | `DomainsRecommenderFiltersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsRecommenderFiltersRequest` | `domainsRecommenderFiltersRequestSchema` | `src/models/domains-recommender-filters-request.ts` |
| `CreateRecommenderFilterResponse` | `createRecommenderFilterResponseSchema` | `src/models/create-recommender-filter-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteRecommenderFilter

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteRecommenderFilter(request: RecommenderFilters.DeleteRecommenderFilterRequest, options?: RequestOptions): ApiPromise<DeleteRecommenderFilterResponse, RecommenderFilters.DeleteRecommenderFilterError>`
- **Wire**: `DELETE /domains/{DomainName}/recommender-filters/{RecommenderFilterName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteRecommenderFilterResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RecommenderFilters.DeleteRecommenderFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecommenderFilters.DeleteRecommenderFilterRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `recommenderFilterName` | `path` | `RecommenderFilterName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRecommenderFilterResponse` | `deleteRecommenderFilterResponseSchema` | `src/models/delete-recommender-filter-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getRecommenderFilter

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRecommenderFilter(request: RecommenderFilters.GetRecommenderFilterRequest, options?: RequestOptions): ApiPromise<GetRecommenderFilterResponse, RecommenderFilters.GetRecommenderFilterError>`
- **Wire**: `GET /domains/{DomainName}/recommender-filters/{RecommenderFilterName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRecommenderFilterResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RecommenderFilters.GetRecommenderFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecommenderFilters.GetRecommenderFilterRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `recommenderFilterName` | `path` | `RecommenderFilterName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRecommenderFilterResponse` | `getRecommenderFilterResponseSchema` | `src/models/get-recommender-filter-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listRecommenderFilters

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRecommenderFilters(request: RecommenderFilters.ListRecommenderFiltersRequest, options?: RequestOptions): ApiPromise<ListRecommenderFiltersResponse, RecommenderFilters.ListRecommenderFiltersError>`
- **Wire**: `GET /domains/{DomainName}/recommender-filters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRecommenderFiltersResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RecommenderFilters.ListRecommenderFiltersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecommenderFilters.ListRecommenderFiltersRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maxResults` | `query` | `max-results` | `number` | no |
| `nextToken` | `query` | `next-token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRecommenderFiltersResponse` | `listRecommenderFiltersResponseSchema` | `src/models/list-recommender-filters-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

