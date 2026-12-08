<!-- Generated file — do not edit; regenerated with the SDK. -->

# RecommenderSchemas — operations

Accessor: `client.recommenderSchemas` · Source: `src/resources/recommender-schemas.ts` · 4 operations · Request and error types: namespace `RecommenderSchemas`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRecommenderSchema

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createRecommenderSchema(request: RecommenderSchemas.CreateRecommenderSchemaRequest, options?: RequestOptions): ApiPromise<CreateRecommenderSchemaResponse, RecommenderSchemas.CreateRecommenderSchemaError>`
- **Wire**: `POST /domains/{DomainName}/recommender-schemas/{RecommenderSchemaName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRecommenderSchemaResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RecommenderSchemas.CreateRecommenderSchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecommenderSchemas.CreateRecommenderSchemaRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `recommenderSchemaName` | `path` | `RecommenderSchemaName` | `string` | yes |
| `body` | `body` | — | `DomainsRecommenderSchemasRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsRecommenderSchemasRequest` | `domainsRecommenderSchemasRequestSchema` | `src/models/domains-recommender-schemas-request.ts` |
| `CreateRecommenderSchemaResponse` | `createRecommenderSchemaResponseSchema` | `src/models/create-recommender-schema-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteRecommenderSchema

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteRecommenderSchema(request: RecommenderSchemas.DeleteRecommenderSchemaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, RecommenderSchemas.DeleteRecommenderSchemaError>`
- **Wire**: `DELETE /domains/{DomainName}/recommender-schemas/{RecommenderSchemaName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RecommenderSchemas.DeleteRecommenderSchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecommenderSchemas.DeleteRecommenderSchemaRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `recommenderSchemaName` | `path` | `RecommenderSchemaName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getRecommenderSchema

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRecommenderSchema(request: RecommenderSchemas.GetRecommenderSchemaRequest, options?: RequestOptions): ApiPromise<GetRecommenderSchemaResponse, RecommenderSchemas.GetRecommenderSchemaError>`
- **Wire**: `GET /domains/{DomainName}/recommender-schemas/{RecommenderSchemaName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRecommenderSchemaResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RecommenderSchemas.GetRecommenderSchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecommenderSchemas.GetRecommenderSchemaRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `recommenderSchemaName` | `path` | `RecommenderSchemaName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRecommenderSchemaResponse` | `getRecommenderSchemaResponseSchema` | `src/models/get-recommender-schema-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listRecommenderSchemas

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRecommenderSchemas(request: RecommenderSchemas.ListRecommenderSchemasRequest, options?: RequestOptions): ApiPromise<ListRecommenderSchemasResponse, RecommenderSchemas.ListRecommenderSchemasError>`
- **Wire**: `GET /domains/{DomainName}/recommender-schemas`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRecommenderSchemasResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RecommenderSchemas.ListRecommenderSchemasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecommenderSchemas.ListRecommenderSchemasRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maxResults` | `query` | `max-results` | `number` | no |
| `nextToken` | `query` | `next-token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRecommenderSchemasResponse` | `listRecommenderSchemasResponseSchema` | `src/models/list-recommender-schemas-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

