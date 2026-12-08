<!-- Generated file — do not edit; regenerated with the SDK. -->

# ObjectTypes — operations

Accessor: `client.objectTypes` · Source: `src/resources/object-types.ts` · 4 operations · Request and error types: namespace `ObjectTypes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteProfileObjectType

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteProfileObjectType(request: ObjectTypes.DeleteProfileObjectTypeRequest, options?: RequestOptions): ApiPromise<DeleteProfileObjectTypeResponse, ObjectTypes.DeleteProfileObjectTypeError>`
- **Wire**: `DELETE /domains/{DomainName}/object-types/{ObjectTypeName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteProfileObjectTypeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ObjectTypes.DeleteProfileObjectTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ObjectTypes.DeleteProfileObjectTypeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `objectTypeName` | `path` | `ObjectTypeName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteProfileObjectTypeResponse` | `deleteProfileObjectTypeResponseSchema` | `src/models/delete-profile-object-type-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getProfileObjectType

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getProfileObjectType(request: ObjectTypes.GetProfileObjectTypeRequest, options?: RequestOptions): ApiPromise<GetProfileObjectTypeResponse, ObjectTypes.GetProfileObjectTypeError>`
- **Wire**: `GET /domains/{DomainName}/object-types/{ObjectTypeName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetProfileObjectTypeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ObjectTypes.GetProfileObjectTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ObjectTypes.GetProfileObjectTypeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `objectTypeName` | `path` | `ObjectTypeName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetProfileObjectTypeResponse` | `getProfileObjectTypeResponseSchema` | `src/models/get-profile-object-type-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listProfileObjectTypes

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProfileObjectTypes(request: ObjectTypes.ListProfileObjectTypesRequest, options?: RequestOptions): ApiPromise<ListProfileObjectTypesResponse, ObjectTypes.ListProfileObjectTypesError>`
- **Wire**: `GET /domains/{DomainName}/object-types`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProfileObjectTypesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ObjectTypes.ListProfileObjectTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ObjectTypes.ListProfileObjectTypesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProfileObjectTypesResponse` | `listProfileObjectTypesResponseSchema` | `src/models/list-profile-object-types-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### putProfileObjectType

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putProfileObjectType(request: ObjectTypes.PutProfileObjectTypeRequest, options?: RequestOptions): ApiPromise<PutProfileObjectTypeResponse, ObjectTypes.PutProfileObjectTypeError>`
- **Wire**: `PUT /domains/{DomainName}/object-types/{ObjectTypeName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutProfileObjectTypeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ObjectTypes.PutProfileObjectTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ObjectTypes.PutProfileObjectTypeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `objectTypeName` | `path` | `ObjectTypeName` | `string` | yes |
| `body` | `body` | — | `DomainsObjectTypesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsObjectTypesRequest` | `domainsObjectTypesRequestSchema` | `src/models/domains-object-types-request.ts` |
| `PutProfileObjectTypeResponse` | `putProfileObjectTypeResponseSchema` | `src/models/put-profile-object-type-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

