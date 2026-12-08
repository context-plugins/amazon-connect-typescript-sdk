<!-- Generated file — do not edit; regenerated with the SDK. -->

# DomainObjectTypes — operations

Accessor: `client.domainObjectTypes` · Source: `src/resources/domain-object-types.ts` · 4 operations · Request and error types: namespace `DomainObjectTypes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteDomainObjectType

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDomainObjectType(request: DomainObjectTypes.DeleteDomainObjectTypeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, DomainObjectTypes.DeleteDomainObjectTypeError>`
- **Wire**: `DELETE /domains/{DomainName}/domain-object-types/{ObjectTypeName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainObjectTypes.DeleteDomainObjectTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainObjectTypes.DeleteDomainObjectTypeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `objectTypeName` | `path` | `ObjectTypeName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getDomainObjectType

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDomainObjectType(request: DomainObjectTypes.GetDomainObjectTypeRequest, options?: RequestOptions): ApiPromise<GetDomainObjectTypeResponse, DomainObjectTypes.GetDomainObjectTypeError>`
- **Wire**: `GET /domains/{DomainName}/domain-object-types/{ObjectTypeName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDomainObjectTypeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainObjectTypes.GetDomainObjectTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainObjectTypes.GetDomainObjectTypeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `objectTypeName` | `path` | `ObjectTypeName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDomainObjectTypeResponse` | `getDomainObjectTypeResponseSchema` | `src/models/get-domain-object-type-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDomainObjectTypes

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomainObjectTypes(request: DomainObjectTypes.ListDomainObjectTypesRequest, options?: RequestOptions): ApiPromise<ListDomainObjectTypesResponse, DomainObjectTypes.ListDomainObjectTypesError>`
- **Wire**: `GET /domains/{DomainName}/domain-object-types`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDomainObjectTypesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainObjectTypes.ListDomainObjectTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainObjectTypes.ListDomainObjectTypesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maxResults` | `query` | `max-results` | `number` | no |
| `nextToken` | `query` | `next-token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDomainObjectTypesResponse` | `listDomainObjectTypesResponseSchema` | `src/models/list-domain-object-types-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### putDomainObjectType

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putDomainObjectType(request: DomainObjectTypes.PutDomainObjectTypeRequest, options?: RequestOptions): ApiPromise<PutDomainObjectTypeResponse, DomainObjectTypes.PutDomainObjectTypeError>`
- **Wire**: `PUT /domains/{DomainName}/domain-object-types/{ObjectTypeName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutDomainObjectTypeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `DomainObjectTypes.PutDomainObjectTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainObjectTypes.PutDomainObjectTypeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `objectTypeName` | `path` | `ObjectTypeName` | `string` | yes |
| `body` | `body` | — | `DomainsDomainObjectTypesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsDomainObjectTypesRequest` | `domainsDomainObjectTypesRequestSchema` | `src/models/domains-domain-object-types-request.ts` |
| `PutDomainObjectTypeResponse` | `putDomainObjectTypeResponseSchema` | `src/models/put-domain-object-type-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

