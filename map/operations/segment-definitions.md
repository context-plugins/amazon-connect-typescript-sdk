<!-- Generated file — do not edit; regenerated with the SDK. -->

# SegmentDefinitions — operations

Accessor: `client.segmentDefinitions` · Source: `src/resources/segment-definitions.ts` · 4 operations · Request and error types: namespace `SegmentDefinitions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSegmentDefinition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSegmentDefinition(request: SegmentDefinitions.CreateSegmentDefinitionRequest, options?: RequestOptions): ApiPromise<CreateSegmentDefinitionResponse, SegmentDefinitions.CreateSegmentDefinitionError>`
- **Wire**: `POST /domains/{DomainName}/segment-definitions/{SegmentDefinitionName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSegmentDefinitionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SegmentDefinitions.CreateSegmentDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SegmentDefinitions.CreateSegmentDefinitionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `segmentDefinitionName` | `path` | `SegmentDefinitionName` | `string` | yes |
| `body` | `body` | — | `DomainsSegmentDefinitionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsSegmentDefinitionsRequest` | `domainsSegmentDefinitionsRequestSchema` | `src/models/domains-segment-definitions-request.ts` |
| `CreateSegmentDefinitionResponse` | `createSegmentDefinitionResponseSchema` | `src/models/create-segment-definition-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteSegmentDefinition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteSegmentDefinition(request: SegmentDefinitions.DeleteSegmentDefinitionRequest, options?: RequestOptions): ApiPromise<DeleteSegmentDefinitionResponse, SegmentDefinitions.DeleteSegmentDefinitionError>`
- **Wire**: `DELETE /domains/{DomainName}/segment-definitions/{SegmentDefinitionName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteSegmentDefinitionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SegmentDefinitions.DeleteSegmentDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SegmentDefinitions.DeleteSegmentDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `segmentDefinitionName` | `path` | `SegmentDefinitionName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteSegmentDefinitionResponse` | `deleteSegmentDefinitionResponseSchema` | `src/models/delete-segment-definition-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getSegmentDefinition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSegmentDefinition(request: SegmentDefinitions.GetSegmentDefinitionRequest, options?: RequestOptions): ApiPromise<GetSegmentDefinitionResponse, SegmentDefinitions.GetSegmentDefinitionError>`
- **Wire**: `GET /domains/{DomainName}/segment-definitions/{SegmentDefinitionName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSegmentDefinitionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SegmentDefinitions.GetSegmentDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SegmentDefinitions.GetSegmentDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `segmentDefinitionName` | `path` | `SegmentDefinitionName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSegmentDefinitionResponse` | `getSegmentDefinitionResponseSchema` | `src/models/get-segment-definition-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listSegmentDefinitions

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSegmentDefinitions(request: SegmentDefinitions.ListSegmentDefinitionsRequest, options?: RequestOptions): ApiPromise<ListSegmentDefinitionsResponse, SegmentDefinitions.ListSegmentDefinitionsError>`
- **Wire**: `GET /domains/{DomainName}/segment-definitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSegmentDefinitionsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SegmentDefinitions.ListSegmentDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SegmentDefinitions.ListSegmentDefinitionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maxResults` | `query` | `max-results` | `number` | no |
| `nextToken` | `query` | `next-token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSegmentDefinitionsResponse` | `listSegmentDefinitionsResponseSchema` | `src/models/list-segment-definitions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

